import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

const AuthSessionContext = createContext<{ session: Session | null; ready: boolean }>({ session: null, ready: false });

/** One session listener for the app; no role or permission comes from browser storage. */
export function AuthSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const queryClient = useQueryClient();
  const router = useRouter();
  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active) { setSession(data.session); setReady(true); }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setReady(true);
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (event === "SIGNED_OUT") {
        void queryClient.cancelQueries({ queryKey: ["newsletter-owner"] });
        queryClient.removeQueries({ queryKey: ["newsletter-owner"] });
      } else void queryClient.invalidateQueries({ queryKey: ["newsletter-owner"] });
      void router.invalidate();
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, [queryClient, router]);
  return <AuthSessionContext.Provider value={{ session, ready }}>{children}</AuthSessionContext.Provider>;
}

export const useAuthSession = () => useContext(AuthSessionContext);