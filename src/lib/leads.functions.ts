import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type LeadRow = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
  notification_status: string;
  notification_attempts: number;
  notification_last_attempt_at: string | null;
  notification_sent_at: string | null;
  notification_error: string | null;
};

export const listRecentLeads = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ leads: LeadRow[]; isAdmin: boolean }> => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });

    if (!isAdmin) return { leads: [], isAdmin: false };

    const { data, error } = await context.supabase
      .from("contact_leads")
      .select(
        "id, name, email, message, created_at, notification_status, notification_attempts, notification_last_attempt_at, notification_sent_at, notification_error",
      )
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) throw new Error("Could not load leads");

    return { leads: (data ?? []) as LeadRow[], isAdmin: true };
  });

export const resendLeadNotification = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");

    const { data: lead, error } = await context.supabase
      .from("contact_leads")
      .select("id, name, email, message, created_at")
      .eq("id", data.id)
      .maybeSingle();

    if (error || !lead) throw new Error("Lead not found");

    const { sendLeadNotification, recordNotificationOutcome } = await import(
      "./lead-notify.server"
    );
    const outcome = await sendLeadNotification(lead);
    await recordNotificationOutcome(lead.id, outcome);

    return { status: outcome.status, error: outcome.error };
  });
