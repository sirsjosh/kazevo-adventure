import { useRouter } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { canTrack, onConsentChange } from "@/lib/consent";
import {
  captureClickIds,
  initPixel,
  isTrackingEnabled,
  readKnownUser,
  setPixelConsent,
  setPixelReady,
  trackPageView,
  type PixelUserData,
} from "@/lib/meta-pixel";

/**
 * Starts the Meta pixel only after advertising consent (granted by default
 * outside the banner's regions; asked first in the EU/EEA, UK, CH and Canada).
 */
export function MetaPixelTracker() {
  const router = useRouter();
  const lastPathRef = useRef<string | null>(null);
  const initialisingRef = useRef<Promise<void> | null>(null);
  const activeRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || !isTrackingEnabled()) return;
    let cancelled = false;
    let syncVersion = 0;

    const sync = async () => {
      const version = ++syncVersion;
      const allowed = await canTrack("advertising");
      if (cancelled || version !== syncVersion) return;
      if (!allowed) {
        activeRef.current = false;
        initialisingRef.current = null;
        setPixelConsent(false);
        return;
      }
      if (activeRef.current) return;
      setPixelConsent(true);
      // Persist fbclid / _fbp / _fbc so they can be forwarded to Shopify checkout.
      captureClickIds();
      if (!initialisingRef.current) {
        // Advanced matching: values are normalised and SHA-256 hashed in the browser.
        const userData: PixelUserData = { ...readKnownUser() };
        initialisingRef.current = initPixel(userData);
      }
      await initialisingRef.current;
      if (cancelled || version !== syncVersion || !(await canTrack("advertising"))) return;
      activeRef.current = true;
      setPixelReady();
      lastPathRef.current = window.location.pathname;
      trackPageView();
    };

    void sync();
    const unsubscribeConsent = onConsentChange(() => void sync());
    const unsubscribeRouter = router.subscribe("onResolved", () => {
      const path = window.location.pathname;
      if (activeRef.current && path !== lastPathRef.current) {
        lastPathRef.current = path;
        trackPageView();
      }
    });

    return () => {
      cancelled = true;
      unsubscribeConsent();
      unsubscribeRouter();
    };
  }, [router]);

  return null;
}
