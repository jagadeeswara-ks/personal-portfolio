import { Link } from 'react-router-dom'
import { personalInfo } from '../data/content'

export function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 px-6 text-center text-white pt-20">

      {/* Network Background Effect (simplified) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,100 Q50,50 100,100" stroke="white" strokeWidth="0.5" fill="none" />
          <path d="M0,80 Q50,30 100,80" stroke="white" strokeWidth="0.5" fill="none" />
          <path d="M0,60 Q50,10 100,60" stroke="white" strokeWidth="0.5" fill="none" />
          {/* Add random nodes */}
          <circle cx="20" cy="80" r="0.5" fill="white" />
          <circle cx="80" cy="80" r="0.5" fill="white" />
          <circle cx="50" cy="50" r="0.5" fill="white" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl animate-fade-in-up">
        <div className="mb-6 flex items-center justify-center gap-3">
             <div className="h-10 w-10 rounded-full bg-indigo-500/20 flex items-center justify-center backdrop-blur-sm">
                <span className="font-bold text-indigo-300">AI</span>
             </div>
             <span className="font-semibold text-indigo-200 uppercase tracking-widest text-sm">{personalInfo.name}</span>
        </div>

        <h1 className="mb-6 font-display text-5xl font-bold leading-tight tracking-tight sm:text-7xl">
          Building the future <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">
             with Artificial Intelligence
          </span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 sm:text-xl leading-relaxed">
          {personalInfo.subtagline}
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/projects"
            className="rounded-full bg-white/10 px-8 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:scale-105 border border-white/20"
          >
            Explore Projects
          </Link>
          <Link
            to="/blog"
            className="rounded-full bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:bg-indigo-500 hover:scale-105"
          >
            Read the Blog
          </Link>
        </div>
      </div>

      {/* Bottom Social Links */}
      <div className="absolute bottom-10 flex gap-6">
        <a href={personalInfo.social.github} className="flex flex-col items-center gap-2 group">
            <div className="p-3 rounded-full border border-white/10 bg-white/5 group-hover:bg-white/10 transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </div>
            <span className="text-xs uppercase tracking-wider text-slate-400">Github</span>
        </a>
        <a href={personalInfo.social.linkedin} className="flex flex-col items-center gap-2 group">
             <div className="p-3 rounded-full border border-white/10 bg-white/5 group-hover:bg-white/10 transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </div>
             <span className="text-xs uppercase tracking-wider text-slate-400">Linkedin</span>
        </a>
      </div>
    </section>
  )
}
