import type { ProfileContent } from '../data/types'
import type { UiCopy } from '../i18n'

type SkillsSectionProps = {
  skills: ProfileContent['skills']
  copy: UiCopy['sections']['skills']
}

const SkillsSection = ({ skills, copy }: SkillsSectionProps) => (
  <section id="stack" aria-labelledby="t-stack">
    <h2 id="t-stack" className="reveal">{copy.title}</h2>
    <dl className="stack-table reveal">
      {skills.map((category) => (
        <div key={category.label}>
          <dt>{category.label}</dt>
          <dd>{category.items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  </section>
)

export default SkillsSection
