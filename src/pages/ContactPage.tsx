import { useState } from 'react'
import type { FormEvent } from 'react'
import { personalInfo } from '../data/content'

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // Simulate submission
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="min-h-screen w-full bg-cream px-6 py-24 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-2xl text-center">
         <h1 className="mb-6 font-display text-4xl font-bold">Get In Touch</h1>
         <p className="mb-12 text-lg text-slate-600 dark:text-slate-400">
            Have a project in mind or just want to chat about AI? I'm always open to discussing new ideas and opportunities.
         </p>

         <div className="rounded-3xl bg-white p-8 shadow-xl dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-left">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                   <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">Name</label>
                   <input
                      type="text"
                      id="name"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      placeholder="Alex Rivera"
                   />
                </div>
                <div>
                   <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">Email</label>
                   <input
                      type="email"
                      id="email"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      placeholder="alex@example.com"
                   />
                </div>
                <div>
                   <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">Message</label>
                   <textarea
                      id="message"
                      rows={5}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      placeholder="How can I help you?"
                   />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-indigo-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-indigo-700"
                >
                  Send Message
                </button>

                {submitted && (
                   <div className="rounded-xl bg-green-50 p-4 text-center text-sm font-bold text-green-600 dark:bg-green-900/20 dark:text-green-400">
                      Message sent! I'll get back to you soon.
                   </div>
                )}
            </form>
         </div>

         <div className="mt-12 flex flex-col items-center gap-2">
            <span className="text-sm font-semibold text-slate-500">Or email me directly</span>
            <a href={`mailto:${personalInfo.email}`} className="text-xl font-bold text-indigo-600 hover:underline dark:text-indigo-400">
               {personalInfo.email}
            </a>
         </div>
      </div>
    </div>
  )
}
