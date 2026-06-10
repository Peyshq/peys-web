'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import { ArrowLeft, ShieldAlert, Zap, Layers, Cpu } from 'lucide-react'
import Link from 'next/link'

const principles = [
  {
    icon: ShieldAlert,
    title: 'Production-Grade Safety',
    description: 'We don\'t build fragile prototypes. Our systems run in isolated sandboxes, featuring rigorous data validation layers and security guards to protect your customer records.',
  },
  {
    icon: Zap,
    title: 'Zero Friction Integration',
    description: 'Your team won\'t need to learn a new tool. Our AI systems plug directly into the software you already use — like Slack, Salesforce, databases, and custom APIs.',
  },
  {
    icon: Layers,
    title: 'First-Principles Engineering',
    description: 'We don\'t throw AI at random problems. We audit your workflows from the ground up to find the true bottlenecks, and construct custom pipelines for maximum ROI.',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      {/* Hero section */}
      <section className="relative pt-36 pb-20 section-ink border-b border-white/[0.04]">
        {/* Ambient glow */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-white/[0.015] blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors mb-8 group font-mono uppercase tracking-widest"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>

          <div className="ember-bridge text-white/30 mb-8">
            <span className="ember-dot" />
            <span className="ember-bridge-label">Company</span>
            <span className="ember-bridge-rule" />
          </div>

          <h1 className="heading-display text-[clamp(44px,7vw,96px)] heading-gradient leading-[0.95] mb-6">
            Systems, not <em>tools</em>.
          </h1>
          <p className="text-base sm:text-lg text-white/45 font-light leading-relaxed max-w-2xl">
            PEYS is an AI systems company. We build autonomous engines that execute operational workflows, eliminating repetitive friction.
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="section-ink py-24 flex-1">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 sm:gap-16 items-start">
            {/* Left label */}
            <div className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] font-mono sticky top-28">
              Our Vision
            </div>

            {/* Right paragraph flow */}
            <div className="space-y-8 text-sm sm:text-base font-light text-white/45 leading-relaxed">
              <p>
                Most business software today is built to be clicked. We believe the next generation of operations belongs to systems that run themselves, querying, writing, and executing workflows in the background.
              </p>
              <p>
                At PEYS, we partner with mid-market operators to audit internal transaction channels and automate them. We don&apos;t sell canned SaaS packages. We code custom, production-grade AI infrastructure tailored to your exact database schemas and business constraints.
              </p>
              <p>
                By linking modern LLM reasoning with secure database triggers, we remove human copy-paste tasks, reduce operational overhead, and allow teams to focus on high-leverage growth.
              </p>
            </div>
          </div>

          {/* Section Divider */}
          <div className="h-px bg-white/[0.06] my-24" />

          {/* Principles Grid */}
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 sm:gap-16 items-start">
            {/* Left label */}
            <div className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] font-mono">
              Engineering Principles
            </div>

            {/* Right grid */}
            <div className="grid sm:grid-cols-3 gap-6">
              {principles.map((principle, idx) => {
                const Icon = principle.icon
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/[0.04] bg-[#0c0c0e]/30 p-6 flex flex-col justify-between min-h-[220px] hover:border-white/[0.08] transition-all duration-300"
                  >
                    <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6">
                      <Icon className="w-4.5 h-4.5 text-orange-400" />
                    </div>
                    <div>
                      <h3
                        className="text-sm font-semibold text-white mb-2 tracking-tight"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {principle.title}
                      </h3>
                      <p className="text-[11px] text-white/30 leading-relaxed font-light">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
