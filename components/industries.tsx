'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const industries = [
  {
    name: 'Healthcare',
    description: 'Patient intake automation, records management, appointment workflows, and compliance reporting.',
    metric: '40% reduction in admin overhead',
  },
  {
    name: 'Real Estate',
    description: 'Lead qualification, property matching, automated follow-ups, and deal pipeline management.',
    metric: '3× more qualified leads',
  },
  {
    name: 'Finance',
    description: 'Risk assessment automation, compliance workflows, client reporting, and anomaly detection.',
    metric: '99.9% reporting accuracy',
  },
  {
    name: 'E-Commerce',
    description: 'Order processing, inventory alerts, customer support bots, and personalized recommendation engines.',
    metric: '78% faster support resolution',
  },
  {
    name: 'SaaS',
    description: 'Onboarding automation, churn prediction, product usage analytics, and in-app support agents.',
    metric: '65% lower churn risk',
  },
  {
    name: 'Professional Services',
    description: 'Proposal generation, client intake, billing automation, and project status reporting.',
    metric: '50% faster client delivery',
  },
]

export function Industries() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="section-paper py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="ember-bridge text-[var(--ink-2)] mb-8"
          >
            <span className="ember-dot" />
            <span className="ember-bridge-label">Industries</span>
            <span className="ember-bridge-rule" />
          </motion.div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="heading-display text-[clamp(40px,5.5vw,80px)] text-[var(--ink-0)]"
            >
              Built for your{' '}
              <br className="hidden sm:block" />
              <em>operation</em>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-sm text-[var(--ink-2)] max-w-xs text-balance sm:text-right leading-relaxed font-light"
            >
              We adapt our automation systems to the specific workflows,
              compliance requirements, and growth models of each industry.
            </motion.p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.1 + i * 0.07,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="card-paper group relative h-full rounded-2xl p-6 cursor-default">
                {/* Name as tag */}
                <span className="inline-block text-[10px] font-medium text-[var(--ink-3)] tracking-widest uppercase mb-4">
                  {industry.name}
                </span>

                <h3
                  className="text-lg font-semibold text-[var(--ink-0)] mb-2"
                  style={{ fontFamily: 'var(--font-inter-tight)' }}
                >
                  {industry.name}
                </h3>
                <p className="text-sm text-[var(--ink-2)] leading-relaxed mb-5">
                  {industry.description}
                </p>

                {/* Metric chip */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--paper-1)] border border-[var(--hairline)]">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--ember)]">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                  </svg>
                  <span className="text-[11px] text-[var(--ink-1)] font-medium">{industry.metric}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
