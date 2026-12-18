import { useEffect, useRef, useState } from 'react'
import CompactProjectList from '../components/projects/CompactProjectList'
import ProjectLinks from '../components/projects/ProjectLinks'
import ProjectStack from '../components/projects/ProjectStack'
import { coverSrcSet, projectMeta } from '../components/projects/projectLabels'
import { displayTitle, firstSentence } from '../data/projectPresentation'
import type { Locale, Project } from '../data/types'
import type { UiCopy } from '../i18n'

type ProjectsSectionProps = {
  featured: Project[]
  rest: Project[]
  copy: UiCopy['sections']['projects']
  locale: Locale
  active: number
  onActive: (index: number) => void
}

const LIST_ID = 'todos'

const ProjectsSection = ({ featured, rest, copy, locale, active, onActive }: ProjectsSectionProps) => {
  const [showAll, setShowAll] = useState(false)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const band = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onActive(items.current.indexOf(entry.target as HTMLLIElement))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.current.forEach((item) => item && band.observe(item))
    return () => band.disconnect()
  }, [featured, onActive])

  const total = featured.length + rest.length

  return (
    <section id="proyectos" aria-labelledby="t-proyectos">
      <h2 id="t-proyectos" className="reveal">{copy.title}</h2>
      <p className="intro reveal">{copy.description}</p>
      <ol className="work-list">
        {featured.map((project, index) => (
          <li
            key={project.title}
            ref={(node) => { items.current[index] = node }}
            className={`work-item reveal${index === active ? ' is-active' : ''}`}
            onPointerEnter={() => onActive(index)}
            onFocus={() => onActive(index)}
          >
            {project.media && (
              <img
                className="shot"
                src={project.media.src}
                srcSet={coverSrcSet(project.media.src)}
                sizes="(max-width: 960px) 100vw, 0px"
                alt={project.media.alt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            )}
            <div className="row">
              <h3>{displayTitle(project.title)}</h3>
              <span className="meta">{projectMeta(project, copy)}</span>
            </div>
            <p>{firstSentence(project.summary)}</p>
            <ProjectStack stack={project.stack} max={5} />
            <ProjectLinks project={project} copy={copy} />
          </li>
        ))}
      </ol>
      {rest.length > 0 && (
        <>
          <button
            type="button"
            className="all-link"
            aria-expanded={showAll}
            aria-controls={LIST_ID}
            onClick={() => setShowAll((open) => !open)}
          >
            {showAll ? copy.hideAllLabel : copy.showAllLabel.replace('{count}', String(total))}
          </button>
          {showAll && <CompactProjectList id={LIST_ID} projects={rest} locale={locale} copy={copy} />}
        </>
      )}
    </section>
  )
}

export default ProjectsSection
