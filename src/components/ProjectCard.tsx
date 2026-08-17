import { ArrowUpRight, Check } from 'lucide-react'
import type { Project } from '../data/profile'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const Icon = project.icon

  return (
    <article className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-brand-400/40 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="rounded-xl border border-brand-400/25 bg-brand-400/10 p-2.5 text-brand-400">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-white sm:text-xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-slate-400">{project.role}</p>
          </div>
        </div>

        <span className="shrink-0 self-start rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-slate-400">
          {project.period}
        </span>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base">
        {project.summary}
      </p>

      <ul className="mt-5 space-y-2.5">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-slate-300">
            <Check className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-400"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.link ? (
        <a
          href={project.link.url}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 transition-colors hover:text-brand-200"
        >
          {project.link.label}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      ) : null}
    </article>
  )
}
