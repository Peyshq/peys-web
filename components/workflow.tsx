'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'We audit your workflows, systems, and data to find the highest-impact automation opportunities.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Design',
    description: 'We architect the solution — data flows, agent logic, integration points, and business rules.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Build & Deploy',
    description: 'We develop, test, and launch your automation stack with zero disruption to live operations.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Scale',
    description: 'We monitor, optimize, and expand your automations as your business grows and evolves.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
]

export function Workflow() {
  const sectionRef = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      // Stagger step cards
      gsap.fromTo(
        '.process-step',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.process-grid',
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Progress line fill
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.process-grid',
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={sectionRef} className="section-ink py-32 relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-6"
          >
            Process
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="heading-display heading-aurora text-[clamp(40px,6vw,84px)]"
          >
            How we <em>work</em>.
          </motion.h2>
        </div>

        {/* Horizontal progress line (desktop only) */}
        <div className="hidden lg:block relative mb-8 mx-12">
          <div className="h-[1px] bg-white/[0.06] w-full" />
          <div
            ref={progressRef}
            className="absolute top-0 left-0 h-[1px] bg-gradient-to-r from-[var(--ember)] via-[var(--violet-bright)] to-[var(--cyan)] w-full origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
          {/* Step dots */}
          {steps.map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/[0.1] border border-white/[0.15]"
              style={{ left: `${(i / (steps.length - 1)) * 100}%`, marginLeft: i === 0 ? 0 : i === steps.length - 1 ? '-8px' : '-4px' }}
            />
          ))}
        </div>

        {/* Steps Grid */}
        <div className="process-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="process-step group"
            >
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 h-full hover:border-white/[0.12] hover:bg-white/[0.03] transition-all duration-500 flex flex-col">
                {/* Number + Icon row */}
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="text-xs font-bold text-white/15 group-hover:text-white/30 transition-colors"
                    style={{ fontFamily: 'var(--font-inter-tight)' }}
                  >
                    {step.number}
                  </span>
                  <div className="w-9 h-9 rounded-xl border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/25 group-hover:text-white/50 group-hover:border-white/[0.15] transition-all duration-300">
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <h3
                  className="text-lg font-semibold text-white/80 group-hover:text-white mb-3 transition-colors"
                  style={{ fontFamily: 'var(--font-inter-tight)', letterSpacing: '-0.02em' }}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-white/30 leading-relaxed font-light group-hover:text-white/40 transition-colors">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
