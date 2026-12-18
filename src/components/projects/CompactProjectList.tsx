import { displayTitle, firstSentence } from '../../data/projectPresentation'
import type { Locale, Project } from '../../data/types'
import { groupProjects } from '../../data/projectGroups'
import type { UiCopy } from '../../i18n'
import ProjectLinks from './ProjectLinks'
import ProjectStack from './ProjectStack'

type CompactProjectListProps = {
  id: string
  projects: Project[]
  locale: Locale
  copy: UiCopy['sections']['projects']
}

const CompactProjectList = ({ id, projects, locale, copy }: CompactProjectListProps) => (
  <div id={id} className="compact">
    {groupProjects(projects, locale).map((group) => (
      <div key={group.id} className="compact-group">
        <h3>{group.title}</h3>
        <ul>
          {group.projects.map((project) => (
            <li key={project.title}>
              <h4>{displayTitle(project.title)}</h4>
              <div>
                <p>{firstSentence(project.summary)}</p>
                <ProjectStack stack={project.stack} max={4} />
                <ProjectLinks project={project} copy={copy} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
)

export default CompactProjectList
