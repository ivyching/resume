import { ArrowDown, Github, Mail, MapPin } from 'lucide-react'
import { heroHighlights, heroStats, profile } from '../data/profile'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden pt-24 pb-16"
    >
      {/* 背景光暈與格線 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-[-10%] h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[28rem] w-[28rem] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-medium text-brand-200">
            <span className="size-1.5 rounded-full bg-brand-400" />
            開放新的合作機會
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
            你好，我是 {profile.name}
            <span className="block text-brand-400">{profile.role}</span>
          </h1>

          <p className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
            {profile.tagline}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.summary}
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {heroHighlights.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-slate-300 transition-colors hover:border-brand-400/50 hover:text-white"
              >
                {skill}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-400"
            >
              <Mail className="size-4" aria-hidden="true" />
              聯絡我
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-brand-400/60 hover:bg-white/5"
            >
              <Github className="size-4" aria-hidden="true" />
              GitHub
            </a>

            <span className="inline-flex items-center gap-2 text-sm text-slate-500 sm:ml-2">
              <MapPin className="size-4" aria-hidden="true" />
              {profile.location}
            </span>
          </div>

          <dl className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="bg-slate-950/80 px-5 py-4">
                <dt className="text-xs uppercase tracking-widest text-slate-500">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-base font-semibold text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <a
          href="#skills"
          className="mt-16 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-brand-400"
        >
          <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
          往下看看我的技能
        </a>
      </div>
    </section>
  )
}
