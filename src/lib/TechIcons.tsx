import type { IconType } from 'react-icons'
import {
  SiApacheairflow, SiConfluence, SiDbt, SiDjango, SiDocker, SiDotnet, SiFastapi, SiFigma, SiFirebase,
  SiFlask, SiGit, SiGithubactions, SiJavascript, SiJira, SiJupyter, SiMetabase, SiNextdotjs, SiNotion,
  SiNumpy, SiOpenai, SiOpencv, SiPandas, SiPython, SiR, SiReact, SiScikitlearn, SiTensorflow, SiTypescript,
} from 'react-icons/si'
import {
  TbArrowsShuffle, TbBrandAzure, TbBrandCSharp, TbChartBar, TbChartDots, TbDatabase, TbMessageChatbot,
  TbPrompt, TbRobot, TbSql, TbTransform,
} from 'react-icons/tb'

const TECH_ICONS: Record<string, IconType[]> = {
  Python: [SiPython],
  'C#': [TbBrandCSharp],
  'JavaScript / TypeScript': [SiJavascript, SiTypescript],
  SQL: [TbSql],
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
  'Azure DevOps': [TbBrandAzure],
  'Power BI': [TbChartBar],
  Metabase: [SiMetabase],
  Airflow: [SiApacheairflow],
  dbt: [SiDbt],
  'ETL/ELT': [TbTransform],
  'Modelado Dimensional': [TbDatabase],
  'Dimensional Modeling': [TbDatabase],
  'Jupyter Notebook': [SiJupyter],
  OpenCV: [SiOpencv],
  'Scikit-learn': [SiScikitlearn],
  MLOps: [TbArrowsShuffle],
  'Modelos Predictivos': [TbChartDots],
  'Predictive Models': [TbChartDots],
  'Automatización de Procesos': [TbRobot],
  'Process Automation': [TbRobot],
  'Prompt Engineering': [TbPrompt],
  'OpenAI API': [SiOpenai],
  'Asistentes IA': [TbMessageChatbot],
  'AI Assistants': [TbMessageChatbot],
  Git: [SiGit],
  Jira: [SiJira],
  Confluence: [SiConfluence],
  Notion: [SiNotion],
  Figma: [SiFigma],
}

type TechIconsProps = { name: string }

export default function TechIcons({ name }: TechIconsProps) {
  return (TECH_ICONS[name] ?? []).map((Icon, index) => <Icon key={index} aria-hidden="true" focusable="false" />)
}
