import { ArrowUp, Github, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-5 py-10 sm:flex-row sm:justify-between sm:px-8">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name} · {profile.role}
        </p>

        <div className="flex items-center gap-3">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full border border-white/10 p-2 text-slate-400 transition-colors hover:border-brand-400/60 hover:text-white"
          >
            <Github className="size-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="寄送郵件"
            className="rounded-full border border-white/10 p-2 text-slate-400 transition-colors hover:border-brand-400/60 hover:text-white"
          >
            <Mail className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#home"
            aria-label="回到頂端"
            className="rounded-full border border-white/10 p-2 text-slate-400 transition-colors hover:border-brand-400/60 hover:text-white"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
