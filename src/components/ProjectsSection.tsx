import { caseStudies, flagshipProjects } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-slate-200 bg-white px-4 py-20 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured work"
            title="Automation work I’m actively shipping"
            description="These are internal builds from my current role. I’m sharing the architecture and lessons learned—not inflated vanity metrics."
          />
          <a
            href="/contact"
            className="inline-flex items-center self-start rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200"
          >
            Request credentialed portfolio
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {flagshipProjects.map((project) => (
            <article
              key={project.title}
              className="flex h-full flex-col gap-5 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-white to-slate-100 p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-xl dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950"
            >
              <div className="space-y-3">
                <h3 className="font-display text-2xl text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-sm text-slate-700 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200">
                <span className="font-semibold text-primary">Outcome:</span>{' '}
                {project.result}
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.href}
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
              >
                Explore build notes <span aria-hidden>↗</span>
              </a>
            </article>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-900/60">
          <SectionHeading
            eyebrow="Case studies"
            title="Deeper notes"
            description="If you need the full rundown (schema, prompts, eval scripts), reach out and I’ll walk you through the repo privately."
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((study) => (
              <article
                key={study.title}
                className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-lg dark:border-slate-700/80 dark:bg-slate-950/70"
              >
                <div>
                  <h3 className="font-display text-2xl text-slate-900 dark:text-white">
                    {study.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {study.context}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    Challenge
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    Approach
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {study.approach.map((step) => (
                      <li key={step} className="flex gap-3">
                        <span className="mt-1 text-primary">▹</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-dashed border-primary/50 bg-primary/10 p-4 text-sm text-primary/90">
                  {study.impact}
                </div>
                <a
                  href={study.href}
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
                >
                  Read snapshot <span aria-hidden>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
