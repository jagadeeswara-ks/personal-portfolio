import type { FormEvent } from 'react'
import { useState } from 'react'
import { availability } from '../data/content'
import { SectionHeading } from './SectionHeading'

type FormState = {
  name: string
  email: string
  company: string
  budget: string
  message: string
}

const initialState: FormState = {
  name: '',
  email: '',
  company: '',
  budget: '',
  message: '',
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialState)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<keyof FormState, string>>({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  })

  const validate = (state: FormState) => {
    const nextErrors: Record<keyof FormState, string> = {
      name: '',
      email: '',
      company: '',
      budget: '',
      message: '',
    }

    if (!state.name.trim()) nextErrors.name = 'Your name helps me prepare'
    if (!state.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      nextErrors.email = 'Enter a valid email so I can reply'
    if (!state.company.trim())
      nextErrors.company = 'Let me know where you are building'
    if (!state.budget) nextErrors.budget = 'Select an investment range'
    if (state.message.trim().length < 30)
      nextErrors.message = 'Share a short brief (30+ characters)'

    return nextErrors
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(form)
    const hasErrors = Object.values(nextErrors).some(Boolean)
    setErrors(nextErrors)
    if (hasErrors) return

    setSubmitted(true)
    setForm(initialState)
  }

  return (
    <section
      id="contact"
      className="bg-[radial-gradient(circle_at_top,rgba(109,40,217,0.12),transparent)] px-4 py-24 dark:bg-[radial-gradient(circle_at_top,rgba(109,40,217,0.2),rgba(15,23,42,1))] sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
          <SectionHeading
            eyebrow="Contact"
            title="Tell me where AI should move the needle next"
            description="Drop a quick brief and I’ll follow up with a short Loom, relevant case studies, and next steps."
          />

          <form onSubmit={onSubmit} className="mt-10 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                label="Name"
                id="name"
                value={form.name}
                error={errors.name}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, name: value }))
                }
              />
              <Field
                label="Email"
                id="email"
                type="email"
                value={form.email}
                error={errors.email}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, email: value }))
                }
              />
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                label="Company / Team"
                id="company"
                value={form.company}
                error={errors.company}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, company: value }))
                }
              />
              <SelectField
                label="Investment range"
                id="budget"
                value={form.budget}
                error={errors.budget}
                options={[
                  'Discovery (10k – 25k)',
                  'Pilot (25k – 75k)',
                  'Production (75k – 200k)',
                  'Fractional leadership (Monthly retainer)',
                ]}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, budget: value }))
                }
              />
            </div>
            <Field
              label="What are you hoping to build?"
              id="message"
              as="textarea"
              value={form.message}
              error={errors.message}
              onChange={(value) =>
                setForm((prev) => ({ ...prev, message: value }))
              }
              rows={5}
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/90"
            >
              Share your brief
            </button>
            {submitted && (
              <div className="rounded-2xl border border-primary/40 bg-primary/10 p-4 text-sm text-primary">
                Thanks for reaching out! I’ll follow up within three business
                days with next steps.
              </div>
            )}
          </form>
        </div>

        <aside className="flex h-full flex-col gap-6 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="font-display text-2xl text-slate-900 dark:text-white">
            Availability
          </h3>
          <div className="rounded-2xl border border-dashed border-primary/40 bg-primary/10 p-4 text-sm text-slate-700 dark:text-slate-200">
            <span className="block font-semibold text-primary">
              {availability.status}
            </span>
            <span className="mt-2 block text-slate-600 dark:text-slate-300">
              {availability.summary}
            </span>
          </div>
          <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex gap-3">
              <span className="text-primary">▹</span>
              <span>{availability.responseTime}</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary">▹</span>
              <span>{availability.location}</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary">▹</span>
              <a
                href={`mailto:${availability.email}`}
                className="font-semibold text-primary"
              >
                {availability.email}
              </a>
            </li>
            <li className="flex gap-3">
              <span className="text-primary">▹</span>
              <a href={availability.calendly} className="font-semibold text-primary">
                Schedule an intro call
              </a>
            </li>
          </ul>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 text-xs uppercase tracking-[0.3em] text-slate-500 dark:border-slate-800 dark:bg-slate-950/60">
            Responsible AI advocate · Security cleared · Remote collaborator
          </div>
        </aside>
      </div>
    </section>
  )
}

type FieldProps = {
  label: string
  id: string
  value: string
  error?: string
  onChange: (value: string) => void
  type?: string
  as?: 'input' | 'textarea'
  rows?: number
}

function Field({
  label,
  id,
  value,
  error,
  onChange,
  type = 'text',
  as = 'input',
  rows = 4,
}: FieldProps) {
  const InputTag = as === 'textarea' ? 'textarea' : 'input'
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
      {label}
      <InputTag
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        {...(as === 'textarea' ? { rows } : { type })}
        className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
      />
      {error && <span className="text-xs text-red-400">{error}</span>}
    </label>
  )
}

type SelectFieldProps = {
  label: string
  id: string
  value: string
  options: string[]
  error?: string
  onChange: (value: string) => void
}

function SelectField({
  label,
  id,
  value,
  options,
  error,
  onChange,
}: SelectFieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
      {label}
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="appearance-none rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
      >
        <option value="" disabled>
          Select a range
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </label>
  )
}
