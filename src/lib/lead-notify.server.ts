// Server-only helper that attempts to send the "new lead" notification email.
// Email sending is not active until a sender domain is verified for this project.
// Once it is, replace the body of sendLeadNotification with the real send and the
// admin page, status tracking, and resend button keep working unchanged.

export type NotifyOutcome =
  | { status: "sent"; error: null }
  | { status: "skipped"; error: string }
  | { status: "failed"; error: string };

export type LeadForNotification = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

export async function sendLeadNotification(lead: LeadForNotification): Promise<NotifyOutcome> {
  // No verified sender domain yet — record the attempt without failing the submission.
  console.info("[portfolio:leads] notification pending sender domain", lead.id);
  return {
    status: "skipped",
    error: "Email sending is not set up yet (no verified sender domain).",
  };
}

export async function recordNotificationOutcome(leadId: string, outcome: NotifyOutcome) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const now = new Date().toISOString();

  const { data: current } = await supabaseAdmin
    .from("contact_leads")
    .select("notification_attempts")
    .eq("id", leadId)
    .maybeSingle();

  const { error } = await supabaseAdmin
    .from("contact_leads")
    .update({
      notification_status: outcome.status,
      notification_attempts: (current?.notification_attempts ?? 0) + 1,
      notification_last_attempt_at: now,
      notification_sent_at: outcome.status === "sent" ? now : null,
      notification_error: outcome.error,
    })
    .eq("id", leadId);

  if (error) {
    console.error("[portfolio:leads] failed to record notification status", error.message);
  }
}
