'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  {
    q: 'What types of businesses do you work with?',
    a: 'We work with mid-market and enterprise companies across SaaS, healthcare, real estate, finance, e-commerce, and professional services. Our ideal client has established operations and clear workflows that can be automated for measurable ROI.',
  },
  {
    q: 'How long does implementation take?',
    a: "A focused single-workflow automation typically deploys in 2–4 weeks. A comprehensive multi-system build takes 8–16 weeks. We provide a precise timeline after the discovery audit.",
  },
  {
    q: 'Do you build custom or use off-the-shelf tools?',
    a: 'Both. We use the best tool for each job — n8n for workflow orchestration, Claude or GPT for AI reasoning, Supabase for data, and custom code where needed. Every system is purpose-built for your business logic.',
  },
  {
    q: 'Can you integrate with our existing tools?',
    a: 'Yes. We integrate with virtually any system that has an API — including Salesforce, HubSpot, Slack, Notion, Intercom, Zendesk, Google Workspace, QuickBooks, and custom databases.',
  },
  {
    q: 'How does pricing work?',
    a: "We operate on a project-based model. After the discovery call, we scope deliverables and provide a fixed-price proposal. No hourly rates, no surprise invoices.",
  },
]

function FAQItem({ faq, isOpen, onToggle, index }: {
  faq: typeof faqs[0]
  isOpen: boolean
  onToggle: () => void
  index: number
}) {
  return (
    <div className={`faq-item border-b border-white/[0.06] ${index === 0 ? 'border-t' : ''}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span
          className="text-base sm:text-lg font-medium text-white/60 group-hover:text-white/90 transition-colors leading-snug"
          style={{ fontFamily: 'var(--font-inter-tight)', letterSpacing: '-0.01em' }}
        >
          {faq.q}
        </span>
        <span
          className={`shrink-0 w-7 h-7 rounded-full border border-white/[0.08] flex items-center justify-center transition-all duration-300 ${
            isOpen ? 'bg-white/[0.06] rotate-45 border-white/[0.16]' : 'group-hover:border-white/[0.15]'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 2.5v7M2.5 6h7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" className="text-white/40" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm text-white/30 leading-relaxed max-w-2xl font-light pr-12">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.faq-item',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.faq-container',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section id="faq" ref={ref} className="section-ink py-32 relative">
      {/* Section divider at top */}
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-5xl mx-auto px-6">
        <div className="grid lg:grid-cols-[320px_1fr] gap-16">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="section-label mb-6"
            >
              FAQ
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="heading-display text-[clamp(36px,5vw,64px)] heading-gradient mb-5"
            >
              Common <em>questions</em>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-sm text-white/25 leading-relaxed font-light max-w-xs"
            >
              Have something else in mind? Book a call and we&apos;ll answer everything.
            </motion.p>
          </div>

          {/* Right: accordion */}
          <div className="faq-container">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
