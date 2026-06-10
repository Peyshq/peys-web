'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import Link from 'next/link'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.12,
      duration: 0.9,
      ease: EASE,
    },
  }),
}

/* ── Animated Dashboard Visual ─────────────────── */
function HeroDashboard() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null)

  // Data for the chart
  const points = [
    { x: 0, y: 75, label: 'Jan', value: '24%' },
    { x: 80, y: 62, label: 'Feb', value: '38%' },
    { x: 160, y: 55, label: 'Mar', value: '45%' },
    { x: 240, y: 40, label: 'Apr', value: '62%' },
    { x: 320, y: 28, label: 'May', value: '74%' },
    { x: 400, y: 18, label: 'Jun', value: '82%' },
    { x: 480, y: 8, label: 'Jul', value: '94%' },
    { x: 560, y: 4, label: 'Aug', value: '98%' },
  ]

  // Build smooth curve path
  const linePath = points.reduce((path, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`
    const prev = points[i - 1]
    const cpX = (prev.x + point.x) / 2
    return `${path} C ${cpX} ${prev.y}, ${cpX} ${point.y}, ${point.x} ${point.y}`
  }, '')

  // Area fill path
  const areaPath = `${linePath} L 560 90 L 0 90 Z`

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 1.2, ease: EASE }}
      className="relative w-full max-w-4xl mx-auto mt-16 sm:mt-20"
    >
      {/* Dashboard container */}
      <div className="relative rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden backdrop-blur-sm gradient-border">
        {/* Chrome bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.05] bg-white/[0.01]">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-white/[0.06] border border-white/[0.08]" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/[0.06] border border-white/[0.08]" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/[0.06] border border-white/[0.08]" />
          </div>
          <div className="text-[10px] font-mono text-white/15 tracking-wider">
            peys.me/dashboard
          </div>
          <div className="flex items-center gap-1.5 text-[9px] font-mono text-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60" />
            LIVE
          </div>
        </div>

        {/* Dashboard content */}
        <div className="p-6 sm:p-8">
          {/* Metric badges row */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              { value: '98.4%', label: 'System Uptime', trend: '+2.1%', color: 'emerald' },
              { value: '4.2×', label: 'Throughput Gain', trend: '+0.8×', color: 'blue' },
              { value: '420ms', label: 'Avg Response', trend: '-180ms', color: 'amber' },
            ].map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.15, duration: 0.6, ease: EASE }}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-white/[0.12] transition-all duration-300 group"
              >
                <div className="flex items-baseline justify-between mb-1">
                  <span
                    className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                    style={{ fontFamily: 'var(--font-inter-tight)' }}
                  >
                    {metric.value}
                  </span>
                  <span className={`text-[10px] font-mono font-medium ${
                    metric.color === 'emerald' ? 'text-emerald-400/60' :
                    metric.color === 'blue' ? 'text-blue-400/60' :
                    'text-amber-400/60'
                  }`}>
                    {metric.trend}
                  </span>
                </div>
                <span className="text-[10px] text-white/25 uppercase tracking-wider font-medium">
                  {metric.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Chart area */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="relative"
          >
            {/* Chart header */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono text-white/20 uppercase tracking-wider">
                Automation Coverage
              </span>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-[2px] bg-[var(--ember)]" />
                  <span className="text-[9px] text-white/20 font-mono">Automated</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-[2px] bg-white/15" />
                  <span className="text-[9px] text-white/20 font-mono">Manual</span>
                </div>
              </div>
            </div>

            {/* SVG Chart */}
            <svg
              ref={svgRef}
              viewBox="0 0 560 100"
              className="w-full h-auto overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Grid lines */}
              {[20, 40, 60, 80].map((y) => (
                <line key={y} x1="0" y1={y} x2="560" y2={y}
                  stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              ))}

              {/* Area gradient */}
              <defs>
                <linearGradient id="hero-area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e8572a" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#e8572a" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="hero-line-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#e8572a" stopOpacity="0.4" />
                  <stop offset="40%" stopColor="#e8572a" stopOpacity="1" />
                  <stop offset="100%" stopColor="#e8572a" stopOpacity="1" />
                </linearGradient>
              </defs>

              {/* Area fill */}
              <path d={areaPath} fill="url(#hero-area-grad)" />

              {/* Main line */}
              <path
                d={linePath}
                fill="none"
                stroke="url(#hero-line-grad)"
                strokeWidth="2"
                strokeLinecap="round"
                className="animate-draw-line"
              />

              {/* Data points */}
              {points.map((point, i) => (
                <g key={i}
                  onMouseEnter={() => setHoveredPoint(i)}
                  onMouseLeave={() => setHoveredPoint(null)}
                  className="cursor-default"
                >
                  {/* Hover area */}
                  <rect x={point.x - 15} y={0} width={30} height={100} fill="transparent" />

                  {/* Hover vertical line */}
                  {hoveredPoint === i && (
                    <line x1={point.x} y1={0} x2={point.x} y2={90}
                      stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="2,3" />
                  )}

                  {/* Point */}
                  <circle
                    cx={point.x} cy={point.y}
                    r={hoveredPoint === i ? 4 : i === points.length - 1 ? 3.5 : 2.5}
                    fill={i === points.length - 1 ? '#e8572a' : '#0a0a0a'}
                    stroke="#e8572a"
                    strokeWidth={hoveredPoint === i || i === points.length - 1 ? 2 : 1.5}
                    className="transition-all duration-200"
                  />

                  {/* Hover tooltip */}
                  {hoveredPoint === i && (
                    <g>
                      <rect x={point.x - 18} y={point.y - 22} width={36} height={16} rx={4}
                        fill="#0a0a0a" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                      <text x={point.x} y={point.y - 11} textAnchor="middle"
                        fill="white" fontSize="8" fontWeight="600" fontFamily="var(--font-inter-tight)">
                        {point.value}
                      </text>
                    </g>
                  )}

                  {/* X-axis label */}
                  {i % 2 === 0 && (
                    <text x={point.x} y={98} textAnchor="middle"
                      fill="rgba(255,255,255,0.15)" fontSize="7" fontFamily="monospace">
                      {point.label}
                    </text>
                  )}
                </g>
              ))}

              {/* End pulse */}
              <circle cx={560} cy={4} r={6} fill="none" stroke="#e8572a" strokeWidth="1"
                opacity="0.3" className="animate-pulse-very-slow" />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Ambient glow under dashboard */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-[var(--ember)]/[0.04] blur-[100px] pointer-events-none" />
    </motion.div>
  )
}

/* ── Main Hero Component ───────────────────────── */
export function Hero() {
  const orbRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      })
    }
    const el = containerRef.current
    if (el) el.addEventListener('mousemove', handleMouseMove)
    return () => {
      if (el) el.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  // Smooth orb follow
  useEffect(() => {
    if (!orbRef.current) return
    let animId: number
    let currentX = 50
    let currentY = 50

    const animate = () => {
      const targetX = mousePos.x * 100
      const targetY = mousePos.y * 100
      currentX += (targetX - currentX) * 0.03
      currentY += (targetY - currentY) * 0.03
      if (orbRef.current) {
        orbRef.current.style.background = `
          radial-gradient(
            600px circle at ${currentX}% ${currentY}%,
            rgba(232, 87, 42, 0.08) 0%,
            rgba(232, 87, 42, 0.02) 35%,
            transparent 60%
          )
        `
      }
      animId = requestAnimationFrame(animate)
    }
    animId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animId)
  }, [mousePos])

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden section-ink pt-24 pb-16"
    >
      {/* Noise overlay */}
      <div className="noise-overlay absolute inset-0 pointer-events-none z-[1]" />

      {/* Mouse-following gradient orb */}
      <div ref={orbRef} className="absolute inset-0 pointer-events-none z-0 transition-none" />

      {/* Static ambient glow */}
      <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] rounded-full bg-white/[0.01] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[8%] w-[400px] h-[400px] rounded-full bg-white/[0.008] blur-[100px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.08] bg-white/[0.02]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] text-white/40 font-medium tracking-wide">
                Now accepting new clients
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="heading-display text-[clamp(48px,8.5vw,128px)] mb-6 max-w-[1000px]"
          >
            <span className="heading-gradient">
              We build AI
            </span>
            <br />
            <span className="heading-gradient">
              that <em className="text-white/90">works</em>.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-[clamp(15px,1.6vw,18px)] text-white/35 font-light leading-relaxed max-w-[480px] mb-10"
          >
            Custom AI systems, automation workflows, and intelligent
            software — designed to run your business on autopilot.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center gap-3"
          >
            <Link
              href="/contact"
              className="group relative px-8 py-3.5 rounded-full bg-white text-[#060606] font-semibold text-[14px] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_40px_rgba(255,255,255,0.12)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book a Call
                <svg width="14" height="14" viewBox="0 0 15 15" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5">
                  <path d="M3.5 7.5h8M8.5 4.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
            <Link
              href="/work"
              className="px-8 py-3.5 rounded-full text-white/40 font-medium text-[14px] hover:text-white/70 transition-all duration-300"
            >
              See our work
            </Link>
          </motion.div>
        </div>

        {/* Animated Dashboard */}
        <HeroDashboard />
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-[1px] h-8 overflow-hidden">
          <div className="w-full h-full bg-gradient-to-b from-white/20 to-transparent animate-scroll-line" />
        </div>
      </motion.div>
    </section>
  )
}
