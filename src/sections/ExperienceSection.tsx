import type { ProfileContent } from '../data/types'
import type { UiCopy } from '../i18n'

type ExperienceSectionProps = {
  experience: ProfileContent['experience']
  education: ProfileContent['education']
  certifications: ProfileContent['certifications']
  copy: UiCopy['sections']['experience']
}

const ExperienceSection = ({ experience, education, certifications, copy }: ExperienceSectionProps) => (
  <section id="experiencia" aria-labelledby="t-experiencia">
    <h2 id="t-experiencia" className="reveal">{copy.title}</h2>
    {experience.map((job) => (
      <div className="job reveal" key={`${job.company}-${job.period}`}>
        <div className="when">{job.period}</div>
        <div>
          <h3>{job.role}</h3>
          <p className="org">{job.company}</p>
          <ul>
            {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    ))}
    {education.map((item) => (
      <div className="job reveal" key={item.program}>
        <div className="when">{item.period}</div>
        <div>
          <h3>{item.program}</h3>
          <p className="org">{item.institution}</p>
        </div>
      </div>
    ))}
    {certifications.map((item) => (
      <div className="job reveal" key={item.name}>
        <div className="when">{item.year}</div>
        <div>
          <h3>{item.name}</h3>
          <p className="org">{item.issuer}</p>
        </div>
      </div>
    ))}
  </section>
)

export default ExperienceSection
