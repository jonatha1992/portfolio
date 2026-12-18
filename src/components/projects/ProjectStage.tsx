import { displayTitle } from '../../data/projectPresentation'
import type { Project } from '../../data/types'
import type { UiCopy } from '../../i18n'
import { coverSrcSet, stageNote } from './projectLabels'

type ProjectStageProps = {
  projects: Project[]
  active: number
  copy: UiCopy['sections']['projects']
  portrait?: { src: string; name: string; note: string }
}

const ProjectStage = ({ projects, active, copy, portrait }: ProjectStageProps) => {
  const current = projects[active]
  const showPortrait = active < 0 && portrait
  return (
    <aside className="stage" aria-hidden="true">
      {portrait && (
        <figure className={`stage-portrait${showPortrait ? ' is-active' : ''}`}>
          <img src={portrait.src} alt="" width={200} height={200} decoding="async" />
          <figcaption>
            <strong>{portrait.name}</strong>
            <span>{portrait.note}</span>
          </figcaption>
        </figure>
      )}
      <div className={`stage-frame${showPortrait ? ' is-hidden' : ''}`}>
        {projects.map((project, index) =>
          project.media ? (
            <img
              key={project.title}
              className={index === active ? 'is-active' : undefined}
              src={project.media.src}
              srcSet={coverSrcSet(project.media.src)}
              sizes="(min-width: 961px) 42vw, 0px"
              alt={project.media.alt}
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
            />
          ) : null,
        )}
      </div>
      {current && (
        <div className="stage-caption">
          <strong>{displayTitle(current.title)}</strong>
          <span>{stageNote(current, copy)}</span>
        </div>
      )}
    </aside>
  )
}

export default ProjectStage
