import { hero } from '../data/content'

const proofPoints = ['Revenue accountability', 'Governance built-in', 'Velocity at scale']

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-200/50 bg-gradient-to-b from-slate-50 via-white to-slate-100 px-4 pb-28 pt-28 dark:border-slate-800/60 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(109,40,217,0.25),transparent)] blur-3xl" />
        <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.2fr_minmax(320px,0.9fr)] lg:items-center">
        <div className="space-y-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
            {hero.role}
          </div>
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="font-display text-4xl leading-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                {hero.name}
              </h1>
              <p className="max-w-3xl text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
                {hero.tagline}
              </p>
            </div>
            <p className="max-w-2xl text-base text-slate-500 dark:text-slate-300 sm:text-lg">
              {hero.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.4em] text-slate-400">
              {proofPoints.map((point) => (
                <span
                  key={point}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-4 py-2 text-[0.65rem] font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {point}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryAction.href}
              className="inline-flex items-center gap-3 rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-primary dark:bg-primary"
            >
              {hero.primaryAction.label}
              <span aria-hidden>↗</span>
            </a>
            <a
              href={hero.secondaryAction.href}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300/70 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200"
            >
              {hero.secondaryAction.label}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500 dark:text-slate-400">
            {hero.social.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="inline-flex items-center gap-2 rounded-full border border-transparent px-3 py-2 font-medium transition hover:border-primary/40 hover:text-primary"
              >
                <span className="text-base">•</span>
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col gap-5 rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-2xl backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-slate-500">
            <span>Delivery metrics</span>
            <span className="text-primary">Quarterly cut</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50 p-4 text-slate-900 shadow-sm dark:border-slate-700/60 dark:from-slate-900 dark:to-slate-950 dark:text-slate-100"
              >
                <div className="font-display text-3xl">{stat.value}</div>
                <div className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  {stat.label}
                </div>
                {stat.detail && (
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{stat.detail}</p>
                )}
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-dashed border-primary/50 bg-primary/5 p-5 text-sm text-slate-600 dark:border-primary/40 dark:bg-primary/10 dark:text-slate-200">
            I partner with product leaders to ship user-loved AI features, and with platform teams to keep them observable, scalable, and safe.
          </div>
        </div>
      </div>
    </section>
  )
}
