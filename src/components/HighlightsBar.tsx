import { marqueePartners } from '../data/content'

export function HighlightsBar() {
  return (
    <section className="border-b border-slate-200 bg-slate-50/80 px-4 py-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-4">
        <span className="font-semibold uppercase tracking-[0.4em] text-slate-400">
          Current focus threads
        </span>
        {marqueePartners.map((partner) => (
          <a
            key={partner.name}
            href={partner.href}
            className="inline-flex flex-col items-center rounded-full border border-slate-200/70 bg-white/80 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-slate-500 transition hover:border-primary hover:text-primary dark:border-slate-700/70 dark:bg-slate-900/80"
          >
            <span>{partner.name}</span>
            <span className="text-[0.6rem] normal-case tracking-normal text-slate-400">
              {partner.caption}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
