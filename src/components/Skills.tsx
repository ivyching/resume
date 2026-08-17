import { Section } from './Section'
import { SkillCard } from './SkillCard'
import { skillGroups } from '../data/profile'

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="專業技能"
      description="以現代前端為核心，往上補足工程化流程、往下延伸到 API 與資料層，並把 AI 工具整合進日常開發節奏。"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <SkillCard key={group.id} group={group} />
        ))}
      </div>
    </Section>
  )
}
