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
    description: 'Audit workflows, identify bottlenecks, map the highest-impact automation opportunities.',
    detail: 'Workflow audit · Systems mapping · Opportunity scoring',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Architect the system — data flows, agent design, integration points, and business logic.',
    detail: 'System architecture · Agent design · Integration planning',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Develop, test, and refine the complete automation stack with precision engineering.',
    detail: 'Development · Testing · Quality assurance',
  },
  {
    number: '04',
    title: 'Deploy',
    description: 'Integrate into live operations with zero disruption and a smooth team transition.',
    detail: 'Live deployment · Team training · Parallel testing',
  },
  {
    number: '05',
    title: 'Scale',
    description: 'Monitor, optimize, and continuously expand automation as your business grows.',
    detail: 'Monitoring · Optimization · Expansion',
  },
]

export function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!lineRef.current) return
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 60%',
          scrub: 1,
        },
      }
    )
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section id="process" ref={sectionRef} className="section-paper-1 py-28 relative">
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
            <span className="ember-bridge-label">Process</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="heading-display text-[clamp(40px,5.5vw,80px)] text-[var(--ink-0)]"
          >
            From manual to{' '}
            <br className="hidden sm:block" />
            <em>autonomous</em>.
          </motion.h2>
        </div>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          <div className="absolute top-[52px] left-0 right-0 h-px bg-[var(--hairline)] overflow-hidden">
            <div
              ref={lineRef}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--ink-0)] to-transparent origin-left opacity-30"
            />
          </div>

          <div className="grid grid-cols-5 gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.15 + i * 0.1,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center text-center group"
              >
                {/* Node */}
                <div className="relative mb-8">
                  <div className="w-[26px] h-[26px] rounded-full border border-[var(--hairline-strong)] bg-[var(--paper-1)] flex items-center justify-center z-10 group-hover:border-[var(--ink-0)] group-hover:bg-[var(--ink-0)] transition-all duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--ink-2)] group-hover:bg-white transition-colors" />
                  </div>
                </div>

                <span className="text-[10px] font-medium text-[var(--ink-3)] tracking-widest mb-2">
                  {step.number}
                </span>

                <h3
                  className="text-base font-bold text-[var(--ink-0)] mb-3"
                  style={{ fontFamily: 'var(--font-inter-tight)' }}
                >
                  {step.title}
                </h3>

                <p className="text-xs text-[var(--ink-2)] leading-relaxed text-balance mb-4">
                  {step.description}
                </p>

                <div className="text-[10px] text-[var(--ink-3)] font-medium text-balance">
                  {step.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile stacked */}
        <div className="lg:hidden space-y-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: 0.1 + i * 0.08,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex gap-4 p-5 rounded-2xl border border-[var(--hairline)] bg-white"
            >
              <div className="shrink-0">
                <div className="w-8 h-8 rounded-full border border-[var(--hairline-strong)] bg-[var(--paper-1)] flex items-center justify-center">
                  <span className="text-[10px] font-bold text-[var(--ink-2)]">
                    {step.number}
                  </span>
                </div>
              </div>
              <div>
                <h3
                  className="text-sm font-bold text-[var(--ink-0)] mb-1.5"
                  style={{ fontFamily: 'var(--font-inter-tight)' }}
                >
                  {step.title}
                </h3>
                <p className="text-xs text-[var(--ink-2)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
