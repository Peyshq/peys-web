'use client'

import { useRef, useEffect, useState } from 'react'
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
  BarChart,
  Search,
  Boxes,
  Radio,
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
  { Icon: Cpu, label: 'CAIS Core' },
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

/* ── Calm traveling-wave hook ──────────────────────
   Advances one index at a fixed cadence, producing a smooth,
   deterministic cascade instead of random flicker. */
function useTravelingIndex(length: number, interval: number, active: boolean) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!active) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % length)
    }, interval)
    return () => clearInterval(id)
  }, [length, interval, active])
  return index
}

/* ── Icon grid with a soft proximity wave ─────────── */
function IconGrid({
  icons,
  active,
  activeIndex,
  accent,
}: {
  icons: { Icon: typeof Database; label: string }[]
  active: boolean
  activeIndex: number
  accent: 'blue' | 'emerald'
}) {
  return (
    <div className="grid grid-cols-4 gap-2 bg-[#080808]/70 border border-white/[0.05] p-4 rounded-[24px]">
      {icons.map((item, idx) => {
        const Icon = item.Icon
        // distance along the wrap-around ring → smooth falloff
        const raw = Math.abs(idx - activeIndex)
        const dist = Math.min(raw, icons.length - raw)
        const lit = dist === 0
        const near = dist === 1
        const accentBorder =
          accent === 'blue' ? 'rgba(96,165,250,0.45)' : 'rgba(52,211,153,0.45)'
        const accentBg =
          accent === 'blue' ? 'rgba(96,165,250,0.10)' : 'rgba(52,211,153,0.10)'
        const accentGlow =
          accent === 'blue' ? 'rgba(96,165,250,0.35)' : 'rgba(52,211,153,0.35)'
        const accentText = accent === 'blue' ? 'text-blue-300' : 'text-emerald-300'
        return (
          <div
            key={idx}
            className="aspect-square rounded-xl flex items-center justify-center border relative group/icon transition-[background-color,border-color,box-shadow,transform] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              borderColor: lit
                ? accentBorder
                : near
                  ? 'rgba(255,255,255,0.08)'
                  : 'rgba(255,255,255,0.03)',
              backgroundColor: lit ? accentBg : 'rgba(255,255,255,0.01)',
              boxShadow: lit ? `0 0 16px ${accentGlow}` : 'none',
              transform: lit ? 'translateY(-1px)' : 'none',
            }}
          >
            <Icon
              className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-[600ms] ${lit
                  ? accentText
                  : near
                    ? 'text-white/35'
                    : 'text-white/20 group-hover/icon:text-white/40'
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
  )
}

/* ── Flowing connector — single line, Retool-style stream ── */
function StreamSingle() {
  return (
    <div className="relative w-16 h-24 flex items-center">
      <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 64 96" fill="none">
        <path d="M 0 48 L 64 48" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" />
        <path
          d="M 0 48 L 64 48"
          stroke="url(#stream-blue)"
          strokeWidth="2"
          strokeLinecap="round"
          className="flow-stream"
        />
        <defs>
          <linearGradient id="stream-blue" x1="0" y1="0" x2="64" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60a5fa" stopOpacity="0" />
            <stop offset="0.5" stopColor="#93c5fd" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

/* ── Flowing connector — branching out to agents ── */
function StreamBranch() {
  const paths = [
    'M 0 48 C 26 48 40 16 64 16',
    'M 0 48 L 64 48',
    'M 0 48 C 26 48 40 80 64 80',
  ]
  return (
    <div className="relative w-16 h-24 flex items-center">
      <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 64 96" fill="none">
        {paths.map((d, i) => (
          <path key={`base-${i}`} d={d} stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" />
        ))}
        {paths.map((d, i) => (
          <path
            key={`stream-${i}`}
            d={d}
            stroke="url(#stream-emerald)"
            strokeWidth="2"
            strokeLinecap="round"
            className="flow-stream"
            style={{ animationDelay: `${i * 0.55}s` }}
          />
        ))}
        <defs>
          <linearGradient id="stream-emerald" x1="0" y1="0" x2="64" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#34d399" stopOpacity="0" />
            <stop offset="0.5" stopColor="#6ee7b7" />
            <stop offset="1" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   PHASE CARD VISUALS — purpose-built, smooth, looping
   ═══════════════════════════════════════════════════ */

/* Discover — a radar sweep over scattered nodes */
function DiscoverVisual({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className="w-32 h-32 overflow-visible">
      <defs>
        <radialGradient id="radar-grad">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="radar-arm" x1="60" y1="60" x2="60" y2="8" gradientUnits="userSpaceOnUse">
          <stop stopColor="#93c5fd" stopOpacity="0.9" />
          <stop offset="1" stopColor="#93c5fd" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[18, 34, 50].map((r) => (
        <circle key={r} cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      ))}
      <line x1="60" y1="10" x2="60" y2="110" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <line x1="10" y1="60" x2="110" y2="60" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      {/* scattered nodes */}
      {[
        [80, 42], [44, 38], [72, 80], [38, 74], [90, 64], [54, 92],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.5" fill="#60a5fa" opacity={0.55}>
          {active && (
            <animate
              attributeName="opacity"
              values="0.2;0.85;0.2"
              dur="2.4s"
              begin={`${i * 0.4}s`}
              repeatCount="indefinite"
            />
          )}
        </circle>
      ))}
      {/* sweeping arm */}
      <g className={active ? 'radar-sweep' : ''} style={{ transformOrigin: '60px 60px' }}>
        <path d="M 60 60 L 60 8 A 52 52 0 0 1 96 24 Z" fill="url(#radar-grad)" />
        <line x1="60" y1="60" x2="60" y2="8" stroke="url(#radar-arm)" strokeWidth="2" />
      </g>
      <circle cx="60" cy="60" r="3.5" fill="#93c5fd" />
    </svg>
  )
}

/* Build — stacked progress bars filling smoothly */
function BuildVisual({ active }: { active: boolean }) {
  const bars = [0, 1, 2, 3]
  return (
    <div className="w-36 flex flex-col gap-2.5">
      {bars.map((b) => (
        <div key={b} className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--violet)]/70 shrink-0" />
          <div className="flex-1 h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
            <div
              className={`h-full rounded-full ${active ? 'build-fill' : ''}`}
              style={{
                background: 'linear-gradient(90deg, var(--violet), var(--violet-bright))',
                animationDelay: `${b * 0.45}s`,
                transform: active ? undefined : 'scaleX(0)',
                transformOrigin: 'left center',
              }}
            />
          </div>
        </div>
      ))}
      <div className="flex items-center gap-1.5 mt-1 font-mono text-[9px] text-white/30 uppercase tracking-wider">
        <Boxes className="w-3 h-3 text-[var(--violet)]" />
        compiling agents
      </div>
    </div>
  )
}

/* Deploy — broadcast rings emanating from a live core */
function DeployVisual({ active }: { active: boolean }) {
  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      {[0, 1, 2].map((r) => (
        <span
          key={r}
          className={`absolute w-28 h-28 rounded-full border border-emerald-400/40 ${active ? 'deploy-ring' : ''}`}
          style={{ animationDelay: `${r * 1}s` }}
        />
      ))}
      <div className="relative z-10 w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center shadow-[0_0_28px_rgba(52,211,153,0.25)]">
        <Radio className="w-5 h-5 text-emerald-300" />
      </div>
      <div className="absolute bottom-0 flex items-center gap-1.5 font-mono text-[9px] text-emerald-300/70 uppercase tracking-wider">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        live in production
      </div>
    </div>
  )
}

/* ── Phase Card Configs ────────────────────────── */
const phases = [
  {
    label: 'Discover',
    step: '01',
    icon: Search,
    description: 'We scan your entire operation to map automation opportunities.',
    accent: '#60a5fa',
    Visual: DiscoverVisual,
  },
  {
    label: 'Build',
    step: '02',
    icon: Boxes,
    description: 'Custom AI systems engineered to your exact business logic.',
    accent: '#8b5cf6',
    Visual: BuildVisual,
  },
  {
    label: 'Deploy',
    step: '03',
    icon: Radio,
    description: 'From staging to production with zero disruption, monitored 24/7.',
    accent: '#34d399',
    Visual: DeployVisual,
  },
]

/* ── Main Section Component ────────────────────── */
export function PlatformVisual() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const leftIndex = useTravelingIndex(sourceIcons.length, 700, isInView)
  // offset the right grid so the two waves feel connected, not synced
  const rightIndexRaw = useTravelingIndex(targetIcons.length, 900, isInView)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.flow-left',
        { x: -50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
        }
      )
      gsap.fromTo(
        '.flow-center',
        { scale: 0.4, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.9, delay: 0.25, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
        }
      )
      gsap.fromTo(
        '.flow-right',
        { x: 50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, delay: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
        }
      )
      gsap.fromTo(
        '.phase-card',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.14, ease: 'power3.out',
          scrollTrigger: { trigger: '.phase-cards-container', start: 'top 82%', toggleActions: 'play none none none' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="section-ink py-32 relative overflow-hidden"
    >
      {/* Ambient depth */}
      <div className="noise-overlay absolute inset-0 pointer-events-none" />
      <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[680px] h-[420px] rounded-full glow-violet blur-[140px] opacity-40 pointer-events-none" />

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
            className="heading-display heading-aurora text-[clamp(36px,5vw,72px)]"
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
                  <IconGrid icons={sourceIcons} active={isInView} activeIndex={leftIndex} accent="blue" />
                  <div className="text-center mt-3">
                    <span className="text-[9px] font-semibold text-white/25 tracking-[0.15em] uppercase">
                      Resources &amp; Data
                    </span>
                  </div>
                </div>
              </div>

              {/* Connection Left */}
              <div className="hidden sm:flex items-center justify-center w-16 shrink-0 h-24">
                <StreamSingle />
              </div>

              {/* Center Diamond: Peys Logo Hub */}
              <div className="flow-center shrink-0 mx-2 sm:mx-0 z-20">
                <div className="w-20 h-20 hub-breathe rounded-2xl border border-white/[0.12] bg-[#0c0c0c] flex items-center justify-center relative">
                  <div className="-rotate-45 flex items-center justify-center relative z-10 w-9 h-9">
                    <Image
                      src="/brand_assets/brand_logo.svg"
                      alt="Peys Logo"
                      width={36}
                      height={36}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="absolute inset-[-8px] rounded-[22px] border border-orange-500/20 animate-pulse-very-slow pointer-events-none" />
                  <div className="absolute inset-[-16px] rounded-[28px] border border-white/[0.04] animate-pulse-very-slow-reverse pointer-events-none" />
                </div>
              </div>

              {/* Connection Right */}
              <div className="hidden sm:flex items-center justify-center w-16 shrink-0 h-24">
                <StreamBranch />
              </div>

              {/* Right Pill: AI Agents */}
              <div className="flow-right w-full sm:flex-1 max-w-[280px] z-10">
                <div className="rounded-[32px] border border-white/[0.08] bg-white/[0.02] p-5 relative overflow-hidden backdrop-blur-xl">
                  <IconGrid icons={targetIcons} active={isInView} activeIndex={rightIndexRaw} accent="emerald" />
                  <div className="text-center mt-3">
                    <span className="text-[9px] font-semibold text-white/25 tracking-[0.15em] uppercase">
                      Peys Systems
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
          {phases.map((phase) => {
            const StepIcon = phase.icon
            const Visual = phase.Visual
            return (
              <div key={phase.label} className="phase-card group cursor-default">
                <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden hover:border-white/[0.12] transition-all duration-500 hover:shadow-[0_16px_60px_rgba(0,0,0,0.5)] h-full flex flex-col">
                  {/* top hairline accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-px opacity-60"
                    style={{ background: `linear-gradient(90deg, transparent, ${phase.accent}66, transparent)` }}
                  />

                  {/* Header row */}
                  <div className="flex items-center justify-between px-6 pt-6">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center border"
                        style={{
                          borderColor: `${phase.accent}33`,
                          backgroundColor: `${phase.accent}14`,
                        }}
                      >
                        <StepIcon className="w-4 h-4" style={{ color: phase.accent }} />
                      </div>
                      <span
                        className="text-base font-semibold text-white/85"
                        style={{ fontFamily: 'var(--font-inter-tight)' }}
                      >
                        {phase.label}
                      </span>
                    </div>
                    <span
                      className="font-mono text-[11px] font-medium"
                      style={{ color: `${phase.accent}99` }}
                    >
                      {phase.step}
                    </span>
                  </div>

                  {/* Visual */}
                  <div className="px-6 py-8 flex items-center justify-center relative flex-1 min-h-[180px]">
                    <div
                      className="absolute inset-x-8 inset-y-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-2xl"
                      style={{ background: `radial-gradient(circle at center, ${phase.accent}22, transparent 70%)` }}
                    />
                    <div className="relative z-10">
                      <Visual active={isInView} />
                    </div>
                  </div>

                  {/* Footer copy */}
                  <div className="px-6 pb-6 border-t border-white/[0.04] pt-5">
                    <p className="text-xs text-white/35 leading-relaxed group-hover:text-white/50 transition-colors duration-300">
                      {phase.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
