import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { isNewsletterOwner, NEWSLETTER_NOTICE_VERSION } from "./newsletter";

const inputSchema = z.object({ email: z.string().trim().email().max(254), source: z.string().max(60).optional() });

/** Compatibility for older pages: public calls do not use private Shopify credentials. */
export const syncEmailSubscriberToShopify = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => inputSchema.parse(data))
  .handler(async (): Promise<{ status: "ok" }> => ({ status: "ok" }));

export const getNewsletterSyncStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: activated, error: activationError } = await context.supabase.rpc("activate_newsletter_owner");
    if (activationError || !activated) return { authorized: false as const };
    const { data: owner, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "owner" });
    if (!isNewsletterOwner(context.userId, { data: owner, error: roleError })) return { authorized: false as const };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [pending, synced, excluded, held] = await Promise.all([
      supabaseAdmin.from("email_subscribers").select("id", { count: "exact", head: true }).eq("marketing_opt_in", true).not("marketing_consent_at", "is", null).eq("marketing_notice_version", NEWSLETTER_NOTICE_VERSION).is("shopify_synced_at", null).or("shopify_sync_error_code.is.null,shopify_sync_error_code.neq.unsubscribed"),
      supabaseAdmin.from("email_subscribers").select("id", { count: "exact", head: true }).eq("marketing_opt_in", true).not("shopify_synced_at", "is", null),
      supabaseAdmin.from("email_subscribers").select("id", { count: "exact", head: true }).eq("marketing_opt_in", false),
      supabaseAdmin.from("email_subscribers").select("id", { count: "exact", head: true }).eq("shopify_sync_error_code", "unsubscribed"),
    ]);
    if ([pending, synced, excluded, held].some(result => result.error)) throw new Error("Newsletter totals unavailable");
    return {
      authorized: true as const,
      configured: !!process.env["SHOPIFY_STORE_PERMANENT_DOMAIN"] && !!process.env["SHOPIFY_ADMIN_CLIENT_ID"] && !!process.env["SHOPIFY_ADMIN_CLIENT_SECRET"],
      pending: pending.count ?? 0, synced: synced.count ?? 0, excluded: excluded.count ?? 0, held: held.count ?? 0,
    };
  });

export const syncPendingNewsletters = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: owner, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "owner" });
    if (!isNewsletterOwner(context.userId, { data: owner, error: roleError })) throw new Error("Store owner access required");
    const shopDomain = process.env["SHOPIFY_STORE_PERMANENT_DOMAIN"];
    const clientId = process.env["SHOPIFY_ADMIN_CLIENT_ID"];
    const clientSecret = process.env["SHOPIFY_ADMIN_CLIENT_SECRET"];
    if (!shopDomain || !clientId || !clientSecret) return { status: "not_configured" as const, synced: 0, failed: 0, skipped: 0 };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { createShopifyAdmin, syncSubscriberToShopify, deliverNewsletterBatch } = await import("./shopify-customers.server");
    // Validate settings before reserving any rows.
    const admin = createShopifyAdmin({ shopDomain, clientId, clientSecret });
    const claimId = crypto.randomUUID();
    const { data: claimed, error: claimError } = await supabaseAdmin.rpc("claim_newsletter_sync", { _claim_id: claimId, _limit: 10 });
    if (claimError) throw new Error("Could not reserve newsletter deliveries");
    const totals = await deliverNewsletterBatch(claimed ?? [],
      subscriber => syncSubscriberToShopify(admin, subscriber.email, ["kazevo-newsletter", subscriber.source], subscriber.marketing_consent_at!),
      async (id, success, code) => {
        const { data: finished, error } = await supabaseAdmin.rpc("finish_newsletter_sync", { _id: id, _claim_id: claimId, _success: success, ...(code ? { _error_code: code } : {}) });
        if (error) console.error("Newsletter delivery state could not be saved");
        return !error && !!finished;
      },
    );
    return { status: "complete" as const, ...totals };
  });
