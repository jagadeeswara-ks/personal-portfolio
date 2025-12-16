import { personalInfo, skills, education } from '../data/content'

export function AboutPage() {
  return (
    <div className="min-h-screen w-full bg-cream px-6 py-24 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-3xl">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-white shadow-xl">
             <img
               src={`https://ui-avatars.com/api/?name=${personalInfo.name.replace(' ', '+')}&background=1e293b&color=fff&size=256`}
               alt={personalInfo.name}
               className="h-full w-full object-cover"
             />
          </div>
          <div>
            <h1 className="font-display text-4xl font-bold text-slate-900 dark:text-white">{personalInfo.name}</h1>
            <p className="mt-2 text-lg font-medium text-slate-600 dark:text-slate-400">{personalInfo.role}</p>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-4">
             <span className="text-xl">👤</span>
             <h2 className="font-display text-xl font-bold">About Me</h2>
          </div>
          <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {personalInfo.about}
          </p>

          <div className="mt-8 flex gap-4">
            <button className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800 dark:bg-white dark:text-slate-900">
               Let's Connect
            </button>
            <button className="rounded-full border border-slate-300 bg-transparent px-6 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800">
               Download CV
            </button>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-16">
           <div className="flex items-center gap-3 mb-6">
             <span className="text-xl">⚡</span>
             <h2 className="font-display text-xl font-bold">Technical Arsenal</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.name}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm border border-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-16 pb-16">
           <div className="flex items-center gap-3 mb-6">
             <span className="text-xl">🎓</span>
             <h2 className="font-display text-xl font-bold">Education</h2>
          </div>
          <div className="space-y-8 border-l-2 border-slate-200 pl-8 dark:border-slate-700">
            {education.map((edu) => (
              <div key={edu.degree} className="relative">
                <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full border-4 border-white bg-slate-300 dark:border-slate-900 dark:bg-slate-600" />
                <h3 className="font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                <p className="text-sm text-slate-500">{edu.institution}</p>
                <span className="block mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {edu.period}
                </span>
                {edu.details && (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{edu.details}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
