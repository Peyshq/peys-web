'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, ChevronRight, TrendingUp, Sparkles, Database } from 'lucide-react'
import Link from 'next/link'

const caseStudies = [
  {
    slug: 'support-agent',
    number: '01',
    category: 'AI Support Agent',
    title: 'Reduced support response times by 78% for mid-market SaaS',
    client: 'Mid-Market SaaS Provider',
    challenge: 'High support volume, rising overhead costs, and increasing agent response times during peak hours. Customer satisfaction was dropping due to delays in resolving common issues.',
    solution: 'We engineered a multi-channel AI support agent trained on their entire product documentation, past tickets, and internal FAQs. Integrated directly into Zendesk and Slack, the agent handles common requests autonomously, with a seamless handoff system to humans for complex edge cases.',
    metrics: [
      { value: '78%', label: 'Response Time Reduction' },
      { value: '70%', label: 'Inquiries Auto-Resolved' },
      { value: '4.8 / 5', label: 'Average CSAT Rating' },
    ],
    features: [
      'Self-improving retrieval-augmented generation (RAG) context sync',
      'Context-aware fallback routing to human agents',
      'Automatic classification and tagging of Zendesk tickets',
    ],
  },
  {
    slug: 'lead-qualification',
    number: '02',
    category: 'Lead Qualification',
    title: 'Automated inbound lead qualification at scale',
    client: 'B2B Real Estate Tech',
    challenge: 'Managers spent hours manually enriching, scoring, and routing incoming leads from social campaigns and webforms, causing a lead response delay of over 12 hours.',
    solution: 'Built an intelligent pipeline that captures leads, pulls enrichment data from Clearbit and LinkedIn, runs scoring models via OpenAI, and instantly routes high-intent leads to sales reps while triggering custom outreach sequences.',
    metrics: [
      { value: '92%', label: 'Manual Qualification Reduction' },
      { value: '3.0×', label: 'Increase in Pipeline Velocity' },
      { value: '< 2m', label: 'Lead Response Latency' },
    ],
    features: [
      'Automated background data enrichment integration',
      'Dynamic intent scoring models',
      'Slack alerts for immediate high-value sales action',
    ],
  },
  {
    slug: 'ops-dashboard',
    number: '03',
    category: 'Operations Dashboard',
    title: 'Unified analytics and automated reporting from 8 data sources',
    client: 'Multi-Unit Franchise Corp',
    challenge: 'Operations managers spent 12+ hours a week logging into multiple POS and CRM accounts to manually compile Excel sheets and prepare executive reports.',
    solution: 'We built a centralized data sync pipeline that pulls live transaction and customer data from all 8 operational systems, runs daily automated aggregation scripts, and displays them on a unified command center dashboard.',
    metrics: [
      { value: '96%', label: 'Reporting Overhead Saved' },
      { value: '1 view', label: 'Single Source of Truth' },
      { value: 'Real-time', label: 'Data Update Sync' },
    ],
    features: [
      'Scheduled CRON data synchronizer pipelines',
      'Automated PDF report generator dispatched to email weekly',
      'Clean interactive analytics UI panel',
    ],
  },
]

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      {/* Header section */}
      <section className="relative pt-36 pb-20 section-ink border-b border-white/[0.04]">
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-white/[0.01] blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors mb-8 group font-mono uppercase tracking-widest"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>

          <div className="ember-bridge text-white/30 mb-8">
            <span className="ember-dot" />
            <span className="ember-bridge-label">Portfolio</span>
            <span className="ember-bridge-rule" />
          </div>

          <h1 className="heading-display text-[clamp(44px,7vw,96px)] heading-gradient leading-[0.95] mb-6">
            Our <em>Work</em>.
          </h1>
          <p className="text-base sm:text-lg text-white/45 font-light leading-relaxed max-w-xl">
            We partner with operators to design, build, and deploy production-grade AI systems that drive measurable business impact.
          </p>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="section-ink py-24 flex-1">
        <div className="max-w-5xl mx-auto px-6 space-y-20">
          {caseStudies.map((project, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              key={project.slug}
              className="rounded-3xl border border-white/[0.06] bg-[#0c0c0e]/30 p-8 sm:p-12 hover:border-white/[0.1] transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex flex-col gap-10"
            >
              {/* Header metadata */}
              <div className="flex items-start justify-between border-b border-white/[0.04] pb-6">
                <div>
                  <span className="text-[10px] font-semibold text-blue-400 tracking-[0.15em] uppercase font-mono">
                    {project.category}
                  </span>
                  <h2
                    className="text-xl sm:text-2xl font-bold text-white mt-2 max-w-2xl leading-snug tracking-tight"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {project.title}
                  </h2>
                </div>
                <span className="text-4xl font-light text-white/10 select-none font-mono hidden sm:block">
                  {project.number}
                </span>
              </div>

              {/* Challenge / Solution split */}
              <div className="grid md:grid-cols-2 gap-8 text-sm leading-relaxed font-light">
                <div>
                  <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3 font-mono">
                    The Challenge
                  </h3>
                  <p className="text-white/45">{project.challenge}</p>
                </div>
                <div>
                  <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3 font-mono">
                    The Solution
                  </h3>
                  <p className="text-white/45">{project.solution}</p>
                </div>
              </div>

              {/* Metrics row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.metrics.map((metric, mIdx) => (
                  <div
                    key={mIdx}
                    className="rounded-2xl border border-white/[0.04] bg-[#08080a] p-5 flex flex-col justify-between min-h-[100px]"
                  >
                    <div
                      className="text-2xl sm:text-3xl font-extrabold text-white"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {metric.value}
                    </div>
                    <div className="text-[10px] text-white/30 font-medium uppercase tracking-wider font-mono">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Features list */}
              <div>
                <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-4 font-mono">
                  System Capabilities
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2.5 text-xs text-white/45 font-light">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ember)] shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
