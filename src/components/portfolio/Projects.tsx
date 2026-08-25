import { projects } from "@/data/portfolio";

export function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-border bg-secondary/50"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">Selected work</p>
          <h2
            id="work-heading"
            className="mt-4 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl"
          >
            Projects that moved something real.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Strategy documents that got adopted, dashboards that got used, and communities that kept
            meeting after the workshop ended.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <li
              key={project.title}
              className="group flex flex-col rounded-xl border border-border bg-background p-7 transition-colors hover:border-clay"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-sm font-bold text-clay">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {project.period}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-olive">{project.org}</p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {project.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm leading-relaxed">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-clay" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
