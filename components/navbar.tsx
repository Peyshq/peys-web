'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'Services', href: '/#services', isAnchor: true },
  { label: 'Work', href: '/work', isAnchor: false },
  { label: 'Process', href: '/#process', isAnchor: true },
  { label: 'About', href: '/about', isAnchor: false },
  { label: 'FAQ', href: '/#faq', isAnchor: true },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    if (link.isAnchor && pathname === '/') {
      e.preventDefault()
      setMobileOpen(false)
      const targetId = link.href.split('#')[1]
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      setMobileOpen(false)
    }
  }

  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault()
      setMobileOpen(false)
      const el = document.getElementById('contact')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      setMobileOpen(false)
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 left-0 right-0 z-50 px-4"
      >
        <div
          className={`max-w-4xl mx-auto flex items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? 'py-2.5 px-3 pl-5 bg-[#0a0a0a]/85 backdrop-blur-2xl border border-white/[0.08] shadow-[0_8px_40px_rgba(0,0,0,0.5)]'
              : 'py-3 px-3 pl-5 bg-transparent border border-transparent'
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
            className="flex items-center gap-2 shrink-0 hover:opacity-80 transition-opacity"
          >
            <Image
              src="/peys-logo.svg"
              alt="PEYS"
              width={28}
              height={28}
              className="w-7 h-7 object-contain"
              priority
            />
            <span
              className="text-[15px] font-bold tracking-tight text-foreground"
              style={{ fontFamily: 'var(--font-inter-tight)' }}
            >
              PEYS
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`text-[13px] transition-colors duration-200 font-medium ${
                  (link.isAnchor ? pathname === '/' : pathname === link.href)
                    ? 'text-white font-semibold'
                    : 'text-white/40 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <Link
            href="/contact"
            onClick={handleCTAClick}
            className="hidden md:block text-[13px] px-5 py-2 rounded-full bg-white text-[#060606] font-semibold hover:shadow-[0_4px_24px_rgba(255,255,255,0.12)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
          >
            Get Started
          </Link>

          {/* Mobile Toggle */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`w-5 h-px bg-white block transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-[4px]' : ''}`}
            />
            <span
              className={`w-5 h-px bg-white block transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`w-5 h-px bg-white block transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[4px]' : ''}`}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={mobileOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-20 left-4 right-4 z-40 md:hidden bg-[#0a0a0a]/95 backdrop-blur-2xl border border-white/[0.08] rounded-2xl ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <nav className="flex flex-col p-5 gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className="text-left text-[15px] text-white/60 hover:text-white transition-colors font-medium"
            >
              {link.label}
            </Link>
          ))}
          <div className="h-px bg-white/[0.06] my-1" />
          <Link
            href="/contact"
            onClick={handleCTAClick}
            className="text-[14px] px-5 py-3 rounded-full bg-white text-[#060606] font-semibold text-center"
          >
            Get Started
          </Link>
        </nav>
      </motion.div>
    </>
  )
}
