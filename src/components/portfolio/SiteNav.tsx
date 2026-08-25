import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import resumeAsset from "@/assets/resume.pdf.asset.json";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled ? "border-border bg-background/90 backdrop-blur" : "border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8"
      >
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight">
          Deepshikha<span className="text-clay">.</span>
        </a>

        <ul className="hidden items-center gap-7 text-sm font-medium md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={resumeAsset.url}
          download="Deepshikha-Shah-Resume.pdf"
          className="rounded-full border border-ink bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-clay hover:border-clay"
        >
          Resume
        </a>
      </nav>
      <span className="sr-only">{profile.name}</span>
    </header>
  );
}
