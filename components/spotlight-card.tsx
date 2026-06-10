'use client'

import { useRef, type ReactNode, type CSSProperties } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  topRim?: boolean
}

export function SpotlightCard({
  children,
  className = '',
  style,
  topRim = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      style={style}
      className={`spotlight-card ${topRim ? 'top-rim' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
