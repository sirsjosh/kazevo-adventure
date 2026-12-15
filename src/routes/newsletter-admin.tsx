import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Mail, RefreshCw, ShieldCheck } from "lucide-react";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { useAuthSession } from "@/components/AuthSessionProvider";
import { CookieSettingsLink } from "@/components/CookieConsent";
import { Button } from "@/components/ui/button";
import { getNewsletterSyncStatus, syncPendingNewsletters } from "@/lib/shopify-customers.functions";

// Public sign-in surface: no private data is loaded until the server verifies the owner.
export const Route = createFileRoute("/newsletter-admin")({
  head: () => ({ meta: [
    { title: "Newsletter management | kazevo" },
    { name: "description", content: "Private newsletter delivery controls for the kazevo store owner." },
    { name: "robots", content: "noindex, nofollow" },
    { property: "og:title", content: "Newsletter management | kazevo" },
    { property: "og:description", content: "Private newsletter delivery controls for the kazevo store owner." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: NewsletterAdmin,
});

function NewsletterAdmin() {
  const { session, ready } = useAuthSession();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const getStatus = useServerFn(getNewsletterSyncStatus);
  const sync = useServerFn(syncPendingNewsletters);
  const status = useQuery({ queryKey: ["newsletter-owner", session?.user.id], queryFn: () => getStatus(), enabled: ready && !!session, retry: false });
  const signIn = useMutation({
    mutationFn: async (provider: "google" | "lovable") => {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/newsletter-admin` });
      if (result.error) throw new Error("Sign-in could not be completed. Please try again.");
    },
  });
  const delivery = useMutation({ mutationFn: () => sync(), onSuccess: () => queryClient.invalidateQueries({ queryKey: ["newsletter-owner"] }) });
  const signOut = useMutation({ mutationFn: async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/newsletter-admin", replace: true });
  } });
  const owner = status.data?.authorized ? status.data : null;
  return (
    <div className="min-h-screen bg-background px-5 py-8 text-foreground sm:py-14">
      <main className="mx-auto max-w-2xl">
        <Link to="/" className="text-sm font-semibold text-primary">← Back to kazevo</Link>
        <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-9">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold"><ShieldCheck size={14} /> Owner only</span>
          <h1 className="mt-5 font-display text-3xl font-extrabold">Newsletter management</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Send explicitly opted-in subscribers to Shopify. Checkout contact emails are never automatically enrolled.</p>
          {!ready ? <p className="mt-8" role="status">Checking sign-in…</p> : !session ? (
            <div className="mt-8 space-y-3">
              <p className="text-sm">Sign in with the account approved for this store.</p>
              <Button variant="outline" className="h-12 w-full gap-2.5 border-[#747775] bg-white px-3 font-medium text-[#1F1F1F] hover:bg-[#F2F2F2]" disabled={signIn.isPending} onClick={() => signIn.mutate("google")}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
                Continue with Google
              </Button>
              <Button variant="outline" className="h-12 w-full gap-2.5" disabled={signIn.isPending} onClick={() => signIn.mutate("lovable")}><LovableMark className="h-[18px] w-[18px]" />Continue with Lovable</Button>
              {signIn.isError && <p role="alert" className="text-sm text-destructive">{signIn.error.message}</p>}
            </div>
          ) : (
            <div className="mt-8 space-y-5">
              {status.isPending && <p role="status">Checking owner access…</p>}
              {status.isError && <p role="alert">Owner access could not be checked. Please refresh or sign in again.</p>}
              {status.data && !status.data.authorized && <p role="alert">This account does not have store owner access.</p>}
              {owner && <>
                <div className="grid grid-cols-2 gap-3">
                  {[["Ready to send", owner.pending], ["Synced with Shopify", owner.synced], ["Without recorded opt-in", owner.excluded], ["Shopify consent protected", owner.held]].map(([label, value]) => <div key={label} className="rounded-2xl bg-muted p-4"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>)}
                </div>
                {!owner.configured && <p role="status" className="rounded-2xl border border-border p-4 text-sm">Shopify app credentials are not connected yet. Signups stay saved, but cannot be sent to Shopify.</p>}
                <Button className="w-full gap-2" disabled={!owner.configured || owner.pending === 0 || delivery.isPending} onClick={() => delivery.mutate()}><Mail size={16} />{delivery.isPending ? "Sending…" : "Send next 10 subscribers"}</Button>
                <Button variant="outline" className="w-full gap-2" disabled={status.isFetching || delivery.isPending} onClick={() => void status.refetch()}><RefreshCw size={16} />Refresh totals</Button>
                {delivery.data && <p role="status" className="text-sm">{delivery.data.status === "not_configured" ? "Shopify credentials are required before sending." : `${delivery.data.synced} synced · ${delivery.data.failed} failed · ${delivery.data.skipped} skipped. Failed attempts remain available to retry.`}</p>}
                {delivery.isError && <p role="alert" className="text-sm text-destructive">Delivery could not complete. Refresh totals before retrying.</p>}
                <p className="text-xs leading-relaxed text-muted-foreground">Historical emails without recorded opt-in are excluded, even if an older attempt marked them synced. Existing Shopify unsubscribe and pending consent choices are protected.</p>
              </>}
              <Button variant="outline" className="w-full" disabled={signOut.isPending} onClick={() => signOut.mutate()}>Sign out</Button>
            </div>
          )}
        </div>
      </main>
      <footer className="mx-auto mt-8 flex max-w-2xl flex-wrap gap-5 text-xs text-muted-foreground"><CookieSettingsLink /><Link to="/privacy">Privacy policy</Link></footer>
    </div>
  );
}