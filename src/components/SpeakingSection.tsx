import { speakingEngagements } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function SpeakingSection() {
  return (
    <section
      id="speaking"
      className="border-b border-slate-200 bg-white px-4 py-20 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="Talks & media"
          title="Sharing operating playbooks with the AI community"
          description="Keynotes and panels focused on pairing responsible AI with ambitious product roadmaps."
        />
        {speakingEngagements.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-6 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
            I haven’t taken the stage yet. When I do, I’ll share the recordings here instead of inventing talks that never happened.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {speakingEngagements.map((engagement) => (
              <article
                key={engagement.event}
                className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/60 p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
                  <span>{engagement.year}</span>
                  <span>{engagement.location}</span>
                </div>
                <h3 className="font-display text-2xl text-slate-900 dark:text-white">
                  {engagement.event}
                </h3>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {engagement.talk}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Theme: {engagement.theme}
                </p>
                <a
                  href={engagement.link}
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
                >
                  Watch / recap <span aria-hidden>↗</span>
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
