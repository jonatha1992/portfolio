import type { IconType } from 'react-icons'
import {
  SiApacheairflow, SiConfluence, SiDbt, SiDjango, SiDocker, SiDotnet, SiFastapi, SiFigma, SiFirebase,
  SiFlask, SiGit, SiGithubactions, SiJavascript, SiJira, SiJupyter, SiMetabase, SiNextdotjs, SiNotion,
  SiNumpy, SiOpenai, SiOpencv, SiPandas, SiPython, SiR, SiReact, SiScikitlearn, SiTensorflow, SiTypescript,
} from 'react-icons/si'

const TECH_ICONS: Partial<Record<string, IconType[]>> = {
  Python: [SiPython],
  'JavaScript / TypeScript': [SiJavascript, SiTypescript],
  R: [SiR],
  React: [SiReact],
  'Next.js': [SiNextdotjs],
  FastAPI: [SiFastapi],
  Flask: [SiFlask],
  Django: [SiDjango],
  '.NET': [SiDotnet],
  Pandas: [SiPandas],
  NumPy: [SiNumpy],
  TensorFlow: [SiTensorflow],
  Firebase: [SiFirebase],
  Docker: [SiDocker],
  'GitHub Actions': [SiGithubactions],
  Metabase: [SiMetabase],
  Airflow: [SiApacheairflow],
  dbt: [SiDbt],
  'Jupyter Notebook': [SiJupyter],
  OpenCV: [SiOpencv],
  'Scikit-learn': [SiScikitlearn],
  'OpenAI API': [SiOpenai],
  Git: [SiGit],
  Jira: [SiJira],
  Confluence: [SiConfluence],
  Notion: [SiNotion],
  Figma: [SiFigma],
}

type TechIconsProps = { name: string }

export default function TechIcons({ name }: TechIconsProps) {
  return (TECH_ICONS[name] ?? []).map((Icon, index) => <Icon key={index} size={18} aria-hidden="true" focusable="false" />)
}
