import { describe, expect, test } from "bun:test";
import { canSyncNewsletter, isNewsletterOwner, NEWSLETTER_NOTICE_VERSION } from "./newsletter";
import { createShopifyAdmin, deliverNewsletterBatch, ShopifySyncError, syncSubscriberToShopify } from "./shopify-customers.server";

const subscriber = { id: "test-row", email: "newsletter-test@example.com", source: "discount_popup", marketing_consent_at: "2026-12-15T12:00:00Z" };
const eligible = { marketing_opt_in: true, marketing_consent_at: subscriber.marketing_consent_at, marketing_notice_version: NEWSLETTER_NOTICE_VERSION, shopify_synced_at: null };

describe("newsletter permission and owner access", () => {
  test("checkout-only contact emails are never eligible for marketing delivery", () => {
    expect(canSyncNewsletter({ ...eligible, marketing_opt_in: false, marketing_consent_at: null })).toBe(false);
    expect(canSyncNewsletter(eligible)).toBe(true);
  });
  test("historical emails without the displayed consent notice are excluded", () => {
    expect(canSyncNewsletter({ ...eligible, marketing_notice_version: null })).toBe(false);
  });
  test("confirmed successes and Shopify unsubscribe choices are not retried", () => {
    expect(canSyncNewsletter({ ...eligible, shopify_synced_at: "2026-12-15T12:01:00Z" })).toBe(false);
    expect(canSyncNewsletter({ ...eligible, shopify_sync_error_code: "unsubscribed" })).toBe(false);
  });
  test("anonymous and non-owner accounts are denied", () => {
    expect(isNewsletterOwner(null, { data: true, error: null })).toBe(false);
    expect(isNewsletterOwner("user", { data: false, error: null })).toBe(false);
    expect(isNewsletterOwner("owner", { data: true, error: new Error("lookup failed") })).toBe(false);
    expect(isNewsletterOwner("owner", { data: true, error: null })).toBe(true);
  });
});

describe("Shopify authentication", () => {
  const settings = { shopDomain: "test-shop.myshopify.com", clientId: "test-client", clientSecret: "test-fixture" };
  test("a 401 refreshes once and a persistent 401 fails rather than looping", async () => {
    let tokens = 0; let requests = 0;
    const fetcher = async (url) => {
      if (url.endsWith("/access_token")) { tokens++; return Response.json({ access_token: "test-token", expires_in: 86399 }); }
      requests++; return new Response("", { status: 401 });
    };
    const admin = createShopifyAdmin(settings, fetcher);
    await expect(admin.request("{ shop { id } }", {})).rejects.toMatchObject({ code: "authentication" });
    expect(tokens).toBe(2); expect(requests).toBe(2);
  });
  test("a refreshed token recovers a single 401 and shares one token per batch", async () => {
    let tokens = 0; let requests = 0;
    const fetcher = async (url) => {
      if (url.endsWith("/access_token")) { tokens++; return Response.json({ access_token: "test-token", expires_in: 86399 }); }
      requests++; return requests === 1 ? new Response("", { status: 401 }) : Response.json({ data: { ok: true } });
    };
    const admin = createShopifyAdmin(settings, fetcher);
    await admin.request("{ shop { id } }", {}); await admin.request("{ shop { id } }", {});
    expect(tokens).toBe(2); expect(requests).toBe(3);
  });
  test("GraphQL errors on an HTTP success are still provider failures", async () => {
    const admin = createShopifyAdmin(settings, async (url) => url.endsWith("/access_token") ? Response.json({ access_token: "test-token", expires_in: 86399 }) : Response.json({ errors: [{ message: "failure" }] }));
    await expect(admin.request("query", {})).rejects.toMatchObject({ code: "provider" });
  });
});

describe("confirmed customer delivery", () => {
  test("new customers receive their recorded marketing consent time", async () => {
    let calls = 0; let input;
    const admin = { request: async (_query, variables) => {
      calls++;
      if (calls === 1) return { data: { customers: { edges: [] } } };
      input = variables.input;
      return { data: { customerCreate: { customer: { id: "shopify-test" }, userErrors: [] } } };
    } };
    expect(await syncSubscriberToShopify(admin, subscriber.email, ["newsletter"], subscriber.marketing_consent_at)).toEqual({ status: "created" });
    expect(input.emailMarketingConsent.consentUpdatedAt).toBe(subscriber.marketing_consent_at);
  });
  test("an existing unsubscribe is preserved without a marketing mutation", async () => {
    let calls = 0;
    const admin = { request: async () => { calls++; return { data: { customers: { edges: [{ node: { id: "test", emailMarketingConsent: { marketingState: "UNSUBSCRIBED" } } }] } } }; } };
    expect(await syncSubscriberToShopify(admin, subscriber.email, [], subscriber.marketing_consent_at)).toEqual({ status: "skipped", code: "unsubscribed" });
    expect(calls).toBe(1);
  });
  test("a tag mutation error cannot mark an existing customer successfully synced", async () => {
    let calls = 0;
    const admin = { request: async () => ++calls === 1 ? { data: { customers: { edges: [{ node: { id: "test", emailMarketingConsent: { marketingState: "SUBSCRIBED" } } }] } } } : { data: { tagsAdd: { userErrors: [{ message: "failed" }] } } } };
    expect(await syncSubscriberToShopify(admin, subscriber.email, [], subscriber.marketing_consent_at)).toEqual({ status: "error", code: "provider" });
  });
});

describe("safe delivery bookkeeping", () => {
  test("thrown 401s release failed and unattempted claims without marking successes", async () => {
    const finishes = []; let calls = 0;
    const totals = await deliverNewsletterBatch([subscriber, { ...subscriber, id: "other" }], async () => { calls++; throw new ShopifySyncError("authentication"); }, async (...args) => { finishes.push(args); return true; });
    expect(calls).toBe(1);
    expect(finishes).toEqual([["test-row", false, "authentication"], ["other", false, "not_attempted"]]);
    expect(totals).toEqual({ synced: 0, failed: 2, skipped: 0 });
  });
  test("network exceptions release claims and do not prevent later successes", async () => {
    const finishes = [];
    const totals = await deliverNewsletterBatch([subscriber, { ...subscriber, id: "other" }], async (row) => { if (row.id === "test-row") throw new Error("network"); return { status: "created" }; }, async (...args) => { finishes.push(args); return true; });
    expect(finishes).toEqual([["test-row", false, "network"], ["other", true, undefined]]);
    expect(totals.synced).toBe(1);
  });
  test("duplicate or stale claims cannot report a success after the claim is replaced", async () => {
    const totals = await deliverNewsletterBatch([subscriber], async () => ({ status: "created" }), async () => false);
    expect(totals).toEqual({ synced: 0, failed: 1, skipped: 0 });
  });
  test("provider-reported errors release the claim as failed", async () => {
    let finished;
    const totals = await deliverNewsletterBatch([subscriber], async () => ({ status: "error", code: "provider" }), async (...args) => { finished = args; return true; });
    expect(finished).toEqual(["test-row", false, "provider"]); expect(totals.synced).toBe(0);
  });
});