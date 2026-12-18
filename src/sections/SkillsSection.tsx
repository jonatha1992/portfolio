import type { ProfileContent } from '../data/types'
import type { UiCopy } from '../i18n'
import { lazy, Suspense } from 'react'

const TechIcons = lazy(() => import('../lib/TechIcons'))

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
          <dd>
            <ul className="tech-list">
              {category.items.map((item) => (
                <li key={item}>
                  <Suspense fallback={null}><TechIcons name={item} /></Suspense>
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </section>
)

export default SkillsSection
