'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Send, CheckCircle2, AlertCircle, Mail } from 'lucide-react'
import Link from 'next/link'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.message.trim()) newErrors.message = 'Please describe your automation project'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      {/* Header / Intro */}
      <section className="relative pt-36 pb-12 section-ink">
        {/* Glow */}
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-white/[0.01] blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center sm:text-left">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors mb-8 group font-mono uppercase tracking-widest"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>

          <div className="ember-bridge text-white/30 mb-8 max-sm:justify-center">
            <span className="ember-dot" />
            <span className="ember-bridge-label">Contact</span>
            <span className="ember-bridge-rule" />
          </div>

          <h1 className="heading-display text-[clamp(40px,6vw,84px)] heading-gradient leading-[0.95] mb-5">
            Let&apos;s build <em>together</em>.
          </h1>
          <p className="text-base text-white/45 font-light leading-relaxed max-w-xl">
            Book a discovery call or describe your bottleneck below. We usually respond within 4 business hours.
          </p>
        </div>
      </section>

      {/* Form & Channels Section */}
      <section className="section-ink pb-24 flex-1">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-[1fr_1.8fr] gap-12 sm:gap-16">
            
            {/* Left Column: Direct channels */}
            <div className="space-y-8">
              <div>
                <h3 className="text-[10px] font-bold text-white/30 uppercase tracking-[0.15em] mb-4 font-mono">
                  Direct Channels
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:support@peys.me"
                    className="flex items-center gap-3 p-4 rounded-2xl border border-white/[0.04] bg-[#0c0c0e]/30 hover:border-white/[0.08] transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] text-white/20 uppercase tracking-wide font-mono">Support Email</div>
                      <div className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
                        support@peys.me
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/company/peys/about/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-2xl border border-white/[0.04] bg-[#0c0c0e]/30 hover:border-white/[0.08] transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] text-white/20 uppercase tracking-wide font-mono">LinkedIn</div>
                      <div className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
                        linkedin.com/company/peys
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://github.com/Peyshq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-2xl border border-white/[0.04] bg-[#0c0c0e]/30 hover:border-white/[0.08] transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] text-white/20 uppercase tracking-wide font-mono">GitHub</div>
                      <div className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
                        github.com/Peyshq
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.03] bg-[#08080a] p-5">
                <div className="text-[10px] font-bold text-white/25 uppercase tracking-wider mb-2 font-mono">
                  Response SLA
                </div>
                <p className="text-[11px] text-white/30 leading-relaxed font-light">
                  Active enterprise clients receive 24/7 pager support. Incoming consultation inquiries are audited and answered within half a business day.
                </p>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="relative">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-6 rounded-3xl border border-white/[0.06] bg-[#0c0c0e]/40 p-6 sm:p-8 hover:border-white/[0.09] transition-all duration-300 shadow-xl"
                  >
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono">
                        Full Name <span className="text-[var(--ember)]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border bg-black/40 text-sm text-white placeholder-white/20 focus:outline-none transition-all ${
                          errors.name
                            ? 'border-red-500/50 focus:border-red-500/80 focus:shadow-[0_0_12px_rgba(239,68,68,0.15)]'
                            : 'border-white/[0.06] focus:border-[var(--ember)]/50 focus:shadow-[0_0_12px_rgba(232,87,42,0.12)]'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <div className="text-[10px] text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name}
                        </div>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono">
                        Business Email <span className="text-[var(--ember)]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border bg-black/40 text-sm text-white placeholder-white/20 focus:outline-none transition-all ${
                          errors.email
                            ? 'border-red-500/50 focus:border-red-500/80 focus:shadow-[0_0_12px_rgba(239,68,68,0.15)]'
                            : 'border-white/[0.06] focus:border-[var(--ember)]/50 focus:shadow-[0_0_12px_rgba(232,87,42,0.12)]'
                        }`}
                        placeholder="john@company.com"
                      />
                      {errors.email && (
                        <div className="text-[10px] text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.email}
                        </div>
                      )}
                    </div>

                    {/* Company */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-white/[0.06] bg-black/40 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[var(--ember)]/50 focus:shadow-[0_0_12px_rgba(232,87,42,0.12)] transition-all"
                        placeholder="Acme Corp"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono">
                        Project Details <span className="text-[var(--ember)]">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className={`w-full px-4 py-3 rounded-xl border bg-black/40 text-sm text-white placeholder-white/20 focus:outline-none transition-all ${
                          errors.message
                            ? 'border-red-500/50 focus:border-red-500/80 focus:shadow-[0_0_12px_rgba(239,68,68,0.15)]'
                            : 'border-white/[0.06] focus:border-[var(--ember)]/50 focus:shadow-[0_0_12px_rgba(232,87,42,0.12)]'
                        }`}
                        placeholder="What bottlenecks are you trying to automate? Tell us about your operations..."
                      />
                      {errors.message && (
                        <div className="text-[10px] text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.message}
                        </div>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-white text-[#060606] font-semibold text-sm hover:shadow-[0_8px_30px_rgba(255,255,255,0.12)] active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        'Sending inquiry...'
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-3xl border border-white/[0.06] bg-[#0c0c0e]/40 p-8 text-center flex flex-col items-center justify-center min-h-[400px] shadow-xl"
                  >
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-6 animate-pulse" />
                    <h2
                      className="text-2xl font-bold text-white mb-3 tracking-tight"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Inquiry Received
                    </h2>
                    <p className="text-sm text-white/35 font-light leading-relaxed max-w-sm">
                      Thank you for reaching out, {formData.name.split(' ')[0]}. An operations engineer is auditing your request and will contact you at <strong className="text-white/60 font-semibold">{formData.email}</strong> shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
