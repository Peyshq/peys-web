'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const views = [
  {
    id: 'workflow',
    label: 'Workflow Builder',
    description: 'Design, test, and deploy automation workflows visually.',
  },
  {
    id: 'monitoring',
    label: 'AI Monitoring',
    description: 'Track every agent action, decision, and performance metric in real time.',
  },
  {
    id: 'analytics',
    label: 'Team Analytics',
    description: 'Measure team efficiency and automation coverage across departments.',
  },
  {
    id: 'reporting',
    label: 'Business Reporting',
    description: 'Centralized reports generated automatically on any cadence.',
  },
]

function WorkflowView() {
  return (
    <div className="p-5 h-full">
      <div className="flex flex-col gap-3">
        <div className="text-[11px] text-white/35 font-medium uppercase tracking-wider mb-1">
          Lead Onboarding Flow
        </div>
        {[
          { label: 'Trigger: New lead form', type: 'trigger' },
          { label: 'Enrich: Clearbit lookup', type: 'action' },
          { label: 'Condition: ICP score ≥ 75', type: 'condition' },
          { label: 'Agent: Qualify & score', type: 'agent' },
          { label: 'Action: Route to sales rep', type: 'action' },
          { label: 'Notify: Slack message', type: 'notify' },
        ].map((node, i) => (
          <div key={i} className="flex items-center gap-3 group">
            <div className="relative w-3 h-3 rounded-sm bg-white/10 border border-white/10 shrink-0" />
            <div className="flex-1 px-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.07] flex items-center justify-between">
              <span className="text-xs text-white/60">{node.label}</span>
              <span className="text-[9px] font-medium text-white/25 uppercase tracking-wider">{node.type}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MonitoringView() {
  return (
    <div className="p-5 h-full space-y-4">
      <div className="text-[11px] text-white/35 font-medium uppercase tracking-wider">
        Active Agent Monitor
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[
          { name: 'Support Agent v2', status: 'Active', load: 72 },
          { name: 'Lead Qualifier', status: 'Active', load: 45 },
          { name: 'CRM Sync Agent', status: 'Active', load: 30 },
          { name: 'Report Builder', status: 'Idle', load: 0 },
        ].map((agent, i) => (
          <div key={i} className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-medium text-white/70 truncate">{agent.name}</span>
              <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full ${agent.status === 'Active' ? 'bg-white/[0.08] text-white/50' : 'bg-white/[0.04] text-white/25'}`}>
                {agent.status}
              </span>
            </div>
            <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-[var(--indigo)] to-[var(--violet-bright)]" style={{ width: `${agent.load}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3">
        <div className="text-[10px] text-white/35 mb-2">Recent Events</div>
        {[
          'Lead qualified → routed to Sarah M.',
          'Support ticket #3841 resolved autonomously',
          'CRM sync: 48 records updated',
          'Anomaly detected: response time spike',
        ].map((event, i) => (
          <div key={i} className="flex items-center gap-2 py-1 border-b border-white/[0.04] last:border-0">
            <span className="w-1 h-1 rounded-full bg-white/30 shrink-0" />
            <span className="text-[11px] text-white/45">{event}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AnalyticsView() {
  const bars = [85, 70, 92, 65, 88, 78, 95]
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  return (
    <div className="p-5 h-full space-y-4">
      <div className="text-[11px] text-white/35 font-medium uppercase tracking-wider">
        Team Efficiency — This Week
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Tasks automated', val: '1,247' },
          { label: 'Hours saved', val: '312' },
          { label: 'Error rate', val: '0.3%' },
        ].map((s, i) => (
          <div key={i} className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3 text-center">
            <div className="text-lg font-bold text-white" style={{ fontFamily: 'var(--font-inter-tight)' }}>{s.val}</div>
            <div className="text-[10px] text-white/30 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4">
        <div className="text-[10px] text-white/35 mb-3">Automation Volume</div>
        <div className="flex items-end gap-2 h-20">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-sm bg-gradient-to-t from-[var(--indigo)]/50 to-[var(--violet-bright)]/70 hover:from-[var(--indigo)]/70 hover:to-[var(--violet-bright)] transition-colors"
                style={{ height: `${h}%` }}
              />
              <span className="text-[9px] text-white/25">{days[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ReportingView() {
  return (
    <div className="p-5 h-full space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-[11px] text-white/35 font-medium uppercase tracking-wider">
          Weekly Executive Report
        </div>
        <span className="text-[10px] text-white/25 bg-white/[0.04] px-2 py-0.5 rounded-full border border-white/[0.06]">
          Auto-generated
        </span>
      </div>
      {[
        { section: 'Operations Summary', lines: ['All 4 agents operational', '99.8% uptime this week', '3,420 tasks completed'] },
        { section: 'Revenue Impact', lines: ['$48,200 estimated savings', '127 leads qualified', '23 deals advanced'] },
        { section: 'Alerts & Actions', lines: ['2 workflows updated', '1 escalation handled', 'Next review: Monday'] },
      ].map((block, i) => (
        <div key={i} className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3">
          <div className="text-[10px] font-semibold text-white/50 mb-2" style={{ fontFamily: 'var(--font-inter-tight)' }}>
            {block.section}
          </div>
          {block.lines.map((line, j) => (
            <div key={j} className="flex items-center gap-2 py-0.5">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/20 shrink-0">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="text-xs text-white/40">{line}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

const viewComponents: Record<string, React.FC> = {
  workflow: WorkflowView,
  monitoring: MonitoringView,
  analytics: AnalyticsView,
  reporting: ReportingView,
}

export function DashboardShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [activeView, setActiveView] = useState('workflow')

  const ActiveComponent = viewComponents[activeView]

  return (
    <section ref={ref} className="section-ink py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-4"
          >
            Platform
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="heading-display heading-aurora text-[clamp(36px,5vw,68px)]"
          >
            Everything you need to{' '}
            <br className="hidden sm:block" />
            run <em>autonomous</em> operations.
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-white/[0.08] bg-white/[0.03] overflow-hidden shadow-[0_16px_80px_rgba(0,0,0,0.4)]"
        >
          {/* Window chrome */}
          <div className="flex items-center gap-4 px-5 py-3.5 border-b border-white/[0.06]">
            <div className="flex gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
            </div>
            <div className="flex gap-1 ml-2 overflow-x-auto">
              {views.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setActiveView(v.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    activeView === v.id
                      ? 'bg-[var(--indigo-soft)] text-[var(--indigo-bright)] border border-[var(--indigo)]/30'
                      : 'text-white/35 hover:text-white/65'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* View description */}
          <div className="px-5 py-2.5 bg-white/[0.02] border-b border-white/[0.04]">
            <p className="text-xs text-white/30">
              {views.find((v) => v.id === activeView)?.description}
            </p>
          </div>

          {/* Dashboard content */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <ActiveComponent />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
