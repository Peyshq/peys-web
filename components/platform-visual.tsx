'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Database,
  Code,
  MessageCircle,
  Mail,
  FileText,
  HardDrive,
  ShieldCheck,
  Globe,
  Share2,
  ShoppingBag,
  CreditCard,
  Table,
  Cpu,
  Zap,
  Sparkles,
  Bot,
  Workflow,
  MessageSquare,
  Send,
  Activity,
  Layers,
  Lock,
  Clock,
  BarChart
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ── Icon Configs for Resources & AI Systems ────── */
const sourceIcons = [
  { Icon: Database, label: 'Postgres' },
  { Icon: Code, label: 'GitHub' },
  { Icon: MessageCircle, label: 'Slack' },
  { Icon: Mail, label: 'Gmail' },
  { Icon: FileText, label: 'Notion' },
  { Icon: HardDrive, label: 'G-Drive' },
  { Icon: ShieldCheck, label: 'Auth0' },
  { Icon: Globe, label: 'Webhooks' },
  { Icon: Share2, label: 'HubSpot' },
  { Icon: ShoppingBag, label: 'Shopify' },
  { Icon: CreditCard, label: 'Stripe' },
  { Icon: Table, label: 'Airtable' },
]

const targetIcons = [
  { Icon: Cpu, label: 'PEYS Core' },
  { Icon: Zap, label: 'Autopilot' },
  { Icon: Sparkles, label: 'AI LLM' },
  { Icon: Bot, label: 'Support Agent' },
  { Icon: Workflow, label: 'Orchestrator' },
  { Icon: MessageSquare, label: 'Slackbot' },
  { Icon: Send, label: 'Mail Dispatch' },
  { Icon: Activity, label: 'Telemetry' },
  { Icon: Layers, label: 'Vector DB' },
  { Icon: Lock, label: 'Compliance' },
  { Icon: Clock, label: 'Cron Scheduler' },
  { Icon: BarChart, label: 'Analytics' },
]

/* ── Animated Dot Grid (For Cards) ─────────────── */
function AnimatedDotGrid({
  rows,
  cols,
  activeColor,
  baseColor = 'rgba(255,255,255,0.08)',
  activeFraction = 0.15,
  speed = 2000,
}: {
  rows: number
  cols: number
  activeColor: string
  baseColor?: string
  activeFraction?: number
  speed?: number
}) {
  const [activeSet, setActiveSet] = useState<Set<number>>(new Set())
  const total = rows * cols

  useEffect(() => {
    const count = Math.floor(total * activeFraction)
    const interval = setInterval(() => {
      const newSet = new Set<number>()
      while (newSet.size < count) {
        newSet.add(Math.floor(Math.random() * total))
      }
      setActiveSet(newSet)
    }, speed)
    // Initial
    const init = new Set<number>()
    const c = Math.floor(total * activeFraction)
    while (init.size < c) init.add(Math.floor(Math.random() * total))
    setActiveSet(init)
    return () => clearInterval(interval)
  }, [total, activeFraction, speed])

  return (
    <div
      className="grid gap-[3px]"
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
    >
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="w-[6px] h-[6px] rounded-[1.5px] transition-all duration-700"
          style={{
            backgroundColor: activeSet.has(i) ? activeColor : baseColor,
            boxShadow: activeSet.has(i) ? `0 0 8px ${activeColor}` : 'none',
          }}
        />
      ))}
    </div>
  )
}

/* ── Line-by-Line Typewriter Effect ────────────── */
function Typewriter({ lines, speed = 30, startDelay = 0, active }: {
  lines: string[]
  speed?: number
  startDelay?: number
  active: boolean
}) {
  const [typedLines, setTypedLines] = useState<string[]>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')

  useEffect(() => {
    if (!active) return
    let isCancelled = false

    const run = async () => {
      // initial delay
      await new Promise(resolve => setTimeout(resolve, startDelay))
      if (isCancelled) return

      for (let i = 0; i < lines.length; i++) {
        setCurrentLineIndex(i)
        const target = lines[i]
        let current = ''
        
        for (let j = 0; j < target.length; j++) {
          current += target[j]
          setCurrentText(current)
          await new Promise(resolve => setTimeout(resolve, speed))
          if (isCancelled) return
        }

        // Add completed line to list
        setTypedLines(prev => [...prev, target])
        setCurrentText('')
        // short delay between lines
        await new Promise(resolve => setTimeout(resolve, 200))
        if (isCancelled) return
      }
      setCurrentLineIndex(lines.length) // done
    }

    run()

    return () => {
      isCancelled = true
    }
  }, [active, lines, speed, startDelay])

  return (
    <div className="font-mono text-[10px] leading-relaxed">
      {typedLines.map((line, i) => (
        <div key={i} className="text-white/40">
          <span className="text-[var(--ember)]">&gt; </span>
          <span className="text-white/65">{line}</span>
        </div>
      ))}
      {currentLineIndex < lines.length && (
        <div className="text-white/40">
          <span className="text-[var(--ember)]">&gt; </span>
          <span className="text-white/65">{currentText}</span>
          <span className="inline-block w-[5px] h-[10px] bg-[var(--ember)] animate-pulse ml-0.5" />
        </div>
      )}
    </div>
  )
}

/* ── SVG Connection Components ─────────────────── */
function SingleConnection() {
  return (
    <div className="relative w-16 h-24 overflow-visible flex items-center">
      <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 64 96" fill="none">
        <path d="M 0 48 L 64 48" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        
        {/* Animated glowing dots */}
        <circle r="2" fill="rgba(100, 180, 255, 0.8)">
          <animateMotion dur="1.8s" repeatCount="indefinite" path="M 0 48 L 64 48" />
        </circle>
        <circle r="2" fill="rgba(100, 180, 255, 0.8)">
          <animateMotion dur="1.8s" begin="0.9s" repeatCount="indefinite" path="M 0 48 L 64 48" />
        </circle>
      </svg>
    </div>
  )
}

function BranchingConnection() {
  return (
    <div className="relative w-16 h-24 overflow-visible flex items-center">
      <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 64 96" fill="none">
        {/* Top branch */}
        <path d="M 0 48 C 24 48 40 16 64 16" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        {/* Middle branch */}
        <path d="M 0 48 L 64 48" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
        {/* Bottom branch */}
        <path d="M 0 48 C 24 48 40 80 64 80" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />

        {/* Animated glowing dots */}
        <circle r="2" fill="rgba(16, 185, 129, 0.8)">
          <animateMotion dur="2.2s" repeatCount="indefinite" path="M 0 48 C 24 48 40 16 64 16" />
        </circle>
        <circle r="2" fill="rgba(16, 185, 129, 0.8)">
          <animateMotion dur="1.8s" repeatCount="indefinite" path="M 0 48 L 64 48" />
        </circle>
        <circle r="2" fill="rgba(16, 185, 129, 0.8)">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M 0 48 C 24 48 40 80 64 80" />
        </circle>
      </svg>
    </div>
  )
}

/* ── Phase Card Configs ────────────────────────── */
const phases = [
  {
    label: 'Discover',
    description: 'We scan your entire operation to map automation opportunities',
    terminalLines: ['SCANNING WORKFLOWS', 'MAPPING DATA SOURCES', 'SCORING OPPORTUNITIES'],
    dotColor: 'rgba(100, 180, 255, 0.7)',
    dotColorGlow: 'rgba(100, 180, 255, 0.3)',
  },
  {
    label: 'Build',
    description: 'Custom AI systems engineered to your exact business logic',
    terminalLines: ['COMPILING AGENTS', 'VALIDATING LOGIC', 'READY FOR REVIEW'],
    dotColor: 'rgba(232, 87, 42, 0.8)',
    dotColorGlow: 'rgba(232, 87, 42, 0.3)',
  },
  {
    label: 'Deploy',
    description: 'From staging to production with zero disruption',
    terminalLines: ['PUBLISHING RELEASE', 'LIVE IN PRODUCTION', 'MONITORING ACTIVE'],
    dotColor: 'rgba(80, 220, 160, 0.7)',
    dotColorGlow: 'rgba(80, 220, 160, 0.3)',
  },
]

/* ── Main Section Component ────────────────────── */
export function PlatformVisual() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [activeLeftIndex, setActiveLeftIndex] = useState<number | null>(null)
  const [activeRightIndex, setActiveRightIndex] = useState<number | null>(null)

  // Simulation of active communication flows
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLeftIndex(Math.floor(Math.random() * sourceIcons.length))
      setActiveRightIndex(Math.floor(Math.random() * targetIcons.length))
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      // Flow diagram animation
      gsap.fromTo(
        '.flow-left',
        { x: -60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
        }
      )
      gsap.fromTo(
        '.flow-center',
        { scale: 0, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.6, delay: 0.3, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
        }
      )
      gsap.fromTo(
        '.flow-right',
        { x: 60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, delay: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
        }
      )

      // Phase cards stagger
      gsap.fromTo(
        '.phase-card',
        { y: 60, opacity: 0, scale: 0.92 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.phase-cards-container', start: 'top 80%', toggleActions: 'play none none none' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleCardHover = useCallback((index: number | null) => {
    setHoveredCard(index)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="section-ink py-32 relative overflow-hidden"
    >
      {/* Background noise */}
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-6"
          >
            Platform Architecture
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="heading-display text-[clamp(36px,5vw,72px)] heading-gradient"
          >
            From raw data to{' '}
            <br className="hidden sm:block" />
            <em>autonomous</em> operations.
          </motion.h2>
        </div>

        {/* ── Flow Diagram ──────────────────── */}
        <div className="relative mb-24">
          {/* Status bar */}
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="font-mono text-[10px] text-white/20">
              <span className="text-[var(--ember)]">&gt;</span> PEYS INTEGRATION PIPELINE
            </div>
            <div className="font-mono text-[10px] text-white/20">
              STATUS: <span className="text-green-400/60 font-medium">ONLINE</span>
            </div>
          </div>

          <div className="rounded-3xl border border-white/[0.06] bg-white/[0.02] p-8 sm:p-12 relative overflow-hidden backdrop-blur-md">
            {/* Subtle grid bg */}
            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-0 relative">
              
              {/* Left Pill: Resources */}
              <div className="flow-left w-full sm:flex-1 max-w-[280px] z-10">
                <div className="rounded-[32px] border border-white/[0.08] bg-white/[0.02] p-5 relative overflow-hidden backdrop-blur-xl">
                  {/* Inner grid */}
                  <div className="grid grid-cols-4 gap-2 bg-[#080808]/80 border border-white/[0.05] p-4 rounded-[24px]">
                    {sourceIcons.map((item, idx) => {
                      const Icon = item.Icon
                      const isActive = activeLeftIndex === idx
                      return (
                        <div
                          key={idx}
                          className={`aspect-square rounded-xl flex items-center justify-center border transition-all duration-500 relative group/icon ${
                            isActive
                              ? 'border-blue-500/30 bg-blue-500/[0.06] shadow-[0_0_12px_rgba(59,130,246,0.2)]'
                              : 'border-white/[0.03] bg-white/[0.01]'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 sm:w-5 h-5 transition-colors duration-500 ${
                              isActive ? 'text-blue-400' : 'text-white/20 group-hover/icon:text-white/40'
                            }`}
                          />
                          {/* Tooltip */}
                          <div className="absolute bottom-full mb-1.5 opacity-0 pointer-events-none group-hover/icon:opacity-100 transition-opacity bg-black/95 border border-white/10 px-2 py-0.5 rounded text-[8px] font-mono text-white/70 uppercase tracking-wider whitespace-nowrap z-30 shadow-xl">
                            {item.label}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <div className="text-center mt-3">
                    <span className="text-[9px] font-semibold text-white/25 tracking-[0.15em] uppercase">
                      Resources & Data
                    </span>
                  </div>
                </div>
              </div>

              {/* Connection Left */}
              <div className="hidden sm:flex items-center justify-center w-16 shrink-0 h-24">
                <SingleConnection />
              </div>

              {/* Center Diamond: PEYS Logo Hub */}
              <div className="flow-center shrink-0 mx-2 sm:mx-0 z-20">
                <div className="w-20 h-20 rotate-45 rounded-2xl border border-white/[0.12] bg-[#0c0c0c] flex items-center justify-center relative shadow-[0_0_40px_rgba(232,87,42,0.15)]">
                  {/* Un-rotated brand logo container */}
                  <div className="-rotate-45 flex items-center justify-center relative z-10 w-9 h-9">
                    <Image
                      src="/peys-logo.svg"
                      alt="PEYS Logo"
                      width={36}
                      height={36}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {/* Pulse rings */}
                  <div className="absolute inset-[-8px] rounded-[22px] border border-orange-500/20 animate-pulse-very-slow pointer-events-none" />
                  <div className="absolute inset-[-16px] rounded-[28px] border border-white/[0.04] animate-pulse-very-slow-reverse pointer-events-none" />
                </div>
              </div>

              {/* Connection Right */}
              <div className="hidden sm:flex items-center justify-center w-16 shrink-0 h-24">
                <BranchingConnection />
              </div>

              {/* Right Pill: AI Agents */}
              <div className="flow-right w-full sm:flex-1 max-w-[280px] z-10">
                <div className="rounded-[32px] border border-white/[0.08] bg-white/[0.02] p-5 relative overflow-hidden backdrop-blur-xl">
                  {/* Inner grid */}
                  <div className="grid grid-cols-4 gap-2 bg-[#080808]/80 border border-white/[0.05] p-4 rounded-[24px]">
                    {targetIcons.map((item, idx) => {
                      const Icon = item.Icon
                      const isActive = activeRightIndex === idx
                      return (
                        <div
                          key={idx}
                          className={`aspect-square rounded-xl flex items-center justify-center border transition-all duration-500 relative group/icon ${
                            isActive
                              ? 'border-emerald-500/30 bg-emerald-500/[0.06] shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                              : 'border-white/[0.03] bg-white/[0.01]'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 sm:w-5 h-5 transition-colors duration-500 ${
                              isActive ? 'text-emerald-400' : 'text-white/20 group-hover/icon:text-white/40'
                            }`}
                          />
                          {/* Tooltip */}
                          <div className="absolute bottom-full mb-1.5 opacity-0 pointer-events-none group-hover/icon:opacity-100 transition-opacity bg-black/95 border border-white/10 px-2 py-0.5 rounded text-[8px] font-mono text-white/70 uppercase tracking-wider whitespace-nowrap z-30 shadow-xl">
                            {item.label}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <div className="text-center mt-3">
                    <span className="text-[9px] font-semibold text-white/25 tracking-[0.15em] uppercase">
                      PEYS Systems
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom status */}
            <div className="flex items-center justify-between mt-8 px-2">
              <div className="font-mono text-[9px] text-white/15 uppercase tracking-wider">
                FIG.4 _ORCHESTRATOR
              </div>
              <div className="font-mono text-[9px] text-white/15 uppercase tracking-wider">
                LATENCY: <span className="text-white/25">12ms</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Phase Cards ──────────────────── */}
        <div className="phase-cards-container grid md:grid-cols-3 gap-6">
          {phases.map((phase, i) => (
            <div
              key={phase.label}
              className="phase-card group cursor-default"
              onMouseEnter={() => handleCardHover(i)}
              onMouseLeave={() => handleCardHover(null)}
            >
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden hover:border-white/[0.12] transition-all duration-500 hover:shadow-[0_16px_60px_rgba(0,0,0,0.5)] h-full flex flex-col justify-between">
                {/* Terminal header */}
                <div className="px-6 pt-6 pb-4 border-b border-white/[0.03] bg-white/[0.01]">
                  <Typewriter
                    lines={phase.terminalLines}
                    speed={30}
                    startDelay={600 + i * 500}
                    active={isInView}
                  />
                </div>

                {/* Dot grid visualization */}
                <div className="px-6 py-8 flex items-center justify-center relative flex-1 min-h-[160px]">
                  {/* Circle outline */}
                  <div className="relative">
                    <div
                      className="absolute inset-[-24px] rounded-full border border-white/[0.05] group-hover:border-white/[0.08] transition-all duration-500"
                      style={{
                        boxShadow: hoveredCard === i ? `0 0 40px ${phase.dotColorGlow}` : 'none',
                      }}
                    />
                    <div className="relative z-10 p-1">
                      <AnimatedDotGrid
                        rows={7}
                        cols={7}
                        activeColor={phase.dotColor}
                        activeFraction={hoveredCard === i ? 0.35 : 0.12}
                        speed={hoveredCard === i ? 800 : 2200}
                      />
                    </div>
                  </div>

                  {/* Ambient glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at center, ${phase.dotColorGlow}, transparent 65%)`,
                    }}
                  />
                </div>

                {/* Label */}
                <div className="px-6 pb-6 border-t border-white/[0.02] pt-5">
                  <div
                    className="text-base font-semibold text-white/80 mb-2 group-hover:text-white transition-colors"
                    style={{ fontFamily: 'var(--font-inter-tight)' }}
                  >
                    {phase.label}
                  </div>
                  <p className="text-xs text-white/30 leading-relaxed group-hover:text-white/45 transition-colors duration-300">
                    {phase.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
