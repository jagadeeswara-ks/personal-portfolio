import { SectionHeading } from '../components/SectionHeading'
import { InsightsSection } from '../components/InsightsSection'

export function BlogPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white px-4 py-16 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 text-center">
          <SectionHeading
            eyebrow="Blog"
            title="Build logs, grounded search notes, and honest retros"
            description="These posts are written after real deployments—not brainstorming sessions."
            align="center"
          />
        </div>
      </section>
      <InsightsSection />
    </>
  )
}
