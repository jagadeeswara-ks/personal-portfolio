import { AdvisorySection } from '../components/AdvisorySection'
import { ExperienceSection } from '../components/ExperienceSection'
import { Hero } from '../components/Hero'
import { HighlightsBar } from '../components/HighlightsBar'
import { PrinciplesSection } from '../components/PrinciplesSection'
import { ProcessSection } from '../components/ProcessSection'
import { ProjectsSection } from '../components/ProjectsSection'
import { ServicesSection } from '../components/ServicesSection'
import { SkillsSection } from '../components/SkillsSection'
import { TestimonialsSection } from '../components/TestimonialsSection'
import { SpeakingSection } from '../components/SpeakingSection'

export function HomePage() {
  return (
    <>
      <Hero />
      <HighlightsBar />
      <ProcessSection />
      <ServicesSection />
      <PrinciplesSection />
      <SkillsSection />
      <ProjectsSection />
      <AdvisorySection />
      <ExperienceSection />
      <TestimonialsSection />
      <SpeakingSection />
    </>
  )
}
