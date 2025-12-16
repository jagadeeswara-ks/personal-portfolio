import { blogPosts } from '../data/content'
import { Link } from 'react-router-dom'

export function BlogPage() {
  return (
    <div className="min-h-screen w-full bg-white px-6 py-24 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-2xl">
        <header className="mb-20">
           <div className="mb-4 flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                 A
              </div>
              <span className="font-bold text-sm">Alex Rivera</span>
           </div>
           <h1 className="font-serif text-5xl font-medium text-slate-900 dark:text-white">Neural Notes</h1>
           <p className="mt-6 text-xl text-slate-500 font-serif italic">
             Explorations in artificial intelligence, code, and the future of work. Thoughts on the interface between human intent and machine execution.
           </p>
        </header>

        <div className="space-y-16">
           {blogPosts.map((post) => (
             <article key={post.title} className="group cursor-pointer">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                   {post.date} • 5 min read
                </div>
                <Link to={post.href}>
                    <h2 className="mb-3 font-serif text-2xl font-bold text-slate-900 transition-colors group-hover:text-brand-blue dark:text-white">
                       {post.title}
                    </h2>
                </Link>
                <p className="mb-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                   {post.description}
                </p>
                <div className="flex gap-2">
                   {post.tags.map(tag => (
                      <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                         {tag}
                      </span>
                   ))}
                </div>
             </article>
           ))}
        </div>

        <div className="mt-20 flex justify-between border-t border-slate-100 pt-8 dark:border-slate-800">
             <button className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-slate-900 disabled:opacity-50">
                 ← Previous
             </button>
             <button className="flex items-center gap-2 rounded-lg bg-green-100 px-4 py-2 text-sm font-bold text-green-800 hover:bg-green-200">
                 Next →
             </button>
        </div>

        <div className="mt-20 text-xs font-bold text-slate-400 flex justify-between items-center">
            <span>Alex Rivera 2024</span>
            <div className="flex gap-4">
               <a href="#" className="hover:text-slate-900">Twitter</a>
               <a href="#" className="hover:text-slate-900">Github</a>
               <a href="#" className="hover:text-slate-900">Linkedin</a>
            </div>
        </div>
      </div>
    </div>
  )
}
