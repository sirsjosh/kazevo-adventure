<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules

- Tracking consent goes through `src/lib/consent.ts` (`canTrack`, `saveChoices`, `onConsentChange`) and the Consent Mode defaults script that must stay first in `__root.tsx` head scripts. Why: one stored answer per purpose (analytics, advertising) keeps every tag in sync.
- The Meta pixel starts revoked (`fbq('consent','revoke')` in the head bootstrap) and `MetaPixelTracker` grants/inits only when `canTrack("advertising")` is true; `meta-pixel.ts` sends nothing until `setPixelConsent(true)`. Why: no ad tracking before consent in banner regions.
- Product views resolve event-time advertising permission and wait for pixel initialization centrally in `meta-pixel.ts`; recheck permission and the current page before sending, and discard pending views on withdrawal. Why: all product pages avoid the startup race without replaying refused views.
- Every page footer (and the 404/error pages) carries `CookieSettingsLink` plus a link to `/privacy`. Why: visitors must be able to change their choice anywhere; the banner links the policy route.
- Newsletter Shopify calls require verified auth and a protected owner role; only the private reservation can activate that role. Why: public email capture must never grant store administration.
- Shopify Admin authentication uses a store-owned app's client credentials and a token scoped to one owner action, never the Lovable Shopify connection token. Why: connection tokens do not belong to app runtime and worker memory must stay bounded.
- Newsletter claims and success timestamps are separate; finish updates must match the claim token and release failed attempts. Why: provider exceptions and overlapping actions cannot falsely mark deliveries successful.
- Newsletter marketing permission is explicitly recorded with its notice and server timestamp; checkout contact capture is not opt-in, and existing Shopify unsubscribe choices are not overwritten. Why: saved emails alone do not authorize marketing enrollment.
- `AuthSessionProvider` is the only client session listener; the public newsletter sign-in surface loads private totals only through authenticated owner-checked functions. Why: sign-out clears protected state and no private data is exposed through SSR or public loaders.
- A dedicated product page needs three things together: an entry in `productPages` (`src/lib/productContent.ts`), a route file copying an existing one, and a `DEDICATED_PAGES` entry in `src/routes/index.tsx`; sitemap and `/product/$handle` redirects derive from `productPages`. Product copy and specs state only facts from Shopify or the owner. Why: missing one leaves the shop grid on the generic page, and invented specs read as store claims.

- Cart add/update and checkout eligibility use `cartRules`; add-ons require a positive-quantity primary product, and direct accessory routes redirect home. Sync drops missing lines and clears accessory-only carts; offers use the boolean add result before claiming success. Why: saved links, stale carts and failed writes must not bypass upsell-only sales.
