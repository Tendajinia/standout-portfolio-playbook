import { profile } from "@/data/portfolio";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-extrabold tracking-tight">
              Deepshikha<span className="text-clay">.</span>
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {profile.role}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Sections
            </h2>
            <ul className="mt-3 space-y-1 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-9 items-center transition-colors hover:text-clay"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Elsewhere
            </h2>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-9 items-center transition-colors hover:text-clay"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-9 items-center transition-colors hover:text-clay"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={profile.x}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-9 items-center transition-colors hover:text-clay"
                >
                  X (@onchainlayla)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Deepshikha Shah · {profile.location}
        </p>
      </div>
    </footer>
  );
}
