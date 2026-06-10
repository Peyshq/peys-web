'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const techStack = [
  'Claude', 'OpenAI', 'AWS', 'Bedrock', 'n8n',
  'Supabase', 'PostgreSQL', 'Docker', 'Vercel', 'LangChain',
  'Next.js', 'Python', 'TypeScript', 'React',
]

export function Trust() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <section ref={ref} className="section-ink py-12 relative overflow-hidden">
      {/* Section dividers */}
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="absolute bottom-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-6"
        >
          <span className="section-label">
            Built with
          </span>
        </motion.div>

        {/* Infinite marquee */}
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-track flex items-center gap-10 w-max">
            {[...techStack, ...techStack].map((tech, i) => (
              <span
                key={i}
                className="text-[13px] font-medium text-white/12 hover:text-white/35 transition-colors duration-300 cursor-default whitespace-nowrap"
                style={{ fontFamily: 'var(--font-inter-tight)' }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
