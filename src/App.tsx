import { useEffect, useMemo, useState } from 'react'
import SiteLayout from './components/layout/SiteLayout'
import PortfolioAgentChat from './components/chat/PortfolioAgentChat'
import ProjectStage from './components/projects/ProjectStage'
import ContactSection from './sections/ContactSection'
import ExperienceSection from './sections/ExperienceSection'
import HeroSection from './sections/HeroSection'
import ProjectsSection from './sections/ProjectsSection'
import SkillsSection from './sections/SkillsSection'
import { splitFeatured } from './data/projectPresentation'
import { getPortfolioProjects } from './services/projects'
import { useLocale } from './context/LocaleContext'

function App() {
  const { content, ui, locale } = useLocale()
  const { personal, contact, socials, skills, experience, education, certifications } = content
  const [active, setActive] = useState(-1)
  const { featured, rest } = useMemo(() => splitFeatured(getPortfolioProjects(locale)), [locale])

  useEffect(() => {
    const hero = document.getElementById('inicio')
    if (!hero) return
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setActive(-1) }, { threshold: 0.4 })
    watch.observe(hero)
    return () => watch.disconnect()
  }, [])

  return (
    <>
      <SiteLayout
        navItems={ui.navigation}
        name={personal.name}
        copy={ui.layout}
        stage={
          <ProjectStage
            projects={featured}
            active={active}
            copy={ui.sections.projects}
            portrait={personal.photo ? { src: personal.photo, name: personal.headline, note: personal.location } : undefined}
          />
        }
      >
        <HeroSection personal={personal} socials={socials} copy={ui.hero} />
        <ProjectsSection
          featured={featured}
          rest={rest}
          copy={ui.sections.projects}
          locale={locale}
          active={active}
          onActive={setActive}
        />
        <ExperienceSection
          experience={experience}
          education={education}
          certifications={certifications}
          copy={ui.sections.experience}
        />
        <SkillsSection skills={skills} copy={ui.sections.skills} />
        <ContactSection contact={contact} socials={socials} copy={ui.sections.contact} />
      </SiteLayout>
      <PortfolioAgentChat locale={locale} content={content} copy={ui.chatAgent} />
    </>
  )
}

export default App
