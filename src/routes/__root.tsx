import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartDrawer } from "@/components/CartDrawer";
import { DiscountPopup } from "@/components/DiscountPopup";
import { MetaPixelTracker } from "@/components/MetaPixelTracker";
import { MarketProvider } from "@/components/MarketProvider";
import { useCartSync } from "@/hooks/useCartSync";
import { CookieConsent, CookieSettingsLink } from "@/components/CookieConsent";
import { detectCountry } from "@/lib/market";
import { AuthSessionProvider } from "@/components/AuthSessionProvider";

const CONSENT_DEFAULTS = `window.consentAskEverywhere = false;
window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}
var outsideConsentRegions = window.consentAskEverywhere === true ? "denied" : "granted";
gtag("consent", "default", {
  analytics_storage: outsideConsentRegions,
  ad_storage: outsideConsentRegions,
  ad_user_data: outsideConsentRegions,
  ad_personalization: outsideConsentRegions,
});
gtag("consent", "default", {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  wait_for_update: 500,
  region:
    "AT,BE,BG,HR,CY,CZ,DK,EE,FI,FR,DE,GR,HU,IE,IT,LV,LT,LU,MT,NL,PL,PT,RO,SK,SI,ES,SE,IS,LI,NO,GB,CH,RE,GP,MQ,GF,YT,MF,AX,CA-QC".split(
      ",",
    ),
});
(function () {
  var signals = {
    analytics: ["analytics_storage"],
    advertising: ["ad_storage", "ad_user_data", "ad_personalization"],
  };
  for (var purpose in signals) {
    var choice = null;
    try {
      var saved = JSON.parse(localStorage.getItem("cookie_consent_" + purpose) || "null");
      if (
        saved &&
        (saved.choice === "denied" || (saved.choice === "granted" && Date.now() - saved.at < 365 * 86400000))
      ) {
        choice = saved.choice;
      }
    } catch (e) {}
    if (navigator.globalPrivacyControl === true) choice = "denied";
    if (!choice) continue;
    var update = {};
    signals[purpose].forEach(function (signal) {
      update[signal] = choice;
    });
    gtag("consent", "update", update);
  }
})();
`;


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
        <div className="mt-6 text-xs text-muted-foreground">
          <CookieSettingsLink />
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error instanceof Error ? error : new Error(String(error)), { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
        <div className="mt-6 text-xs text-muted-foreground">
          <CookieSettingsLink />
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async () => {
    const countryCode = await detectCountry();
    return { countryCode };
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "kazevo" },
      { name: "google-site-verification", content: "fzElT7i1RFRJukkOVkivC4AwD9z1YoXvOnc-imTzsWM" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kazevo-adventure-launch.lovable.app/" },
      { property: "og:site_name", content: "kazevo by solarah" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "kazevo by solarah — 190g Ultralight Adventure Backpacks" },
      { property: "og:title", content: "kazevo by solarah — 190g Ultralight Adventure Backpacks" },
      { name: "twitter:title", content: "kazevo by solarah — 190g Ultralight Adventure Backpacks" },
      { name: "description", content: "kazevo by solarah makes 190g ultralight, weather-resistant nylon backpacks in vivid colorways. Ergonomic arc straps, 18L capacity, built for trail days." },
      { property: "og:description", content: "kazevo by solarah makes 190g ultralight, weather-resistant nylon backpacks in vivid colorways. Ergonomic arc straps, 18L capacity, built for trail days." },
      { name: "twitter:description", content: "kazevo by solarah makes 190g ultralight, weather-resistant nylon backpacks in vivid colorways. Ergonomic arc straps, 18L capacity, built for trail days." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/c6e9e54a-dc01-4069-8a0b-7c7483ec778a/id-preview-9bcaa8a4--44ab39b5-ed9e-4af7-8a4c-5c5c342799a6.lovable.app-1785581284915.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/c6e9e54a-dc01-4069-8a0b-7c7483ec778a/id-preview-9bcaa8a4--44ab39b5-ed9e-4af7-8a4c-5c5c342799a6.lovable.app-1785581284915.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@700;800;900&display=optional",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
    ],
    scripts: [
      {
        // Google Consent Mode defaults — must stay the first script.
        children: CONSENT_DEFAULTS,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "kazevo by solarah",
          url: "https://kazevo-adventure-launch.lovable.app/",
          description:
            "kazevo by solarah designs 190g ultralight, weather-resistant nylon hiking backpacks in vivid colorways.",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "kazevo by solarah",
          url: "https://kazevo-adventure-launch.lovable.app/",
        }),
      },
      {
        type: "text/javascript",
        // Bootstrap only — init + PageView happen in MetaPixelTracker once the
        // advanced-matching values have been hashed client-side. Host-guarded so
        // preview/dev domains never attach to the Meta dataset.
        children: `if(["kazevo.store","www.kazevo.store"].indexOf(location.hostname)>-1){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];n('consent','revoke');t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');}`,
      },

    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});


function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}


function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { countryCode } = Route.useLoaderData();
  useCartSync();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthSessionProvider>
      <MarketProvider initialCountryCode={countryCode}>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <MetaPixelTracker />
        <Outlet />
        <CartDrawer />
        <DiscountPopup />
        <CookieConsent />
      </MarketProvider>
      </AuthSessionProvider>
    </QueryClientProvider>
  );
}

