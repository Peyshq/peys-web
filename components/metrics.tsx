'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function useCounter(target: number, duration: number, start: boolean) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])

  return value
}

const metricsData = [
  { value: 60, suffix: '%', label: 'Less repetitive work', description: 'Average across all client deployments.' },
  { value: 24, suffix: '/7', label: 'Operational coverage', description: 'AI agents work around the clock.' },
  { value: 10, suffix: '×', label: 'Faster processing', description: 'Data moves instantly through your business.' },
  { value: 90, suffix: '%', label: 'Less manual effort', description: 'Teams focus on high-value strategic work.' },
]

function MetricCard({ metric, index, start }: { metric: typeof metricsData[0]; index: number; start: boolean }) {
  const count = useCounter(metric.value, 1.5, start)

  return (
    <div className="metric-card card-dark card-shine rounded-2xl p-8 cursor-default group">
      <div
        className="text-5xl sm:text-6xl font-bold text-white mb-3 leading-none group-hover:text-white transition-colors"
        style={{ fontFamily: 'var(--font-inter-tight)' }}
      >
        {count}
        <span className="text-white/30">{metric.suffix}</span>
      </div>
      <div
        className="text-base font-semibold text-white/80 mb-1.5"
        style={{ fontFamily: 'var(--font-inter-tight)' }}
      >
        {metric.label}
      </div>
      <p className="text-sm text-white/30 leading-relaxed font-light">{metric.description}</p>
    </div>
  )
}

export function Metrics() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!ref.current) return
    const cards = ref.current.querySelectorAll('.metric-card')

    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50, scale: 0.93 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: i * 0.1,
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
    <section ref={ref} className="section-ink py-32 relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232, 87, 42, 0.03) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-medium text-white/25 tracking-[0.15em] uppercase mb-6"
          >
            Impact
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="heading-display text-[clamp(40px,6vw,84px)] heading-gradient"
          >
            Numbers that <em>matter</em>.
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metricsData.map((metric, i) => (
            <MetricCard key={i} metric={metric} index={i} start={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
