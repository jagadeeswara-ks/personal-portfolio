import { personalInfo } from '../data/content'

export function Footer() {
  return (
    <footer className="w-full bg-inherit py-8 text-center text-sm text-slate-500">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-4">
        <div className="flex gap-6">
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            Github
          </a>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={personalInfo.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            Twitter
          </a>
        </div>
        <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
