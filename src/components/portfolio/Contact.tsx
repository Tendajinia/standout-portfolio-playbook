import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Download, Linkedin, Mail, Phone, Send, Twitter } from "lucide-react";
import { Spinner } from "@/components/portfolio/Loading";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/portfolio";
import { submitContactMessage } from "@/lib/contact.functions";
import resumeAsset from "@/assets/resume.pdf.asset.json";

export function Contact() {
  const submit = useServerFn(submitContactMessage);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setPending(true);
    try {
      await submit({
        data: {
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          message: String(formData.get("message") ?? ""),
        },
      });
      toast.success("Message sent — I'll be in touch soon.");
      setSent(true);
      form.reset();
    } catch (error) {
      const message =
        error instanceof Error && error.message.includes("email")
          ? "Please check your details and try again."
          : "Something went wrong. Please email me directly.";
      toast.error(message);
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">Contact</p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl"
            >
              Let&apos;s build something worth measuring.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Whether you are hiring, scoping a research project, or need a digital strategy that
              stakeholders will actually adopt — I would love to hear about it.
            </p>

            <ul className="mt-10 space-y-2 text-base">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-11 items-center gap-3 py-1 hover:text-clay"
                >
                  <Mail className="size-5 text-clay" aria-hidden="true" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="inline-flex min-h-11 items-center gap-3 py-1 hover:text-clay"
                >
                  <Phone className="size-5 text-clay" aria-hidden="true" />
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 py-1 hover:text-clay"
                >
                  <Linkedin className="size-5 text-clay" aria-hidden="true" />
                  linkedin.com/in/deepshikhashah
                </a>
              </li>
              <li>
                <a
                  href={profile.x}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 py-1 hover:text-clay"
                >
                  <Twitter className="size-5 text-clay" aria-hidden="true" />
                  x.com/onchainlayla
                </a>
              </li>
            </ul>

            <a
              href={resumeAsset.url}
              download="Deepshikha-Shah-Resume.pdf"
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-3 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
            >
              <Download className="size-4" aria-hidden="true" />
              Download resume (PDF)
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-border bg-card p-7 shadow-sm"
          >
           <div className="space-y-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Send me a note and I usually reply within a couple of business days.
              </p>
              {sent ? (
                <div
                  role="status"
                  className="rounded-lg border border-clay/40 bg-clay/10 p-4 text-sm font-medium"
                >
                  Thanks — your message is with me. I usually reply within a couple of days.
                </div>
              ) : null}
              <div className="space-y-2">
                <Label htmlFor="name">Your name</Label>
                <Input id="name" name="name" required maxLength={120} placeholder="Jane Doe" className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="jane@company.com"
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">What can I help with?</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={4000}
                  rows={6}
                  placeholder="A little about the role, project, or idea…"
                />
              </div>
              <Button
                type="submit"
                disabled={pending}
                aria-busy={pending}
                className="h-11 w-full gap-2"
              >
                {pending ? <Spinner /> : <Send className="size-4" aria-hidden="true" />}
                {pending ? "Sending…" : "Send message"}
              </Button>
              <p role="status" aria-live="polite" className="min-h-5 text-xs text-muted-foreground">
                {pending ? "Sending your message…" : ""}
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Your details are stored securely so I can reply, and are never shared or used for
                marketing.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
