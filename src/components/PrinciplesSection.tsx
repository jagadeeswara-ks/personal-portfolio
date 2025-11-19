import { operatingPrinciples } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function PrinciplesSection() {
  return (
    <section
      id="principles"
      className="border-b border-slate-200 bg-white px-4 py-20 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="Operating system"
          title="Principles that keep seven-figure bets on track"
          description="Every engagement runs on a playbook that keeps exec sponsors, operators, and safety teams confident from day zero."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {operatingPrinciples.map((principle) => (
            <article
              key={principle.title}
              className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60"
            >
              <h3 className="font-display text-2xl text-slate-900 dark:text-white">
                {principle.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {principle.description}
              </p>
              <div className="mt-auto rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-4 text-sm text-slate-600 dark:text-slate-200">
                <span className="font-semibold text-primary">Proof:</span> {principle.proof}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
