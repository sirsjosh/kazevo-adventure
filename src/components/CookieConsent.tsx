import { useRouterState } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
const POLICY_PATH = "/privacy";
const OPEN_SETTINGS_EVENT = "kazevo:open-cookie-settings";

/** Opens the cookie settings from anywhere (footer links, error pages). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className ?? "hover:text-foreground"}>
      Cookie settings
    </button>
  );
}

function hasGpc() {
  return (
    typeof navigator !== "undefined" &&
    (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true
  );
}

export function CookieConsent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"banner" | "settings">("banner");
  const [switches, setSwitches] = useState<Record<Purpose, boolean>>({ analytics: false, advertising: false });
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const gpc = mounted && hasGpc();
  const onPolicyPage = pathname === POLICY_PATH;
  const modal = open && !onPolicyPage;

  const loadSwitches = useCallback(() => {
    setSwitches({
      analytics: readChoice("analytics") === "granted",
      advertising: readChoice("advertising") === "granted",
    });
  }, []);

  useEffect(() => {
    setMounted(true);
    let cancelled = false;
    void needsAnswer(PURPOSES).then((needed) => {
      if (!cancelled && needed) {
        setView("banner");
        setOpen(true);
      }
    });
    const openSettings = () => {
      loadSwitches();
      setView("settings");
      setOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    const unsubscribe = onConsentChange(loadSwitches);
    return () => {
      cancelled = true;
      window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
      unsubscribe();
    };
  }, [loadSwitches]);

  // Modal behaviour: inert background, scroll lock, focus trap. Not on the policy page.
  useEffect(() => {
    if (!modal) return;
    const host = portalRef.current;
    const siblings = Array.from(document.body.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== host,
    );
    const wasInert = siblings.map((el) => el.inert);
    siblings.forEach((el) => (el.inert = true));
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const previous = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(panelRef.current?.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!panelRef.current?.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      siblings.forEach((el, i) => (el.inert = wasInert[i] ?? false));
      document.documentElement.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [modal, view]);

  // On the policy page the panel sits at the bottom; pad the page so it never covers the end.
  useEffect(() => {
    if (!open || !onPolicyPage || !panelRef.current) return;
    const el = panelRef.current;
    const apply = () => (document.body.style.paddingBottom = `${el.offsetHeight + 16}px`);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.body.style.paddingBottom = "";
    };
  }, [open, onPolicyPage, view]);

  if (!mounted || !open) return null;

  const decideAll = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice, advertising: choice });
    setOpen(false);
  };
  const saveSettings = () => {
    saveChoices({
      analytics: switches.analytics ? "granted" : "denied",
      advertising: switches.advertising ? "granted" : "denied",
    });
    setOpen(false);
  };

  const equalBtn =
    "flex-1 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:scale-[1.02] focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

  const panel = (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal={modal ? true : undefined}
      aria-labelledby="cookie-title"
      className={
        onPolicyPage
          ? "fixed inset-x-0 bottom-0 z-[70] border-t border-border bg-background p-5 shadow-lg"
          : "relative w-full max-w-lg rounded-3xl bg-background p-6 shadow-2xl sm:p-7"
      }
    >
      <div className={onPolicyPage ? "mx-auto max-w-3xl" : undefined}>
        <h2 id="cookie-title" className="font-display text-xl font-black tracking-tight text-foreground">
          {view === "banner" ? "Your privacy" : "Cookie settings"}
        </h2>

        {view === "banner" ? (
          <>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We count visits without identifying you. If you accept, we also measure clicks and use advertising
              cookies to see which of our ads bring you here and show you relevant ones. This helps us improve the
              site and measure our advertising.{" "}
              <a href={POLICY_PATH} className="font-medium text-primary underline-offset-2 hover:underline">
                Privacy policy
              </a>
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button type="button" className={equalBtn} onClick={() => decideAll("denied")}>
                Reject all
              </button>
              <button type="button" className={equalBtn} onClick={() => decideAll("granted")}>
                Accept all
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                loadSwitches();
                setView("settings");
              }}
              className="mt-3 w-full text-center text-sm font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
            >
              Cookie settings
            </button>
          </>
        ) : (
          <>
            {gpc && (
              <p className="mt-3 rounded-2xl bg-muted p-3 text-sm text-foreground">
                Your browser's privacy signal is on, so analytics and advertising stay off.
              </p>
            )}
            <ul className="mt-4 space-y-3">
              <li className="rounded-2xl border border-border p-4">
                <p className="text-sm font-semibold text-foreground">Necessary</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Always on. Keeps the shop and your cart working.
                </p>
              </li>
              {(
                [
                  {
                    key: "analytics",
                    title: "Analytics, provided by Lovable",
                    text: "Measures clicks so we can improve the site. We count visits without identifying you.",
                  },
                  {
                    key: "advertising",
                    title: "Advertising, provided by Meta",
                    text: "Advertising cookies that measure which ads bring you here and help show relevant ads.",
                  },
                ] as const
              ).map((row) => (
                <li key={row.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border p-4">
                  <div className="min-w-0">
                    <label htmlFor={`consent-${row.key}`} className="text-sm font-semibold text-foreground">
                      {row.title}
                    </label>
                    <p className="mt-1 text-xs text-muted-foreground">{row.text}</p>
                  </div>
                  <button
                    id={`consent-${row.key}`}
                    type="button"
                    role="switch"
                    aria-checked={!gpc && switches[row.key]}
                    disabled={gpc}
                    onClick={() => setSwitches((s) => ({ ...s, [row.key]: !s[row.key] }))}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${
                      !gpc && switches[row.key] ? "bg-primary" : "bg-muted-foreground/30"
                    }`}
                  >
                    <span
                      className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-background shadow-sm transition-transform ${
                        !gpc && switches[row.key] ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button type="button" className={equalBtn} onClick={saveSettings}>
                Save choices
              </button>
            </div>
            <a href={POLICY_PATH} className="mt-3 block text-center text-sm font-medium text-primary hover:underline">
              Privacy policy
            </a>
          </>
        )}
      </div>
    </div>
  );

  return createPortal(
    <div ref={portalRef} className="contents">
      {onPolicyPage ? (
        panel
      ) : (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4">{panel}</div>
      )}
    </div>,
    document.body,
  );
}
