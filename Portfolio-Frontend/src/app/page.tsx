import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { HeroWithProfile } from '@/components/public/hero-with-profile'
import { SkillsSection } from '@/components/public/skills-section'
import { ProjectsSection } from '@/components/public/projects-section'
import { StatsSection } from '@/components/public/stats-section'
import { ContactSection } from '@/components/public/contact-section'
import { AnimationWrapper } from '@/components/AnimationWrapper'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <AnimationWrapper elementType="section">
          <HeroWithProfile />
        </AnimationWrapper>
        <AnimationWrapper elementType="section">
          <SkillsSection />
        </AnimationWrapper>
        <AnimationWrapper elementType="section">
          <ProjectsSection />
        </AnimationWrapper>
        <AnimationWrapper elementType="section">
          <StatsSection />
        </AnimationWrapper>
        <AnimationWrapper elementType="section">
          <ContactSection />
        </AnimationWrapper>
      </main>
      <Footer />
    </>
  )
}
