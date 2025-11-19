import { focusAreas } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-slate-200 bg-white px-4 py-20 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="How I help"
          title="Automation sprints rooted in reality"
          description="Everything listed here is something I’m actively doing for the spec automation effort—no hypothetical offerings."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {focusAreas.map((service) => (
            <article
              key={service.name}
              className="group flex h-full flex-col gap-6 rounded-3xl border border-slate-200 bg-slate-50/70 p-7 transition hover:-translate-y-1 hover:border-primary hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{service.icon}</span>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  Retainer & project
                </span>
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-2xl text-slate-900 dark:text-white">
                  {service.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {service.description}
                </p>
              </div>
              <div className="mt-auto space-y-2 rounded-2xl border border-slate-200/60 bg-white/70 p-4 dark:border-slate-700/60 dark:bg-slate-950/60">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Typical deliverables
                </span>
                <ul className="space-y-2 text-sm text-slate-600 marker:text-primary dark:text-slate-300">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 text-primary">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
