import { Quote } from "lucide-react";
import { testimonials } from "@/data/portfolio";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-border bg-ink text-cream"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-clay-bright">
            Testimonials
          </p>
          <h2
            id="testimonials-heading"
            className="mt-4 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl"
          >
            What supervisors say about the impact.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/70">
            Quoted from written letters of recommendation.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li
              key={testimonial.name}
              className="flex flex-col rounded-xl border border-cream/15 bg-cream/5 p-7"
            >
              <Quote className="size-7 text-clay-bright" aria-hidden="true" />
              <h3 className="mt-5 text-xs font-semibold uppercase tracking-widest text-clay-bright">
                {testimonial.impact}
              </h3>
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-cream/85">
                {testimonial.quote}
              </blockquote>
              <footer className="mt-6 border-t border-cream/15 pt-5">
                <p className="font-display text-lg font-bold">{testimonial.name}</p>
                <p className="mt-1 text-sm text-cream/70">{testimonial.title}</p>
                <p className="text-sm text-cream/70">{testimonial.org}</p>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
