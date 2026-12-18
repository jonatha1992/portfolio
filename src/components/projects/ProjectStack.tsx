import { lazy, Suspense } from 'react'

const TechIcons = lazy(() => import('../../lib/TechIcons'))

type ProjectStackProps = { stack: readonly string[]; max: number }

export default function ProjectStack({ stack, max }: ProjectStackProps) {
  const items = [...new Set(stack.map((name) => name.trim()).filter(Boolean))].slice(0, max)
  if (!items.length) return null

  return (
    <ul className="tech-list project-stack" role="list">
      {items.map((name) => (
        <li key={name}>
          <Suspense fallback={null}><TechIcons name={name} size={16} /></Suspense>
          <span>{name}</span>
        </li>
      ))}
    </ul>
  )
}