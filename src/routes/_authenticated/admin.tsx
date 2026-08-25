import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, RefreshCw, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner, SkeletonCard } from "@/components/portfolio/Loading";
import { supabase } from "@/integrations/supabase/client";
import { listRecentLeads, resendLeadNotification, type LeadRow } from "@/lib/leads.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Lead inbox — Deepshikha Shah" },
      { name: "description", content: "Recent contact form leads and notification status." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Lead inbox — Deepshikha Shah" },
      { property: "og:description", content: "Recent contact form leads and notification status." },
    ],
  }),
  component: AdminPage,
});

const statusStyles: Record<string, string> = {
  sent: "bg-primary/15 text-primary border-primary/30",
  pending: "bg-muted text-muted-foreground border-border",
  skipped: "bg-muted text-muted-foreground border-border",
  failed: "bg-destructive/15 text-destructive border-destructive/30",
};

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function AdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const fetchLeads = useServerFn(listRecentLeads);
  const resend = useServerFn(resendLeadNotification);
  const [busyId, setBusyId] = useState<string | null>(null);

  const { data, isLoading, isError, refetch, isRefetching } = useQuery({
    queryKey: ["admin", "leads"],
    queryFn: () => fetchLeads(),
  });

  const resendMutation = useMutation({
    mutationFn: (id: string) => resend({ data: { id } }),
    onMutate: (id: string) => setBusyId(id),
    onSuccess: (result) => {
      if (result.status === "sent") toast.success("Notification sent.");
      else if (result.status === "skipped")
        toast.info(result.error ?? "Email sending isn't set up yet.");
      else toast.error(result.error ?? "Notification failed.");
      queryClient.invalidateQueries({ queryKey: ["admin", "leads"] });
    },
    onError: () => toast.error("Could not resend the notification."),
    onSettled: () => setBusyId(null),
  });

  async function signOut() {
    await supabase.auth.signOut();
    queryClient.clear();
    navigate({ to: "/auth" });
  }

  const leads: LeadRow[] = data?.leads ?? [];

  return (
    <main className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05]">Lead inbox</h1>
          <p className="mt-2 text-muted-foreground">
            The 100 most recent messages from your contact form.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isRefetching} aria-busy={isRefetching}>
            <RefreshCw className={`size-4 ${isRefetching ? "animate-spin" : ""}`} aria-hidden />
            Refresh
          </Button>
          <Button variant="ghost" size="sm" onClick={signOut}>
            Sign out
          </Button>
        </div>
      </div>

      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to portfolio
      </Link>

      <div className="mt-10 space-y-4">
        {isLoading ? (
          <div role="status" aria-live="polite" className="space-y-4">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Spinner className="text-clay" />
              Loading leads…
            </p>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : null}

        {isError ? (
          <p className="text-destructive">Could not load leads. Try refreshing.</p>
        ) : null}

        {!isLoading && data && !data.isAdmin ? (
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="font-display text-xl font-bold">No admin access</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              This account isn&apos;t marked as an admin yet, so leads stay hidden. Ask for the
              admin role to be granted to this account, then refresh.
            </p>
          </div>
        ) : null}

        {!isLoading && data?.isAdmin && leads.length === 0 ? (
          <p className="text-muted-foreground">No leads yet — your inbox is clear.</p>
        ) : null}

        {leads.map((lead) => (
          <article key={lead.id} className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold">{lead.name}</h2>
                <a
                  href={`mailto:${lead.email}`}
                  className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  {lead.email}
                </a>
              </div>
              <Badge
                variant="outline"
                className={statusStyles[lead.notification_status] ?? statusStyles["pending"]}
              >
                {lead.notification_status}
              </Badge>
            </div>

            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{lead.message}</p>

            <dl className="mt-5 grid gap-3 border-t border-border pt-4 text-xs text-muted-foreground sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="font-semibold uppercase tracking-wide">Received</dt>
                <dd className="mt-1">{formatDate(lead.created_at)}</dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wide">Notified</dt>
                <dd className="mt-1">{formatDate(lead.notification_sent_at)}</dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wide">Last attempt</dt>
                <dd className="mt-1">{formatDate(lead.notification_last_attempt_at)}</dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wide">Attempts</dt>
                <dd className="mt-1">{lead.notification_attempts}</dd>
              </div>
            </dl>

            {lead.notification_error ? (
              <p className="mt-3 text-xs text-muted-foreground">{lead.notification_error}</p>
            ) : null}

            <div className="mt-5">
              <Button
                size="sm"
                variant="outline"
                disabled={busyId === lead.id}
                aria-busy={busyId === lead.id}
                onClick={() => resendMutation.mutate(lead.id)}
              >
                {busyId === lead.id ? <Spinner /> : <Send className="size-4" aria-hidden />}
                {busyId === lead.id ? "Sending…" : "Resend notification"}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
