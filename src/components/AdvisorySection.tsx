import { advisoryPartners } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function AdvisorySection() {
  return (
    <section
      id="advisory"
      className="border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-white px-4 py-20 dark:border-slate-800 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="Advisory"
          title="Where I spend my time"
          description="These aren’t glossy logos—they’re the pods and experiments I’m personally accountable for right now."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {advisoryPartners.map((partner) => (
            <article
              key={partner.company}
              className="flex h-full flex-col gap-5 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/80"
            >
              <div>
                <h3 className="font-display text-2xl text-slate-900 dark:text-white">
                  {partner.company}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {partner.description}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Focus areas
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {partner.focus.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-1 text-primary">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-4 text-sm text-slate-700 dark:text-slate-200">
                {partner.result}
              </div>
              <a
                href={partner.href}
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
              >
                Engagement snapshot <span aria-hidden>↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
