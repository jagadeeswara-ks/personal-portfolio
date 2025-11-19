import { skillMatrix, tools } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200 bg-white px-4 py-20 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="Toolkit"
          title="Tools I touch every week"
          description="If it isn’t in this list, I’m not using it right now."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {skillMatrix.map((category) => (
            <article
              key={category.name}
              className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/60 p-6 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl text-slate-900 dark:text-white">
                  {category.name}
                </h3>
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Focus
                </span>
              </div>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-3 rounded-2xl border border-transparent px-3 py-2 transition hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                  >
                    <span className="mt-1 text-primary">◆</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="rounded-3xl border border-dashed border-primary/50 bg-primary/5 p-6 dark:border-primary/40 dark:bg-primary/10">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Favorite platforms & tools
          </span>
          <div className="mt-4 flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="inline-flex items-center rounded-full border border-primary/30 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary/90 dark:bg-slate-900/80"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
