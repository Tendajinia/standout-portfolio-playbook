import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import resumeAsset from "@/assets/resume.pdf.asset.json";

export function Hero() {
  return (
    <section id="top" className="paper-grain border-b border-border">
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <p className="eyebrow reveal">{profile.role}</p>

        <h1 className="reveal mt-6 font-display text-[clamp(2.75rem,9vw,7rem)] font-extrabold leading-[0.92]">
          Deepshikha
          <br />
          <span className="text-clay">Shah</span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          <p className="reveal max-w-2xl text-balance text-xl leading-relaxed sm:text-2xl">
            {profile.tagline}
          </p>

          <div className="reveal space-y-5">
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
              {profile.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3 text-sm font-semibold text-clay-foreground transition-transform hover:-translate-y-0.5"
              >
                See my work <ArrowDownRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-3 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
              >
                Start a conversation
              </a>
              <a
                href={resumeAsset.url}
                download={resumeAsset.original_filename}
                className="inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-3 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
              >
                <Download className="size-4" aria-hidden="true" />
                Download resume (PDF)
              </a>
            </div>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 text-clay" aria-hidden="true" />
              {profile.location}
            </p>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-background px-5 py-6">
              <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
