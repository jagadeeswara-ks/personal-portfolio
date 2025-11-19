import { testimonials } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-b border-slate-200 bg-white px-4 py-20 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="Trust"
          title="References, shared with consent"
          description="I only share other people’s words privately. The note below explains why."
        />

        {testimonials.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-6 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
            I don’t publish quotes without explicit permission. If you need references, email me and I’ll connect you once it makes sense for both sides.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-white to-slate-100 p-6 text-sm shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-xl dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 dark:text-slate-200"
              >
                <svg
                  className="h-6 w-6 text-primary"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M7.17 6.33C5 8.5 3.92 10.77 3.92 13.14c0 3.26 1.79 5.12 4.46 5.12 2.33 0 3.92-1.74 3.92-4.21 0-2.5-1.72-4.45-4.21-4.45-.86 0-1.56.24-2.17.69.46-1.62 1.5-3.04 3.22-4.43L7.17 6.33zm9 0C14 8.5 12.92 10.77 12.92 13.14c0 3.26 1.79 5.12 4.46 5.12 2.33 0 3.92-1.74 3.92-4.21 0-2.5-1.72-4.45-4.21-4.45-.86 0-1.56.24-2.17.69.46-1.62 1.5-3.04 3.22-4.43L16.17 6.33z" />
                </svg>
                <blockquote className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  {testimonial.name} · {testimonial.title}{' '}
                  <span className="text-slate-400">at</span> {testimonial.company}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
