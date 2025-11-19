import { SectionHeading } from '../components/SectionHeading'
import { ContactSection } from '../components/ContactSection'

export function ContactPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white px-4 py-16 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 text-center">
          <SectionHeading
            eyebrow="Reach out"
            title="If the work is real, I’m listening"
            description="I stay brutally honest about capacity. Share the problem, and I’ll let you know if I can help."
            align="center"
          />
        </div>
      </section>
      <ContactSection />
    </>
  )
}
