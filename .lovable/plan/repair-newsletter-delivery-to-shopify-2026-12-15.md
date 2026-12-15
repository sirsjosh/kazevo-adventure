# Repair newsletter delivery to Shopify

## Confirmed findings

- A read-only request using the credential selected by the current app returned Shopify HTTP 401. The app cannot currently authenticate to Shopify; the exact reason that credential became invalid is not confirmed.
- `shopify-customers.functions.ts` selects `SHOPIFY_ADMIN_API_TOKEN`, falling back to the connection-managed `SHOPIFY_ACCESS_TOKEN`. Lovable's Shopify connection does not supply an Admin API credential for app runtime use.
- The function sets `shopify_synced_at` before sending the customer request. Its exception handler does not clear that claim, so an HTTP 401 can leave a failed subscriber incorrectly marked as synced and excluded from later attempts.
- The same function is called by the discount signup and checkout email capture. It always sets Shopify marketing consent to subscribed; checkout email capture alone must not be treated as newsletter permission.
- The Shopify store is claimed. No new store or reconnection is needed.
- Recent published logs were unavailable, but the current authentication failure was reproduced without creating or changing customers.

## Proposed outcome

Keep newsletter signup and discount delivery available, restore Shopify customer syncing with store-owned credentials, and make failures safely retryable.

This is not a token-only patch. Shopify Admin API calls using private app credentials must be restricted to the signed-in store owner. The proposed safe flow stores visitor signups first and lets the owner send pending, consented subscribers to Shopify from a protected control. It replaces the current public, automatic Admin API call; unattended syncing is outside this plan and would need a separately verified Shopify-supported integration.

## Implementation order

1. **Verify pending records and access controls.** Read the actual subscriber rows, policies, grants, and any owner-access configuration. Identify which records have reliable newsletter-consent evidence. Do not assume historical timestamps prove successful Shopify delivery, and do not reset all subscribers.

2. **Set up store-owned Shopify credentials.** In Shopify admin, open Settings → Apps → Develop apps → Build apps in Dev Dashboard. Create an app, request `read_customers` and `write_customers`, release its version, and install it on this store. Collect its client ID and client secret through the secure form as `SHOPIFY_ADMIN_CLIENT_ID` and `SHOPIFY_ADMIN_CLIENT_SECRET`. Never request or reuse the Lovable connection's token.

3. **Protect the sync operation.** Add or reuse a verified store-owner sign-in and authorization check. A signed-in non-owner must also be refused. Remove direct Admin API sync calls from public signup and checkout handlers; retain their existing saved-email and discount behavior. Add a protected owner control to send pending subscribers, with visible success and failure totals and no public customer lookup.

4. **Replace authentication.** Obtain a short-lived token from Shopify's client-credentials endpoint using the store-owned app, keep it server-only, and refresh it before expiry or once following a 401. Use the supported `2026-10` Admin API version. Keep token caching bounded and avoid unbounded process-memory storage.

5. **Repair delivery bookkeeping.** Separate an in-progress claim from confirmed success. Set `shopify_synced_at` only after Shopify confirms creation or update. Release claims on thrown errors, HTTP failures, and GraphQL failures; prevent overlapping attempts without leaving permanent locks. Add only the minimal state fields needed if the verified schema requires them.

6. **Respect newsletter permission.** Send only subscribers with recorded marketing opt-in. Preserve newsletter consent evidence and any existing unsubscribe status; checkout-only emails do not become subscribed. Historical entries without sufficient evidence remain excluded and are reported to the owner rather than guessed.

7. **Recover and verify.** Reconcile suspected failed rows against Shopify through the protected owner workflow before changing their state. Test with an explicitly approved test signup, verify customer creation and marketing consent in Shopify, and clean up only the exact test record. Publish only after verification; historical recovery and a live check wait on working credentials and owner authorization.

## Technical details

- Keep the server function declaration in `src/lib/shopify-customers.functions.ts` and private Shopify helpers in `src/lib/shopify-customers.server.ts`.
- Preserve validation and opaque responses on public email capture; return meaningful sync summaries only to the authorized owner.
- Keep secrets, tokens, subscriber addresses, and provider payloads out of public responses and diagnostic logs.
- Check GraphQL top-level errors and mutation user errors on creation, consent updates, and tag updates before confirming success.
- Use small batches and durable per-record state for recovery. Never load the entire subscriber table into server memory.
- Add regression tests for a 401, an exception, success-only marking, duplicate attempts, authorization rejection, and checkout-only emails not receiving marketing opt-in.
- Verify signup and the protected owner workflow in the running app, then verify actual Shopify receipt; passing mocked tests alone does not close the finding.

## Approval and dependencies

Approval authorizes this owner-operated repair and the minimal required access-control and delivery-state changes, not a public credential-backed sync endpoint or unsolicited marketing enrollment.

The user must create and install the Shopify app and supply its credentials securely. Until then, the finding remains confirmed but unresolved; no app files or Shopify customer data have been changed.