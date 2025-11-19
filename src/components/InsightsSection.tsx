import { blogRecommendations, insights } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function InsightsSection() {
  return (
    <section
      id="insights"
      className="border-b border-slate-200 bg-white px-4 py-20 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="Insights"
          title="Working notes from the build log"
          description="Short posts I write after shipping or breaking something. No ghostwritten thought-leadership—just the truth."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {insights.map((post) => (
            <article
              key={post.href}
              className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
                <span>{post.date}</span>
                <span>{post.topics.join(' · ')}</span>
              </div>
              <h3 className="font-display text-2xl text-slate-900 dark:text-white">
                {post.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {post.description}
              </p>
              <a
                href={post.href}
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
              >
                Read the piece <span aria-hidden>↗</span>
              </a>
            </article>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <SectionHeading
            eyebrow="Next up"
            title="Topics I owe the internet"
            description="Based on the work above, these are the essays I should probably write next. If one resonates, ping me."
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {blogRecommendations.map((rec) => (
              <article
                key={rec.title}
                className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50 p-6 text-sm shadow-sm dark:border-slate-700/80 dark:from-slate-900 dark:to-slate-950"
              >
                <div>
                  <h3 className="font-display text-xl text-slate-900 dark:text-white">
                    {rec.title}
                  </h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">{rec.why}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    Angle
                  </h4>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">{rec.angle}</p>
                </div>
                <div className="mt-auto rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-4 text-xs uppercase tracking-[0.3em] text-primary">
                  {rec.prompt}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
