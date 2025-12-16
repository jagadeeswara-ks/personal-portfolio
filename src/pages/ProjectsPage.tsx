import { useState } from 'react'
import { projects } from '../data/content'
import { Link } from 'react-router-dom'

export function ProjectsPage() {
  const [filter, setFilter] = useState('All Projects')
  const categories = ['All Projects', 'NLP', 'Computer Vision', 'Generative AI']

  // Simple filtering logic
  const filteredProjects = filter === 'All Projects'
    ? projects
    : projects.filter(p => p.tags.some(t => {
        if (filter === 'NLP') return t === 'NLP' || t === 'NLTK' || t === 'Transformers'
        if (filter === 'Computer Vision') return t === 'Computer Vision' || t === 'OpenCV' || t === 'YOLO'
        if (filter === 'Generative AI') return t === 'Generative AI' || t === 'LLM'
        return false
    }))

  return (
    <div className="min-h-screen w-full bg-[#fdfbf7] px-6 py-24 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
       <div className="mx-auto max-w-6xl">

         <div className="mb-12">
            <div className="mb-4 inline-block rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-800">
               Open for opportunities
            </div>
            <h1 className="font-display text-5xl font-bold leading-tight text-slate-900 dark:text-white sm:text-6xl">
              Building Intelligence.<br/>
              <span className="text-slate-500">Code meets Cognition.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
              A curated collection of my experiments and deployed models in Natural Language Processing, Computer Vision, and Generative AI.
            </p>
         </div>

         {/* Filter Tabs */}
         <div className="mb-12 flex flex-wrap gap-2">
            {categories.map(cat => (
                <button
                   key={cat}
                   onClick={() => setFilter(cat)}
                   className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                       filter === cat
                       ? 'bg-yellow-300 text-slate-900'
                       : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-400'
                   }`}
                >
                    {cat}
                </button>
            ))}
         </div>

         {/* Projects Grid */}
         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
                <div
                  key={project.title}
                  className={`group relative flex flex-col justify-between rounded-3xl p-8 transition-all hover:-translate-y-1 hover:shadow-xl ${
                      idx % 3 === 0 ? 'bg-white' : idx % 3 === 1 ? 'bg-[#fffbeb]' : 'bg-[#fefce8]'
                  } dark:bg-slate-900 border border-slate-100 dark:border-slate-800`}
                >
                    <div>
                        <div className="mb-6 flex items-center justify-between">
                             <div className="flex gap-2">
                                {project.tags.slice(0, 2).map(tag => (
                                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                        {tag}
                                    </span>
                                ))}
                             </div>
                             <div className="h-2 w-2 rounded-full bg-yellow-400" />
                        </div>

                        {/* Placeholder Icon/Image Area */}
                        <div className="mb-6 flex h-32 w-full items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-800">
                            <span className="text-4xl text-slate-200 dark:text-slate-700">
                                {idx === 0 ? '🤖' : idx === 1 ? '👁️' : idx === 2 ? '🎨' : '📊'}
                            </span>
                        </div>

                        <h3 className="mb-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                            {project.title}
                        </h3>
                        <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {project.description}
                        </p>
                    </div>

                    <Link
                       to={project.href}
                       className="inline-flex items-center text-sm font-bold text-slate-900 hover:underline dark:text-white"
                    >
                       View Case Study
                       <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                       </svg>
                    </Link>
                </div>
            ))}
         </div>

         <div className="mt-20 text-center">
             <div className="inline-block rounded-2xl bg-[#fffbeb] p-12 dark:bg-slate-900">
                 <span className="text-4xl">📩</span>
                 <h2 className="mt-4 font-display text-3xl font-bold text-slate-900 dark:text-white">Let's build something intelligent.</h2>
                 <p className="mt-2 text-slate-600 dark:text-slate-400">Whether you need a custom model, an audit of your current AI strategy, or just want to chat.</p>
                 <div className="mt-8 flex justify-center gap-4">
                     <Link to="/contact" className="rounded-full bg-yellow-300 px-8 py-3 text-sm font-bold text-slate-900 transition hover:bg-yellow-400">
                        Get In Touch
                     </Link>
                     <a href="#" className="rounded-full bg-slate-200 px-8 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-300 dark:bg-slate-800 dark:text-white">
                        View Resume
                     </a>
                 </div>
             </div>
         </div>
       </div>
    </div>
  )
}
