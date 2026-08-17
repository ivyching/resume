import { Section } from './Section'
import { ProjectCard } from './ProjectCard'
import { projects } from '../data/profile'

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience & Projects"
      title="核心經歷與專案成就"
      description="從企業內部系統到跨國客戶專案，再到連續兩年的技術寫作挑戰——每一段都留下可被驗證的產出。"
      className="border-y border-white/5 bg-white/[0.015]"
    >
      <div className="relative space-y-6 sm:pl-10">
        {/* 時間軸線條，僅在較寬螢幕顯示 */}
        <span
          aria-hidden="true"
          className="absolute left-3 top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-brand-400/60 via-white/10 to-transparent sm:block"
        />

        {projects.map((project) => (
          <div key={project.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[1.9rem] top-8 hidden size-3 rounded-full border-2 border-slate-950 bg-brand-400 sm:block"
            />
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </Section>
  )
}
