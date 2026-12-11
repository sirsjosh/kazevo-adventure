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
