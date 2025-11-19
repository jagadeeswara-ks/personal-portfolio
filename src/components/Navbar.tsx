import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navItems } from '../data/content'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled
          ? 'backdrop-blur bg-white/70 shadow-lg dark:bg-slate-950/80'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex w-full items-center justify-between gap-4 rounded-full border border-white/50 bg-white/80 px-4 py-2 shadow-lg backdrop-blur dark:border-slate-800/70 dark:bg-slate-900/70">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-full bg-slate-900/90 px-4 py-2 font-display text-sm uppercase tracking-[0.4em] text-white shadow-md dark:bg-white/10"
          >
            <span>KJR</span>
            <span className="hidden font-sans text-[0.65rem] tracking-[0.3em] text-slate-300 sm:block">
              AI PLATFORM
            </span>
          </Link>

          <div className="hidden items-center gap-4 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `text-sm font-semibold transition hover:text-slate-900 hover:underline ${
                    isActive
                      ? 'text-slate-900 underline dark:text-white'
                      : 'text-slate-600 dark:text-slate-200'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" aria-hidden />
            <ThemeToggle />
            <Link
              to="/contact"
              className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-primary dark:bg-primary"
            >
              Let&apos;s build
            </Link>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation"
            >
              <svg
                className="h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 7.5h16.5M3.75 12h16.5M12 16.5h8.25"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`md:hidden ${open ? 'block' : 'hidden'}`}
      >
        <div className="border-t border-slate-200 bg-white/95 px-4 pb-6 pt-4 shadow-xl backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
          <ul className="flex flex-col gap-2 text-base font-semibold text-slate-700 dark:text-slate-200">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3 font-semibold transition hover:bg-primary/10 hover:text-primary ${
                      isActive ? 'text-primary' : ''
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-2xl bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white shadow-glow dark:bg-primary"
          >
            Start a project
          </Link>
        </div>
      </div>
    </header>
  )
}
