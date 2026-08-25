import { aboutParagraphs, focusAreas } from "@/data/portfolio";
import portraitAsset from "@/assets/deepshikha-shah.png.asset.json";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">About</p>
            <h2
              id="about-heading"
              className="mt-4 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl"
            >
              Politics, computing, and a habit of shipping.
            </h2>
            <img
              src={portraitAsset.url}
              alt="Portrait of Deepshikha Shah, data scientist and founder, seated outdoors under a yellow umbrella"
              width={696}
              height={803}
              loading="lazy"
              decoding="async"
              className="mt-8 w-full max-w-sm rounded-lg border border-border object-cover"
            />
          </div>


          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {focusAreas.map((area) => (
            <li key={area.title} className="bg-background p-7">
              <h3 className="font-display text-xl font-bold">{area.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
