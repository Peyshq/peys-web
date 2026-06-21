'use client'

/**
 * Ambient aurora background — warm ember blooming into cool violet/cyan.
 * Pure CSS, GPU-blurred, pointer-events-none. Drop into any `relative` section.
 */
export function AuroraBackground({
  className = '',
  animate = true,
  intensity = 1,
}: {
  className?: string
  animate?: boolean
  intensity?: number
}) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <div
        className={`aurora ${animate ? 'aurora-animate' : ''}`}
        style={{ opacity: 0.9 * intensity }}
      />
    </div>
  )
}
