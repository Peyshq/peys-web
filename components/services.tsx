'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Terminal as TerminalIcon,
  Cpu,
  Database,
  Sparkles,
  Mail,
  ArrowRight,
  ChevronRight,
  LineChart as ChartIcon,
  TrendingUp,
  UserCheck,
  RefreshCw,
  FileCode,
  MessageCircle
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── 1. Live Terminal Simulator ────────────────── */
function AgentTerminal() {
  const [logs, setLogs] = useState<string[]>([])
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    '» [AGENT] Listening for incoming tickets...',
    '» [EMAIL] Received ticket #3089: "Setup API sync error"',
    '» [KNOWLEDGE] Searching vector database... MATCH FOUND (98%)',
    '» [AGENT] Parsing knowledge base article KB-902',
    '» [LOGIC] Checking CRM: Tier 1 Enterprise customer',
    '» [AGENT] Writing custom sync patch...',
    '» [ACTION] Testing endpoint: https://api.peys.io/sync',
    '» [SYSTEM] Test passed. Latency 14ms.',
    '» [SEND] Replied to customer with custom patch solution',
    '» [STATUS] Ticket resolved in 420ms.'
  ]

  useEffect(() => {
    let isCancelled = false
    const run = async () => {
      // Clear logs
      setLogs([])
      await new Promise((resolve) => setTimeout(resolve, 600))
      if (isCancelled) return

      for (let i = 0; i < steps.length; i++) {
        setCurrentStep(i)
        setLogs((prev) => [...prev, steps[i]])
        await new Promise((resolve) => setTimeout(resolve, 1500))
        if (isCancelled) return
      }

      // Loop after delay
      await new Promise((resolve) => setTimeout(resolve, 3000))
      if (!isCancelled) run()
    }

    run()
    return () => {
      isCancelled = true
    }
  }, [])

  return (
    <div className="w-full h-full bg-[#080808]/90 rounded-2xl border border-white/[0.06] overflow-hidden flex flex-col font-mono text-[10px] leading-relaxed shadow-2xl relative">
      {/* Chrome header */}
      <div className="flex items-center gap-1.5 px-4 py-2 border-b border-white/[0.04] bg-[#0c0c0e]">
        <div className="w-2 h-2 rounded-full bg-red-500/40" />
        <div className="w-2 h-2 rounded-full bg-yellow-500/40" />
        <div className="w-2 h-2 rounded-full bg-green-500/40" />
        <span className="text-[9px] text-white/20 ml-2">peys-agent-daemon.sh</span>
      </div>
      {/* Console output */}
      <div className="p-4 flex-1 overflow-y-auto space-y-2 h-[180px]">
        {logs.map((log, idx) => (
          <div
            key={idx}
            className={`transition-all duration-300 ${
              idx === currentStep ? 'text-blue-400 font-semibold shadow-inner' : 'text-white/40'
            }`}
          >
            {log}
          </div>
        ))}
        <div className="inline-block w-1 h-3 bg-blue-400/80 animate-pulse ml-0.5" />
      </div>
    </div>
  )
}

/* ── 2. Workflow Nodes Visual ──────────────────── */
function WorkflowNodes() {
  return (
    <div className="w-full h-[240px] relative flex flex-col items-center justify-between py-6 px-4">
      {/* Connector lines SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 200 240" fill="none">
        <path d="M 100 40 L 100 200" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
        {/* Animated flow dots */}
        <circle r="3" fill="#828fff">
          <animateMotion dur="2.2s" repeatCount="indefinite" path="M 100 40 L 100 200" />
        </circle>
        <circle r="3" fill="#828fff">
          <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite" path="M 100 40 L 100 200" />
        </circle>
      </svg>

      {/* Node 1: Trigger */}
      <div className="w-12 h-12 rounded-2xl border border-white/[0.08] bg-white/[0.02] flex items-center justify-center relative z-10 backdrop-blur-xl group-hover:border-blue-500/30 group-hover:bg-blue-500/[0.04] transition-all duration-300">
        <Mail className="w-5 h-5 text-blue-400" />
        <div className="absolute top-1/2 left-[calc(100%+12px)] -translate-y-1/2 whitespace-nowrap bg-black/85 border border-white/10 px-2 py-0.5 rounded text-[8px] font-mono text-white/50 uppercase tracking-wider">
          Trigger: Email
        </div>
      </div>

      {/* Node 2: Classifier */}
      <div className="w-12 h-12 rounded-2xl border border-white/[0.08] bg-white/[0.02] flex items-center justify-center relative z-10 backdrop-blur-xl group-hover:border-[var(--ember)]/30 group-hover:bg-[var(--ember)]/[0.04] transition-all duration-300">
        <Sparkles className="w-5 h-5 text-[var(--ember)] animate-pulse" />
        <div className="absolute top-1/2 left-[calc(100%+12px)] -translate-y-1/2 whitespace-nowrap bg-black/85 border border-white/10 px-2 py-0.5 rounded text-[8px] font-mono text-white/50 uppercase tracking-wider">
          AI Classifier
        </div>
      </div>

      {/* Node 3: Action */}
      <div className="w-12 h-12 rounded-2xl border border-white/[0.08] bg-white/[0.02] flex items-center justify-center relative z-10 backdrop-blur-xl group-hover:border-emerald-500/30 group-hover:bg-emerald-500/[0.04] transition-all duration-300">
        <MessageCircle className="w-5 h-5 text-emerald-400" />
        <div className="absolute top-1/2 left-[calc(100%+12px)] -translate-y-1/2 whitespace-nowrap bg-black/85 border border-white/10 px-2 py-0.5 rounded text-[8px] font-mono text-white/50 uppercase tracking-wider">
          Slack Notification
        </div>
      </div>
    </div>
  )
}

/* ── 3. Interactive SVG Chart ──────────────────── */
function AnalyticsChart() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const dataPoints = [
    { label: 'Q1', value: 30, valStr: '30%' },
    { label: 'Q2', value: 45, valStr: '45%' },
    { label: 'Q3', value: 72, valStr: '72%' },
    { label: 'Q4', value: 98, valStr: '98%' },
  ]

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const segmentWidth = rect.width / dataPoints.length
    const index = Math.min(Math.floor(x / segmentWidth), dataPoints.length - 1)
    setHoveredIndex(index)
  }

  const handleMouseLeave = () => {
    setHoveredIndex(null)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full h-full flex flex-col justify-between p-4 bg-[#080808]/70 border border-white/[0.06] rounded-2xl relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] text-white/30 uppercase tracking-wider font-mono">Automation Index</span>
        <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
      </div>

      {/* Metric display */}
      <div className="min-h-[48px] flex flex-col justify-end">
        <AnimatePresence mode="wait">
          <motion.div
            key={hoveredIndex !== null ? hoveredIndex : 'default'}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
          >
            <div className="text-3xl font-bold text-white leading-none tracking-tight">
              {hoveredIndex !== null ? dataPoints[hoveredIndex].valStr : '98.4%'}
            </div>
            <div className="text-[9px] text-white/20 mt-1 uppercase font-mono">
              {hoveredIndex !== null ? `Period: ${dataPoints[hoveredIndex].label}` : 'Current Accuracy Rate'}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mini SVG Chart */}
      <div className="relative w-full h-[60px] mt-4 flex items-end">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 160 60" preserveAspectRatio="none">
          {/* Grid lines */}
          <line x1="0" y1="20" x2="160" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <line x1="0" y1="40" x2="160" y2="40" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

          {/* Area fill */}
          <path
            d="M 0 60 L 0 42 C 40 35, 80 22, 120 18 L 160 5 L 160 60 Z"
            fill="url(#gradient-fill)"
            className="opacity-40"
          />

          {/* Line */}
          <path
            d="M 0 42 C 40 35, 80 22, 120 18 L 160 5"
            fill="none"
            stroke="#828fff"
            strokeWidth="2.5"
          />

          {/* Glowing markers */}
          <circle cx="0" cy="42" r="3.5" fill="#080808" stroke="#828fff" strokeWidth="1.5" />
          <circle cx="53.3" cy="36.5" r="3.5" fill="#080808" stroke="#828fff" strokeWidth="1.5" />
          <circle cx="106.6" cy="20.5" r="3.5" fill="#080808" stroke="#828fff" strokeWidth="1.5" />
          <circle cx="160" cy="5" r="4.5" fill="#080808" stroke="#828fff" strokeWidth="2.5" className="animate-pulse" />

          {/* Hover tracker line */}
          {hoveredIndex !== null && (
            <line
              x1={hoveredIndex * 53.3}
              y1="0"
              x2={hoveredIndex * 53.3}
              y2="60"
              stroke="rgba(255,255,255,0.15)"
              strokeDasharray="2,2"
              strokeWidth="1.5"
            />
          )}

          <defs>
            <linearGradient id="gradient-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#828fff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#828fff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}

/* ── 4. Lead Lifecycle Cards ──────────────────── */
function LeadLifecycle() {
  const [activeCard, setActiveCard] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % 3)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  const leads = [
    { id: '1', title: 'Elon Musk', source: 'Twitter Inbound', score: '99/100', status: 'Enriched' },
    { id: '2', title: 'Jensen Huang', source: 'Contact Form', score: '97/100', status: 'Enriched' },
    { id: '3', title: 'Sam Altman', source: 'Referral API', score: '94/100', status: 'Enriched' },
  ]

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-[#080808]/70 border border-white/[0.06] rounded-2xl relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] text-white/30 uppercase tracking-wider font-mono">Lead Lifecycles</span>
        <UserCheck className="w-3.5 h-3.5 text-blue-400" />
      </div>

      <div className="relative h-[84px] flex items-center justify-center">
        {leads.map((lead, idx) => {
          const offset = idx - activeCard
          const isVisible = idx === activeCard || (activeCard === 2 && idx === 0) || (activeCard === 0 && idx === 2) || offset === 1 || offset === -1
          
          return (
            <motion.div
              key={lead.id}
              initial={false}
              animate={{
                scale: idx === activeCard ? 1 : 0.9,
                y: idx === activeCard ? 0 : offset * 14,
                zIndex: idx === activeCard ? 2 : 1,
                opacity: idx === activeCard ? 1 : 0.35,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-full rounded-xl border border-white/[0.06] bg-[#0c0c0e]/95 p-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[9px] text-blue-400 font-bold font-mono">
                  {lead.title[0]}
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-white/80">{lead.title}</div>
                  <div className="text-[8px] text-white/20 font-mono">{lead.source}</div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-mono border border-emerald-500/20">
                  {lead.score}
                </span>
                <div className="text-[7px] text-white/10 uppercase tracking-wider mt-1">Lead Score</div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="flex items-center gap-1.5 text-[8px] font-mono text-white/20 mt-4 justify-center">
        <RefreshCw className="w-2.5 h-2.5 animate-spin-slow text-blue-400/50" />
        PIPELINE SYNCHRONIZED
      </div>
    </div>
  )
}

/* ── 5. Code Query Runner ────────────────────── */
function CodeQueryRunner() {
  const [isRunning, setIsRunning] = useState(false)
  const [isDone, setIsDone] = useState(false)

  const handleRun = () => {
    if (isRunning) return
    setIsRunning(true)
    setIsDone(false)
    setTimeout(() => {
      setIsRunning(false)
      setIsDone(true)
    }, 1800)
  }

  return (
    <div className="w-full h-full bg-[#080808]/90 border border-white/[0.06] rounded-2xl overflow-hidden flex flex-col font-mono text-[10px] leading-relaxed shadow-2xl relative">
      {/* Code Editor Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.04] bg-[#0c0c0e]">
        <div className="flex items-center gap-2">
          <FileCode className="w-3.5 h-3.5 text-violet-400/80" />
          <span className="text-[9px] text-white/30">vector-sync-scheduler.sql</span>
        </div>
        <button
          onClick={handleRun}
          disabled={isRunning}
          className={`px-3 py-1 rounded text-[9px] font-bold flex items-center gap-1 transition-all border ${
            isRunning
              ? 'border-white/10 text-white/30 bg-transparent cursor-not-allowed'
              : 'border-violet-500/30 text-violet-400 bg-violet-500/[0.04] hover:bg-violet-500/[0.08] hover:border-violet-500/50'
          }`}
        >
          {isRunning ? (
            <>
              <RefreshCw className="w-2.5 h-2.5 animate-spin" />
              Running...
            </>
          ) : (
            <>
              <ChevronRight className="w-2.5 h-2.5" />
              Run Query
            </>
          )}
        </button>
      </div>

      {/* Editor Content */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-4 h-[180px]">
        {/* Code view */}
        <pre className="text-white/45">
          <span className="text-violet-400 font-semibold">SELECT</span> p.email, a.summary{'\n'}
          <span className="text-violet-400 font-semibold">FROM</span> raw_leads p{'\n'}
          <span className="text-violet-400 font-semibold">JOIN</span> ai_analysis a <span className="text-violet-400 font-semibold">ON</span> p.id = a.lead_id{'\n'}
          <span className="text-violet-400 font-semibold">WHERE</span> a.score &gt; <span className="text-blue-400">0.92</span>;
        </pre>

        {/* Dynamic output console */}
        <div className="border-t border-white/[0.04] pt-3 flex flex-col justify-end min-h-[64px]">
          {isRunning && (
            <div className="text-blue-400 animate-pulse">
              &gt; EXECUTING QUERY... SCANNING 4,800 DB ROWS
            </div>
          )}
          {isDone && !isRunning && (
            <div className="text-emerald-400">
              &gt; SUCCESS: 142 MATCHING RECORDS SYNCHRONIZED TO PEYS VECTOR DB.{'\n'}
              &gt; METADATA INGESTION: COMPLETED IN 84MS.
            </div>
          )}
          {!isRunning && !isDone && (
            <div className="text-white/20">
              &gt; CLICK RUN QUERY TO EXECUTE THE VECTOR INDEX SYNCER.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Main Bento Grid Section ───────────────────── */
export function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  // Stagger reveal on grid render
  useEffect(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll('.bento-item')
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, gridRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-ink py-32 relative overflow-hidden"
    >
      {/* Background radial highlight + cool depth bloom */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-white/[0.01] blur-[140px] pointer-events-none" />
      <div className="absolute top-[20%] right-[4%] w-[420px] h-[420px] rounded-full glow-violet blur-[120px] pointer-events-none opacity-50" />
      <div className="absolute bottom-[12%] left-[2%] w-[360px] h-[360px] rounded-full glow-ember blur-[120px] pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20" ref={headingRef}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-6"
          >
            Capabilities
          </motion.p>

          <h2 className="heading-display heading-aurora text-[clamp(44px,7vw,100px)] leading-[0.95] inline-flex flex-wrap justify-center gap-x-[0.3em]">
            Systems, not <em>tools</em>.
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-base sm:text-lg text-white/25 font-light leading-relaxed mt-6 max-w-lg mx-auto"
          >
            High-performance AI automation blueprints custom engineered to scale your operational throughput.
          </motion.p>
        </div>

        {/* ── Bento Grid Layout ── */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto"
        >
          {/* Card 1: Autonomous AI Agents (Wide, 2 cols) */}
          <div className="bento-item md:col-span-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 sm:p-8 flex flex-col md:flex-row gap-6 justify-between items-stretch hover:border-white/[0.1] transition-all duration-500 group overflow-hidden">
            <div className="flex-1 flex flex-col justify-between pr-2">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="text-[10px] font-semibold text-blue-400 tracking-[0.15em] uppercase">
                    Autonomous
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  Autonomous Agents
                </h3>
                <p className="text-sm text-white/35 font-light leading-relaxed max-w-md">
                  AI worker modules designed to operate 24/7. They consume inbox tickets, run reasoning logic, make Decisions, and sync database records automatically.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-1.5 text-xs text-white/20 hover:text-white/40 font-medium transition-colors cursor-pointer group/link">
                Explore Workflows
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
              </div>
            </div>

            <div className="w-full md:w-[280px] shrink-0">
              <AgentTerminal />
            </div>
          </div>

          {/* Card 2: Workflow Automation (Tall, 1 col, 2 rows) */}
          <div className="bento-item md:row-span-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 sm:p-8 flex flex-col justify-between hover:border-white/[0.1] transition-all duration-500 group overflow-hidden">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[var(--ember)]/10 border border-[var(--ember)]/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[var(--ember)]" />
                </div>
                <span className="text-[10px] font-semibold text-[var(--ember)] tracking-[0.15em] uppercase">
                  Connected
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                Workflow Automation
              </h3>
              <p className="text-sm text-white/35 font-light leading-relaxed">
                Connect your business apps into unified pipelines. We map rules, filter data, configure conditions, and execute multi-app routing seamlessly.
              </p>
            </div>

            <WorkflowNodes />

            <div className="mt-6 flex items-center gap-1.5 text-xs text-white/20 hover:text-white/40 font-medium transition-colors cursor-pointer group/link">
              View Integrations
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
            </div>
          </div>

          {/* Card 3: Internal Dashboards (Single, 1 col) */}
          <div className="bento-item rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 sm:p-8 flex flex-col justify-between hover:border-white/[0.1] transition-all duration-500 group overflow-hidden min-h-[300px]">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <ChartIcon className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-[10px] font-semibold text-emerald-400 tracking-[0.15em] uppercase">
                  Analytics
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                Internal Tools
              </h3>
            </div>

            <AnalyticsChart />
          </div>

          {/* Card 4: Sales & Outbound Sync (Single, 1 col) */}
          <div className="bento-item rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 sm:p-8 flex flex-col justify-between hover:border-white/[0.1] transition-all duration-500 group overflow-hidden min-h-[300px]">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <UserCheck className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-[10px] font-semibold text-blue-400 tracking-[0.15em] uppercase">
                  Revenue
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                Outbound Operations
              </h3>
            </div>

            <LeadLifecycle />
          </div>

          {/* Card 5: Data Engine / Vector Database (Wide, 2 cols) */}
          <div className="bento-item md:col-span-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 sm:p-8 flex flex-col md:flex-row gap-6 justify-between items-stretch hover:border-white/[0.1] transition-all duration-500 group overflow-hidden">
            <div className="flex-1 flex flex-col justify-between pr-2">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                    <Database className="w-4 h-4 text-violet-400" />
                  </div>
                  <span className="text-[10px] font-semibold text-violet-400 tracking-[0.15em] uppercase">
                    Data Sync
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  Data Pipelines
                </h3>
                <p className="text-sm text-white/35 font-light leading-relaxed max-w-md">
                  Keep your customer and application databases synced in real-time. Schedule background syncs, generate vector embeddings on the fly, and query clean analytics data instantly.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-1.5 text-xs text-white/20 hover:text-white/40 font-medium transition-colors cursor-pointer group/link">
                Query Documentation
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
              </div>
            </div>

            <div className="w-full md:w-[280px] shrink-0">
              <CodeQueryRunner />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
