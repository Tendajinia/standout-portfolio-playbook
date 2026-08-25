import { credentials, skillGroups } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">Skills &amp; credentials</p>
          <h2
            id="skills-heading"
            className="mt-4 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl"
          >
            The toolkit behind the work.
          </h2>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-2">
          <div className="space-y-8">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3 className="font-display text-lg font-bold">{group.label}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-secondary-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-display text-lg font-bold">Selected certifications</h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {credentials.map((credential) => (
                <li key={credential.name} className="py-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-clay">
                    {credential.org}
                  </p>
                  <p className="mt-1.5 text-base">{credential.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
