import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(120),
  email: z.string().trim().email("Please add a valid email").max(255),
  message: z.string().trim().min(10, "A little more detail helps").max(4000),
});

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: lead, error } = await supabaseAdmin
      .from("contact_leads")
      .insert({
        name: data.name,
        email: data.email,
        message: data.message,
      })
      .select("id, name, email, message, created_at")
      .single();

    if (error || !lead) {
      console.error("[portfolio:contact] failed to save lead", error?.message);
      throw new Error("Could not save your message");
    }

    // Notification is best-effort: never fail the visitor's submission because of it.
    try {
      const { sendLeadNotification, recordNotificationOutcome } = await import(
        "./lead-notify.server"
      );
      const outcome = await sendLeadNotification(lead);
      await recordNotificationOutcome(lead.id, outcome);
    } catch (notifyError) {
      console.error("[portfolio:contact] notification step failed", notifyError);
    }

    return { ok: true as const };
  });
