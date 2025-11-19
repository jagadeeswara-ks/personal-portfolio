import { Link } from 'react-router-dom'
import { hero, navItems } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-10 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <span className="font-display text-lg text-slate-900 dark:text-white">
            Kai Jordan Rivera
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-slate-500">
            Shipping useful & responsible AI
          </span>
        </div>
        <nav className="flex flex-wrap items-center gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="rounded-full px-3 py-2 transition hover:bg-primary/10 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
          <span>Let&apos;s collaborate</span>
          <div className="flex gap-4 text-sm font-semibold normal-case tracking-normal">
            {hero.social.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-slate-600 transition hover:text-primary dark:text-slate-300"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-6xl border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800">
        © {new Date().getFullYear()} Kai Jordan Rivera. Crafted with React,
        Vite, and Tailwind CSS.
      </div>
    </footer>
  )
}
