export const NEWSLETTER_NOTICE_VERSION = "newsletter-2026-12-15";
export const NEWSLETTER_NOTICE = "I agree to receive kazevo news and offers by email. I can unsubscribe at any time.";

export function isNewsletterOwner(userId: string | null, result: { data: boolean | null; error: unknown }): boolean {
  return !!userId && !result.error && result.data === true;
}

export function canSyncNewsletter(subscriber: {
  marketing_opt_in: boolean;
  marketing_consent_at: string | null;
  marketing_notice_version: string | null;
  shopify_synced_at: string | null;
  shopify_sync_error_code?: string | null;
}) {
  return subscriber.marketing_opt_in && !!subscriber.marketing_consent_at &&
    subscriber.marketing_notice_version === NEWSLETTER_NOTICE_VERSION &&
    subscriber.shopify_synced_at === null && subscriber.shopify_sync_error_code !== "unsubscribed";
}
