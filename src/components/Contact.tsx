import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion'

interface FormData {
  name: string
  email: string
  company: string
  service: string
  brief: string
}

interface FormErrors {
  name?: string
  email?: string
  company?: string
  service?: string
  brief?: string
}

const services = [
  'Web Design',
  'Web Development',
  'SEO',
  'Branding',
  'Maintenance & Retainer',
  "Not Sure Yet",
]

const initialForm: FormData = {
  name: '',
  email: '',
  company: '',
  service: '',
  brief: '',
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name.trim()) errors.name = 'Name is required'
  if (!data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address'
  }
  if (!data.company.trim()) errors.company = 'Company name is required'
  if (!data.service) errors.service = 'Please select a service'
  if (!data.brief.trim()) errors.brief = 'Project brief is required'
  return errors
}

export default function Contact() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()

  const [form, setForm] = useState<FormData>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setSubmitting(true)

    // TODO: configure form endpoint — replace with Formspree, Resend, or your own API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setSubmitting(false)
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="section-padding grain-overlay"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="mb-16 lg:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="font-heading font-light text-section-title mb-4"
            style={{ color: 'var(--text)', fontFamily: 'var(--font-heading)' }}
          >
            Let's Build Something
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
            style={{
              color: 'var(--muted)',
              fontFamily: 'var(--font-body)',
              fontSize: '1.0625rem',
            }}
          >
            Tell us about your business. We&apos;ll tell you what&apos;s possible.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24 relative z-10">
          {/* Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-5"
                  noValidate
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={set('name')}
                        className={`koda-input ${errors.name ? 'error' : ''}`}
                        aria-label="Full Name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs" style={{ color: '#e05252', fontFamily: 'var(--font-body)' }}>
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={set('email')}
                        className={`koda-input ${errors.email ? 'error' : ''}`}
                        aria-label="Email Address"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs" style={{ color: '#e05252', fontFamily: 'var(--font-body)' }}>
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <input
                        type="text"
                        placeholder="Company / Business Name"
                        value={form.company}
                        onChange={set('company')}
                        className={`koda-input ${errors.company ? 'error' : ''}`}
                        aria-label="Company Name"
                      />
                      {errors.company && (
                        <p className="mt-1 text-xs" style={{ color: '#e05252', fontFamily: 'var(--font-body)' }}>
                          {errors.company}
                        </p>
                      )}
                    </div>
                    <div>
                      <select
                        value={form.service}
                        onChange={set('service')}
                        className={`koda-input ${errors.service ? 'error' : ''}`}
                        aria-label="Service Interest"
                      >
                        <option value="" disabled style={{ backgroundColor: 'var(--bg-surface)' }}>
                          Service Interest
                        </option>
                        {services.map((s) => (
                          <option key={s} value={s} style={{ backgroundColor: 'var(--bg-surface)' }}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1 text-xs" style={{ color: '#e05252', fontFamily: 'var(--font-body)' }}>
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <textarea
                      placeholder="Tell us about your project..."
                      value={form.brief}
                      onChange={set('brief')}
                      rows={5}
                      className={`koda-input resize-none ${errors.brief ? 'error' : ''}`}
                      aria-label="Project Brief"
                    />
                    {errors.brief && (
                      <p className="mt-1 text-xs" style={{ color: '#e05252', fontFamily: 'var(--font-body)' }}>
                        {errors.brief}
                      </p>
                    )}
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-10 py-4 text-sm font-medium transition-all duration-200 min-h-[44px] disabled:opacity-60"
                      style={{
                        backgroundColor: 'var(--primary)',
                        color: 'var(--bg)',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      {submitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-center py-16"
                >
                  <div
                    className="w-12 h-12 flex items-center justify-center border mb-8"
                    style={{ borderColor: 'var(--primary)' }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="M4 10l4 4 8-8"
                        stroke="var(--primary)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3
                    className="font-heading text-3xl font-light mb-4"
                    style={{ color: 'var(--text)', fontFamily: 'var(--font-heading)' }}
                  >
                    Message Received
                  </h3>
                  <p
                    style={{
                      color: 'var(--muted)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                      lineHeight: 1.7,
                    }}
                  >
                    We&apos;ve received your message. Expect to hear from us within 24 hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact info sidebar */}
          <div className="flex flex-col gap-8 lg:pt-2">
            <div>
              <div
                className="text-xs uppercase tracking-widest mb-3"
                style={{ color: 'var(--primary)', fontFamily: 'var(--font-body)', letterSpacing: '0.12em' }}
              >
                Email
              </div>
              <a
                href="mailto:hello@kodawebsolutions.com"
                className="text-sm hover:text-[var(--primary)] transition-colors duration-200"
                style={{ color: 'var(--text)', fontFamily: 'var(--font-body)' }}
              >
                hello@kodawebsolutions.com
              </a>
            </div>
            <div>
              <div
                className="text-xs uppercase tracking-widest mb-3"
                style={{ color: 'var(--primary)', fontFamily: 'var(--font-body)', letterSpacing: '0.12em' }}
              >
                Response Time
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--muted)', fontFamily: 'var(--font-body)' }}
              >
                We reply to every enquiry within 24 hours. No automated responses — a real conversation.
              </p>
            </div>
            <div>
              <div
                className="text-xs uppercase tracking-widest mb-3"
                style={{ color: 'var(--primary)', fontFamily: 'var(--font-body)', letterSpacing: '0.12em' }}
              >
                Based In
              </div>
              <p
                className="text-sm"
                style={{ color: 'var(--muted)', fontFamily: 'var(--font-body)' }}
              >
                Based in Hillcrest. Built for the world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
