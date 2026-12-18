import { getTechIcons } from '../data/techIcons'

type TechIconsProps = { name: string; size?: number }

export default function TechIcons({ name, size = 18 }: TechIconsProps) {
  return getTechIcons(name)?.map((Icon, index) => <Icon key={index} size={size} aria-hidden="true" focusable="false" />)
}