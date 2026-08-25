import { Link } from "@tanstack/react-router";
import { ArrowLeft, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

const suggestions = [
  { label: "About", hash: "#about" },
  { label: "Work", hash: "#work" },
  { label: "Testimonials", hash: "#testimonials" },
  { label: "Skills", hash: "#skills" },
  { label: "Contact", hash: "#contact" },
];

export function NotFound() {
  return (
    <main className="flex min-h-dvh items-center bg-background">
      <div className="mx-auto w-full max-w-3xl px-5 py-20 sm:px-8">
        <p className="eyebrow">Error 404</p>
        <p className="mt-6 font-display text-7xl font-extrabold leading-none text-clay sm:text-8xl">
          404
        </p>
        <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl">
          This page wandered off the roadmap.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          The link you followed doesn&apos;t exist anymore — but the good stuff is still one click
          away. Head back to the portfolio, or jump straight to a section.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-clay px-6 py-3 text-sm font-semibold text-clay-foreground transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to the portfolio
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground px-6 py-3 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
          >
            <Mail className="size-4" aria-hidden="true" />
            Email me instead
          </a>
        </div>

        <nav aria-label="Portfolio sections" className="mt-12 border-t border-border pt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {suggestions.map((item) => (
              <li key={item.hash}>
                <Link
                  to="/"
                  hash={item.hash.slice(1)}
                  className="inline-flex min-h-11 items-center hover:text-clay"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
