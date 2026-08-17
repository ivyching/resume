import { Mail } from 'lucide-react'
import { Section } from './Section'
import { aboutPoints, profile } from '../data/profile'

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="關於我"
      description="我相信好的工程師不只是把需求做出來，而是能站在商務與技術的中間，找出對雙方都成立的解法。"
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {aboutPoints.map((point) => {
          const Icon = point.icon

          return (
            <article
              key={point.id}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-brand-400/40"
            >
              <span className="inline-flex rounded-xl border border-brand-400/25 bg-brand-400/10 p-2.5 text-brand-400">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {point.description}
              </p>
            </article>
          )
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-brand-400/20 bg-gradient-to-br from-brand-500/10 to-transparent p-8 text-center">
        <h3 className="text-xl font-semibold text-white sm:text-2xl">
          有適合的機會嗎？歡迎聊聊
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
          不論是前端職缺、全端專案，或只是想交流開發流程與 AI 工具的使用經驗，都歡迎來信。
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-400"
        >
          <Mail className="size-4" aria-hidden="true" />
          {profile.email}
        </a>
      </div>
    </Section>
  )
}
