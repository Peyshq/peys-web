'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const onRaf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onRaf)
    gsap.ticker.lagSmoothing(0)

    // Hand anchor / smooth-scroll-to over to Lenis so navbar links stay smooth.
    const handleAnchorScroll = (e: Event) => {
      const detail = (e as CustomEvent<{ target: string | number; offset?: number }>).detail
      if (!detail) return
      lenis.scrollTo(detail.target, { offset: detail.offset ?? 0 })
    }
    window.addEventListener('peys:scrollTo', handleAnchorScroll)

    return () => {
      window.removeEventListener('peys:scrollTo', handleAnchorScroll)
      gsap.ticker.remove(onRaf)
      lenis.destroy()
    }
  }, [])

  return null
}
