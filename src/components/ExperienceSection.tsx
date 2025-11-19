import { experience } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200 bg-white px-4 py-20 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="Experience"
          title="Current role, no embellishment"
          description="I’m focused on one team right now. Here’s what that actually looks like week to week."
        />

        <div className="relative border-l border-slate-200 pl-8 dark:border-slate-800">
          {experience.map((item, index) => (
            <article
              key={`${item.company}-${item.role}`}
              className="relative mb-12 max-w-3xl rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80"
            >
              <span className="absolute -left-[46px] mt-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-white font-display text-sm text-primary shadow-md dark:bg-slate-950">
                {index + 1}
              </span>
              <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-primary">
                <span>{item.period}</span>
                <span className="text-slate-400">•</span>
                <span>
                  {item.role} · {item.company}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                {item.summary}
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {item.achievements.map((achievement) => (
                  <li key={achievement} className="flex gap-3">
                    <span className="mt-1 text-primary">▹</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.tech.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-full border border-slate-200/80 bg-slate-50/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-700/80 dark:bg-slate-950/60 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
