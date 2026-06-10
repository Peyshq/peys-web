'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'

export function FinalCTA() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="contact"
      ref={ref}
      className="section-ink py-20 sm:py-28"
    >
      {/* Section divider */}
      <div className="section-divider mb-20" />

      <div className="max-w-7xl mx-auto px-6">
        {/* CTA card — full dark, no cream wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl border border-white/[0.08] bg-white/[0.02] overflow-hidden conic-border"
          style={{
            padding: 'clamp(48px, 7vw, 120px) clamp(28px, 5vw, 80px)',
            minHeight: '400px',
          }}
        >
          {/* Decorative ember disc */}
          <div
            className="absolute top-12 right-12 w-36 h-36 rounded-full bg-[var(--ember)]/80 hidden sm:block blur-sm"
            aria-hidden="true"
          />
          <div
            className="absolute top-12 right-12 w-36 h-36 rounded-full bg-[var(--ember)]/20 hidden sm:block blur-[60px]"
            aria-hidden="true"
          />

          {/* Dot grid overlay */}
          <div
            className="absolute inset-0 dot-grid opacity-40 pointer-events-none"
            style={{
              maskImage: 'radial-gradient(circle at 80% 25%, #000 0%, transparent 65%)',
              WebkitMaskImage: 'radial-gradient(circle at 80% 25%, #000 0%, transparent 65%)',
            }}
          />

          {/* Content */}
          <div className="relative flex flex-col justify-between gap-14 min-h-[280px] z-10">
            {/* Top */}
            <div className="max-w-[55%] max-sm:max-w-full">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-[12px] text-white/40 font-medium mb-6 tracking-wide"
              >
                Now accepting new clients
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="heading-display text-[clamp(40px,6vw,88px)] heading-gradient"
              >
                Let&apos;s build <em>together</em>.
              </motion.h2>
            </div>

            {/* Bottom */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex items-end justify-between gap-12 flex-wrap"
            >
              <p className="text-base text-white/35 font-light leading-relaxed max-w-md">
                Let&apos;s identify the highest-impact automation opportunities inside your company and build systems that run your business.
              </p>
              <div className="flex gap-3 items-center flex-wrap">
                <Link
                  href="/contact"
                  className="group relative px-8 py-4 rounded-full bg-white text-[#060606] font-semibold text-[14px] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_40px_rgba(255,255,255,0.12)] hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Book Discovery Call
                    <svg width="14" height="14" viewBox="0 0 15 15" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5">
                      <path d="M3.5 7.5h8M8.5 4.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
                <a
                  href="mailto:support@peys.me"
                  className="px-8 py-4 rounded-full border border-white/[0.1] text-white/45 font-medium text-[14px] hover:bg-white/[0.03] hover:text-white/70 hover:border-white/[0.18] transition-all duration-300"
                >
                  support@peys.me
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
