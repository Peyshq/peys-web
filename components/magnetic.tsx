'use client'

import { useRef, type ReactNode } from 'react'
import Link from 'next/link'

type MagneticProps = {
  children: ReactNode
  href?: string
  onClick?: (e: React.MouseEvent<HTMLElement>) => void
  className?: string
  strength?: number
  external?: boolean
}

/**
 * Magnetic wrapper — the element eases toward the cursor on hover and
 * exposes --bx/--by so a `.btn-glow` child can light up under the pointer.
 * No-ops on touch / reduced-motion (pointer events simply won't fire the pull
 * meaningfully, and transforms reset on leave).
 */
export function Magnetic({
  children,
  href,
  onClick,
  className = '',
  strength = 0.4,
  external = false,
}: MagneticProps) {
  const ref = useRef<HTMLElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const relX = e.clientX - rect.left
    const relY = e.clientY - rect.top
    const x = (relX - rect.width / 2) * strength
    const y = (relY - rect.height / 2) * strength
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    el.style.setProperty('--bx', `${relX}px`)
    el.style.setProperty('--by', `${relY}px`)
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'translate3d(0, 0, 0)'
  }

  const classes = `magnetic ${className}`

  if (href) {
    const isExternal = external || href.startsWith('http') || href.startsWith('mailto:')
    if (isExternal) {
      return (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          onClick={onClick}
          className={classes}
        >
          {children}
        </a>
      )
    }
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onClick}
        className={classes}
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={classes}
    >
      {children}
    </button>
  )
}
