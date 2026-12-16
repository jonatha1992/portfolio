import type { Project } from '../../data/types'
import type { UiCopy } from '../../i18n'

type ProjectLinksProps = { project: Project; copy: UiCopy['sections']['projects'] }

const ProjectLinks = ({ project, copy }: ProjectLinksProps) => {
  if (!project.liveUrl && !project.codeUrl) return null
  return (
    <div className="links">
      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">{copy.liveCta}</a>}
      {project.codeUrl && <a href={project.codeUrl} target="_blank" rel="noreferrer">{copy.codeCta}</a>}
    </div>
  )
}

export default ProjectLinks
