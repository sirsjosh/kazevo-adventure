const SHOPIFY_ADMIN_API_VERSION = "2026-10";

export class ShopifySyncError extends Error {
  constructor(public readonly code: "authentication" | "provider" | "network") {
    super(`Shopify sync ${code}`);
  }
}

interface AdminResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}
export interface ShopifyAdmin {
  request<T>(query: string, variables: Record<string, unknown>): Promise<AdminResponse<T>>;
}

/** One bounded token cache per owner action; no credentials persist in worker memory. */
export function createShopifyAdmin(config: {
  shopDomain: string;
  clientId: string;
  clientSecret: string;
}, fetcher: typeof fetch = fetch): ShopifyAdmin {
  if (!/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(config.shopDomain) || !config.clientId || !config.clientSecret) {
    throw new ShopifySyncError("authentication");
  }
  let token: string | undefined;
  let expiresAt = 0;
  async function getToken(force = false) {
    if (!force && token && Date.now() < expiresAt) return token;
    const response = await fetcher(`https://${config.shopDomain}/admin/oauth/access_token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ grant_type: "client_credentials", client_id: config.clientId, client_secret: config.clientSecret }),
    });
    if (!response.ok) throw new ShopifySyncError(response.status === 401 || response.status === 403 ? "authentication" : "provider");
    const result = await response.json() as { access_token?: string; expires_in?: number };
    if (!result.access_token || !result.expires_in) throw new ShopifySyncError("authentication");
    token = result.access_token;
    expiresAt = Date.now() + Math.max(0, result.expires_in - 60) * 1000;
    return token;
  }
  return {
    async request<T>(query: string, variables: Record<string, unknown>) {
      try {
        for (let attempt = 0; attempt < 2; attempt++) {
          const currentToken = await getToken(attempt === 1);
          const response = await fetcher(`https://${config.shopDomain}/admin/api/${SHOPIFY_ADMIN_API_VERSION}/graphql.json`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": currentToken },
            body: JSON.stringify({ query, variables }),
          });
          if (response.status === 401 && attempt === 0) continue;
          if (!response.ok) throw new ShopifySyncError(response.status === 401 || response.status === 403 ? "authentication" : "provider");
          const result = await response.json() as AdminResponse<T>;
          if (result.errors?.length) throw new ShopifySyncError("provider");
          return result;
        }
        throw new ShopifySyncError("authentication");
      } catch (error) {
        if (error instanceof ShopifySyncError) throw error;
        throw new ShopifySyncError("network");
      }
    },
  };
}

export interface SyncResult {
  status: "created" | "updated" | "skipped" | "error";
  code?: "provider" | "unsubscribed";
}
type MutationErrors = Array<{ field?: string[] | null; message: string }>;

/** Only owner-authorized, explicitly consented subscribers reach this helper. */
export async function syncSubscriberToShopify(admin: ShopifyAdmin, email: string, tags: string[], consentedAt: string): Promise<SyncResult> {
  const found = await admin.request<{
    customers: { edges: Array<{ node: { id: string; emailMarketingConsent: { marketingState: string } | null } }> };
  }>(`query findCustomer($query: String!) { customers(first: 1, query: $query) { edges { node { id emailMarketingConsent { marketingState } } } } }`, {
    query: `email:${JSON.stringify(email)}`,
  });
  if (!found.data?.customers) return { status: "error", code: "provider" };
  const customer = found.data.customers.edges[0]?.node;
  if (customer) {
    // Never override a Shopify unsubscribe, pending confirmation, or unknown permission.
    if (customer.emailMarketingConsent?.marketingState !== "SUBSCRIBED") return { status: "skipped", code: "unsubscribed" };
    const tagged = await admin.request<{ tagsAdd: { userErrors: MutationErrors } }>(
      `mutation tagsAdd($id: ID!, $tags: [String!]!) { tagsAdd(id: $id, tags: $tags) { userErrors { field message } } }`,
      { id: customer.id, tags },
    );
    if (!tagged.data?.tagsAdd || tagged.data.tagsAdd.userErrors.length) return { status: "error", code: "provider" };
    return { status: "updated" };
  }
  const created = await admin.request<{ customerCreate: { customer: { id: string } | null; userErrors: MutationErrors } }>(
    `mutation customerCreate($input: CustomerInput!) { customerCreate(input: $input) { customer { id } userErrors { field message } } }`,
    { input: { email, tags, emailMarketingConsent: { marketingState: "SUBSCRIBED", marketingOptInLevel: "SINGLE_OPT_IN", consentUpdatedAt: consentedAt } } },
  );
  if (!created.data?.customerCreate?.customer?.id || created.data.customerCreate.userErrors.length) return { status: "error", code: "provider" };
  return { status: "created" };
}

export interface BatchSubscriber { id: string; email: string; source: string; marketing_consent_at: string | null }
export async function deliverNewsletterBatch(
  subscribers: BatchSubscriber[],
  deliver: (subscriber: BatchSubscriber) => Promise<SyncResult>,
  finish: (id: string, success: boolean, code?: string) => Promise<boolean>,
) {
  const totals = { synced: 0, failed: 0, skipped: 0 };
  let blocked = false;
  for (const subscriber of subscribers) {
    let success = false;
    let code: string | undefined;
    let skipped = false;
    try {
      if (blocked) code = "not_attempted";
      else {
        const result = await deliver(subscriber);
        success = result.status === "created" || result.status === "updated";
        skipped = result.status === "skipped";
        code = result.code;
      }
    } catch (error) {
      code = error instanceof ShopifySyncError ? error.code : "network";
      blocked = code === "authentication";
    }
    // Completion fences on claim ID in PostgreSQL, so stale attempts cannot overwrite newer work.
    let recorded = false;
    try { recorded = await finish(subscriber.id, success, code); }
    catch { /* The expiring claim makes a failed state write retryable. Continue releasing other claims. */ }
    if (!recorded || (!success && !skipped)) totals.failed++;
    else if (skipped) totals.skipped++;
    else totals.synced++;
  }
  return totals;
}
