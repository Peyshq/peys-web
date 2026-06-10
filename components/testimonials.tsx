'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote: "PEYS fundamentally changed how our operations team works. Within 60 days we eliminated 40% of our manual workload.",
    name: 'Marcus Chen',
    role: 'COO, Velocity SaaS',
    initials: 'MC',
  },
  {
    quote: "They audited our workflows, designed a precise solution, and delivered results that exceeded every benchmark we set.",
    name: 'Rachel Torres',
    role: 'VP of Operations, Meridian Capital',
    initials: 'RT',
  },
  {
    quote: "Our support team went from overwhelmed to strategic. PEYS didn't just save us time — they changed what our team is capable of.",
    name: 'David Okafor',
    role: 'Head of CS, NovaMed Health',
    initials: 'DO',
  },
  {
    quote: "In 6 weeks, PEYS gave us a unified dashboard that auto-generates reports our leadership team actually reads. ROI was immediate.",
    name: 'Sophie Laurent',
    role: 'Director of Analytics, Apex Properties',
    initials: 'SL',
  },
]

export function Testimonials() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!ref.current) return
    const cards = ref.current.querySelectorAll('.testimonial-card')

    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          delay: i * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section ref={ref} className="section-paper fade-paper-to-ink py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="ember-bridge text-[var(--ink-2)] mb-8 justify-center"
          >
            <span className="ember-dot" />
            <span className="ember-bridge-label">What clients say</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="heading-display text-[clamp(40px,6vw,84px)] text-[var(--ink-0)]"
          >
            Trusted by <em>operators</em>.
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card card-paper card-shine rounded-2xl p-8 flex flex-col gap-6 cursor-default"
            >
              {/* Quote */}
              <blockquote
                className="text-lg text-[var(--ink-1)] leading-relaxed font-light flex-1"
                style={{ fontFamily: 'var(--font-inter-tight)', letterSpacing: '-0.01em' }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Attribution */}
              <div className="flex items-center gap-3 pt-5 border-t border-[var(--hairline)]">
                <div className="w-9 h-9 rounded-full bg-[var(--paper-1)] border border-[var(--hairline)] flex items-center justify-center shrink-0">
                  <span className="text-xs font-semibold text-[var(--ink-2)]">{t.initials}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--ink-0)]">{t.name}</div>
                  <div className="text-xs text-[var(--ink-3)]">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
