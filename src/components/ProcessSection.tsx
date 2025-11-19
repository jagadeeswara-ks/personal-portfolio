import { SectionHeading } from './SectionHeading'

const process = [
  {
    title: 'Discovery & alignment',
    description:
      'We define the problem, success metrics, and operating constraints in a focused workshop with stakeholders.',
    outputs: ['Opportunity map', 'Success KPIs', 'Delivery brief'],
  },
  {
    title: 'Proof & pilot',
    description:
      'Design sprint to validate value. Includes rapid prototyping, evaluation harnesses, and risk mitigations.',
    outputs: [
      'Pilot architecture',
      'Experiment logbook',
      'Stakeholder playback',
    ],
  },
  {
    title: 'Production launch',
    description:
      'Harden infra, observability, and release plans. Train teams, document workflows, and deploy responsibly.',
    outputs: ['Go-live checklist', 'Observability dashboards', 'Runbooks'],
  },
  {
    title: 'Scale & evolve',
    description:
      'Continuous improvement cycle with A/B testing, data contracts, and roadmap co-creation.',
    outputs: ['Iteration backlog', 'Guardrail audits', 'Adoption metrics'],
  },
]

export function ProcessSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-white px-4 py-20 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="Ways of working"
          title="How I move work from messy doc to shipped automation"
          description="This is the exact loop I’m running with my team today. Nothing theoretical."
        />

        <div className="grid gap-6 lg:grid-cols-4">
          {process.map((step, index) => (
            <article
              key={step.title}
              className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/60 p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Phase {index + 1}
                </span>
                <span className="font-display text-xl text-primary">
                  0{index + 1}
                </span>
              </div>
              <h3 className="font-display text-xl text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {step.description}
              </p>
              <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 text-xs uppercase tracking-[0.3em] text-slate-500 dark:border-slate-700/70 dark:bg-slate-950/60">
                Outputs
              </div>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {step.outputs.map((output) => (
                  <li key={output} className="flex gap-3">
                    <span className="mt-1 text-primary">▹</span>
                    <span>{output}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
