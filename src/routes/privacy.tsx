import { createFileRoute } from "@tanstack/react-router";

import { CookieSettingsLink } from "@/components/CookieConsent";
import { PolicyPage } from "@/components/PolicyPage";

const SITE_URL = "https://kazevo.store";
const title = "Privacy Policy — kazevo by solarah";
const description =
  "How kazevo by solarah (Solarah Limited) collects, uses and protects your information, including cookies, analytics and advertising.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/privacy` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <PolicyPage
      title="Privacy Policy"
      intro="This policy explains what information we collect when you visit kazevo.store, how we use it and the choices you have."
    >
      <section>
        <h2>1. Who we are</h2>
        <p>
          kazevo.store is operated by <strong>Solarah Limited</strong>, Unit 505, 5/F, King's Commercial
          Building, 2-4 Chatham Court, Tsim Sha Tsui, Kowloon, Hong Kong. Contact us at{" "}
          <a href="mailto:info@solarah.net">info@solarah.net</a>.
        </p>
      </section>

      <section>
        <h2>2. What we collect</h2>
        <ul>
          <li>
            <strong>Orders:</strong> when you buy, payment and delivery details are collected on Shopify's
            secure checkout and handled under{" "}
            <a href="https://www.shopify.com/legal/privacy" target="_blank" rel="noreferrer">
              Shopify's Privacy Policy
            </a>
            .
          </li>
          <li>
            <strong>Email sign-ups:</strong> if you enter your email for a discount or updates, we store it to
            send you that offer and marketing emails. You can unsubscribe at any time.
          </li>
          <li>
            <strong>Your cart:</strong> items in your cart are remembered in your browser so they are still there
            when you come back.
          </li>
          <li>
            <strong>Visit statistics:</strong> we count page visits, the page you came from, your country,
            browser and device type, without identifying you.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Analytics and advertising</h2>
        <p>
          With your permission we also measure clicks on the site, and we use Meta (Facebook and Instagram)
          advertising cookies to see which of our ads bring visitors to the shop and to show relevant ads. Meta
          may combine this with information it already holds about you under its own privacy policy.
        </p>
        <p>
          Visitors in the EU/EEA, the UK, Switzerland and Canada are asked first, and nothing beyond the visit
          statistics above runs until they agree. If your browser sends a Global Privacy Control signal, we treat
          it as a refusal.
        </p>
        <p>
          You can change your choice at any time: <CookieSettingsLink className="font-medium text-primary hover:underline" />.
        </p>
      </section>

      <section>
        <h2>4. Who we share it with</h2>
        <p>
          We share information only with the services that run the shop: Shopify (store and checkout), Meta
          (advertising, only with your permission where asked), Judge.me (product reviews) and our hosting
          provider. We do not sell your personal information.
        </p>
      </section>

      <section>
        <h2>5. How long we keep it</h2>
        <p>
          We keep order records as long as required for tax and accounting, and email sign-ups until you
          unsubscribe. Your cookie choice is remembered for up to a year (a refusal for about six months, after
          which we may ask again).
        </p>
      </section>

      <section>
        <h2>6. Your rights</h2>
        <p>
          Depending on where you live, you may ask to see, correct or delete the personal information we hold
          about you, or object to how we use it. Email <a href="mailto:info@solarah.net">info@solarah.net</a>{" "}
          and we will respond within 30 days.
        </p>
      </section>

      <section>
        <h2>7. Changes</h2>
        <p>We may update this policy from time to time. The latest version is always on this page.</p>
        <p>Last updated: 5 December 2026.</p>
      </section>
    </PolicyPage>
  );
}
