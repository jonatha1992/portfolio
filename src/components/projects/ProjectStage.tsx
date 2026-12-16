import { displayTitle } from '../../data/projectPresentation'
import type { Project } from '../../data/types'
import type { UiCopy } from '../../i18n'
import { coverSrcSet, stageNote } from './projectLabels'

type ProjectStageProps = {
  projects: Project[]
  active: number
  copy: UiCopy['sections']['projects']
}

const ProjectStage = ({ projects, active, copy }: ProjectStageProps) => {
  const current = projects[active]
  return (
    <aside className="stage" aria-hidden="true">
      <div className="stage-frame">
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
