'use client'

import { useRef, useEffect, useCallback, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const cases = [
  {
    id: 'support',
    number: '01',
    category: 'AI Support Agent',
    headline: 'Reduced support response times by 78%',
    client: 'Mid-market SaaS',
    description: 'We deployed a multi-channel AI support agent trained on their entire knowledge base. It handles 70% of inquiries autonomously and escalates complex cases to humans.',
    quote: '"PEYS fundamentally changed how our operations team works. Within 60 days we eliminated 40% of our manual workload."',
    quotee: 'Marcus Chen, COO',
    results: [
      { metric: '78%', label: 'Faster response' },
      { metric: '70%', label: 'Auto-resolved' },
      { metric: '4.8/5', label: 'CSAT score' },
    ],
  },
  {
    id: 'leads',
    number: '02',
    category: 'Lead Qualification',
    headline: 'Automated inbound lead processing at scale',
    client: 'B2B Real Estate',
    description: 'Built an intelligent lead pipeline that captures, enriches, scores, and routes leads — cutting manual qualification by 92% and reducing response time to under 2 minutes.',
    quote: '"In 6 weeks, PEYS gave us a unified dashboard that auto-generates reports our leadership team actually reads. ROI was immediate."',
    quotee: 'Sophie Laurent, Director of Analytics',
    results: [
      { metric: '3×', label: 'More leads processed' },
      { metric: '92%', label: 'Less manual work' },
      { metric: '<2min', label: 'Response time' },
    ],
  },
  {
    id: 'ops',
    number: '03',
    category: 'Operations Dashboard',
    headline: 'Unified reporting from 8 data sources',
    client: 'Multi-unit Franchise',
    description: 'A centralized operations command center that pulls live data from every system, applies business logic, and auto-generates daily and weekly executive reports.',
    quote: '"They audited our workflows, designed a precise solution, and delivered results that exceeded every benchmark we set."',
    quotee: 'Rachel Torres, VP of Operations',
    results: [
      { metric: '96%', label: 'Less reporting time' },
      { metric: '1 view', label: 'Unified dashboard' },
      { metric: 'Real-time', label: 'Data freshness' },
    ],
  },
]

export function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })
  const [active, setActive] = useState(0)
  const current = cases[active]

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.case-detail-card',
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.case-detail-card',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="work" ref={sectionRef} className="section-ink py-32 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-white/[0.008] blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="section-label mb-6"
            >
              Our Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="heading-display text-[clamp(40px,6vw,84px)] heading-gradient mb-5"
            >
              Real results, <em>real</em> businesses.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-base text-white/30 font-light leading-relaxed"
            >
              We measure our success by the impact we create for our clients.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="shrink-0"
          >
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/[0.1] hover:border-white/[0.2] text-[13px] font-semibold text-white/60 hover:text-white/90 hover:bg-white/[0.03] transition-all duration-300"
            >
              View All
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* Case selector tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {cases.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full border text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                active === i
                  ? 'bg-white text-[#060606] border-white'
                  : 'bg-transparent text-white/40 border-white/[0.08] hover:border-white/[0.16] hover:text-white/60'
              }`}
            >
              <span className="text-[10px] opacity-50">{c.number}</span>
              {c.category}
            </button>
          ))}
        </div>

        {/* Active case detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="case-detail-card rounded-3xl border border-white/[0.07] bg-white/[0.02] overflow-hidden gradient-border">
              <div className="p-8 sm:p-12">
                {/* Top */}
                <div className="flex items-start justify-between gap-6 mb-8">
                  <div>
                    <span className="text-[10px] font-semibold text-white/25 tracking-[0.12em] uppercase">
                      {current.client}
                    </span>
                    <h3
                      className="text-2xl sm:text-3xl font-semibold text-white/90 mt-2 leading-tight"
                      style={{ fontFamily: 'var(--font-inter-tight)', letterSpacing: '-0.03em' }}
                    >
                      {current.headline}
                    </h3>
                  </div>
                  <span
                    className="text-6xl font-light text-white/[0.04] shrink-0 hidden sm:block"
                    style={{ fontFamily: 'var(--font-inter-tight)' }}
                  >
                    {current.number}
                  </span>
                </div>

                <p className="text-base text-white/35 leading-relaxed font-light mb-8 max-w-2xl">
                  {current.description}
                </p>

                {/* Integrated testimonial quote */}
                <div className="mb-10 pl-5 border-l-2 border-white/[0.08]">
                  <p className="text-sm text-white/25 italic leading-relaxed font-light">
                    {current.quote}
                  </p>
                  <p className="text-[11px] text-white/15 mt-2 font-medium">
                    — {current.quotee}
                  </p>
                </div>

                {/* Results */}
                <div className="grid grid-cols-3 gap-3">
                  {current.results.map((r, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.1] transition-all duration-300"
                    >
                      <div
                        className="text-2xl sm:text-3xl font-bold text-white/90 mb-1"
                        style={{ fontFamily: 'var(--font-inter-tight)' }}
                      >
                        {r.metric}
                      </div>
                      <div className="text-xs text-white/30">{r.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
