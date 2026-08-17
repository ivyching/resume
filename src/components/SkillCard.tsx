import type { SkillGroup } from '../data/profile'

type SkillCardProps = {
  group: SkillGroup
}

export function SkillCard({ group }: SkillCardProps) {
  const Icon = group.icon

  return (
    <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-brand-400/40 hover:bg-white/[0.06]">
      <div className="flex items-start gap-4">
        <span className="rounded-xl border border-brand-400/25 bg-brand-400/10 p-2.5 text-brand-400">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-semibold text-white">{group.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            {group.subtitle}
          </p>
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {group.items.map((item) => (
          <li key={item.name} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-400/70"
            />
            <div>
              <p className="text-sm font-medium text-slate-100">{item.name}</p>
              <p className="text-sm leading-relaxed text-slate-500">{item.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </article>
  )
}
