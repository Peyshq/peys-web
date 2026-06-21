'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export function Navbar({ darkHero = true }: { darkHero?: boolean }) {
  const [isSolid, setIsSolid] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null)
  const [leaveTimeout, setLeaveTimeout] = useState<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!darkHero) {
        setIsSolid(true)
        return
      }
      setIsSolid(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [darkHero])

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name)
  }

  const handleMouseEnter = (name: string) => {
    if (window.innerWidth >= 1024) {
      if (leaveTimeout) {
        clearTimeout(leaveTimeout)
        setLeaveTimeout(null)
      }
      setHoveredDropdown(name)
    }
  }

  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      const timeout = setTimeout(() => {
        setHoveredDropdown(null)
      }, 140)
      setLeaveTimeout(timeout)
    }
  }

  const hasOpen = mobileOpen || hoveredDropdown !== null || activeDropdown !== null
  const isDarkText = isSolid || hasOpen

  return (
    <header className={`site-nav-host ${darkHero ? 'host-dark-hero' : 'host-light'} ${isSolid ? 'is-solid' : ''} ${hasOpen ? 'has-open' : ''}`} data-dark-hero={darkHero ? "true" : "false"}>
      <nav className="site-nav">
        {/* Brand/Logo */}
        <Link href="/" className="site-nav-brand" aria-label="Peys" onMouseEnter={() => setHoveredDropdown(null)}>
          <div className="flex items-center gap-2">
            <img
              src="/brand_assets/brand_logo.svg"
              alt="Peys Logo"
              className="w-8 h-8 object-contain"
              style={{
                width: '30px',
                height: '30px',
                filter: isDarkText ? 'brightness(0)' : 'none'
              }}
            />
            {isDarkText ? (
              <img
                src="/brand_assets/brand_name.svg"
                alt="Peys"
                className="h-6 object-contain"
                style={{ height: '24px', width: 'auto', filter: 'brightness(0)' }}
              />
            ) : (
              <img
                src="/brand_assets/brand_name.svg"
                alt="Peys"
                className="h-6 object-contain"
                style={{ height: '24px', width: 'auto', filter: 'brightness(0) invert(1)' }}
              />
            )}
          </div>
        </Link>

        {/* Mobile menu checkbox/toggle emulation */}
        <button
          type="button"
          className="nav-toggle-btn md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
        >
          {!mobileOpen ? (
            <svg className="nav-toggle-open" width="22" height="22" viewBox="0 0 20 20" fill="currentColor">
              <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"></path>
            </svg>
          ) : (
            <svg className="nav-toggle-close" width="22" height="22" viewBox="0 0 20 20" fill="currentColor">
              <polygon points="11 9 22 9 22 11 11 11 11 22 9 22 9 11 -2 11 -2 9 9 9 9 -2 11 -2" transform="rotate(45 10 10)"></polygon>
            </svg>
          )}
        </button>

        {/* Navigation List */}
        <ul className={`site-nav-list ${mobileOpen ? 'is-open' : ''}`}>
          {/* Services Dropdown */}
          <li
            className={`site-nav-item has-dd ${hoveredDropdown === 'services' || activeDropdown === 'services' ? 'is-open' : ''}`}
            onMouseEnter={() => handleMouseEnter('services')}
            onMouseLeave={handleMouseLeave}
          >
            <div className="site-nav-row">
              <Link href="/services" className="site-nav-link">
                Services
              </Link>
              <button
                type="button"
                className="site-nav-dd-toggle"
                onClick={() => toggleDropdown('services')}
                aria-expanded={activeDropdown === 'services'}
                aria-label="Toggle Services menu"
              >
                <svg className="site-nav-dd-toggle-chevron" width="14" height="14" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </button>
            </div>
            <div className="site-nav-dropdown">
              <div className="dd-inner">
                <div className="dd-list">
                  <Link href="/services/ai-leadership-workshop" className="dd-list-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-list-text">
                      <span className="dd-list-title">AI Leadership Workshop</span>
                      <span className="dd-list-sub">Understand the AI landscape and how it applies to your business.</span>
                    </span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/services/custom-ai-blueprint" className="dd-list-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-list-text">
                      <span className="dd-list-title">Custom AI Blueprint</span>
                      <span className="dd-list-sub">Embed an AI Solutions Architect to identify high-ROI AI opportunities.</span>
                    </span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/services/ai-engineering" className="dd-list-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-list-text">
                      <span className="dd-list-title">AI Engineering</span>
                      <span className="dd-list-sub">Implement intelligent AI workflows across the business.</span>
                    </span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/services/ai-partnership" className="dd-list-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-list-text">
                      <span className="dd-list-title">AI Partnership</span>
                      <span className="dd-list-sub">Dedicated AI Solutions Architect and engineering team for continuous deployment, improvements, and maintenance.</span>
                    </span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                </div>
                <aside className="dd-meta">
                  <p className="dd-meta-eyebrow">Services</p>
                  <p className="dd-meta-title">Four ways to engage.</p>
                  <p className="dd-meta-desc">From a single-day leadership workshop through a long-term embedded partnership — sized to the stage your team is at.</p>
                  <Link className="dd-meta-cta" href="/services" onClick={() => setMobileOpen(false)}>
                    Explore all services →
                  </Link>
                </aside>
              </div>
            </div>
          </li>

          {/* Industries Dropdown */}
          <li
            className={`site-nav-item has-dd ${hoveredDropdown === 'industries' || activeDropdown === 'industries' ? 'is-open' : ''}`}
            onMouseEnter={() => handleMouseEnter('industries')}
            onMouseLeave={handleMouseLeave}
          >
            <div className="site-nav-row">
              <Link href="/industries" className="site-nav-link">
                Industries
              </Link>
              <button
                type="button"
                className="site-nav-dd-toggle"
                onClick={() => toggleDropdown('industries')}
                aria-expanded={activeDropdown === 'industries'}
                aria-label="Toggle Industries menu"
              >
                <svg className="site-nav-dd-toggle-chevron" width="14" height="14" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </button>
            </div>
            <div className="site-nav-dropdown">
              <div className="dd-inner dd-inner-grid">
                <div className="dd-grid">
                  <Link href="/industries/legal" className="dd-grid-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-grid-title">AI for Legal</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/industries/healthcare" className="dd-grid-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-grid-title">AI for Healthcare</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/industries/insurance" className="dd-grid-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-grid-title">AI for Insurance</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/industries/financial-services" className="dd-grid-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-grid-title">AI for Financial Services</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/industries/ecommerce-d2c" className="dd-grid-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-grid-title">AI for E-commerce</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/industries/real-estate" className="dd-grid-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-grid-title">AI for Real Estate</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/industries/professional-services" className="dd-grid-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-grid-title">AI for Professional Services</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/industries/manufacturing" className="dd-grid-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-grid-title">AI for Manufacturing</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                </div>
                <aside className="dd-meta">
                  <p className="dd-meta-eyebrow">Industries</p>
                  <p className="dd-meta-title">Built for your operation.</p>
                  <p className="dd-meta-desc">Every industry runs on its own physics. These are the eight where we have the depth to ship AI that respects that reality.</p>
                  <Link className="dd-meta-cta" href="/industries" onClick={() => setMobileOpen(false)}>
                    Explore all industries →
                  </Link>
                </aside>
              </div>
            </div>
          </li>

          {/* Case Studies Link */}
          <li className="site-nav-item" onMouseEnter={() => setHoveredDropdown(null)}>
            <div className="site-nav-row">
              <Link href="/case-studies" className="site-nav-link" onClick={() => setMobileOpen(false)}>
                Case Studies
              </Link>
            </div>
          </li>

          {/* Resources Dropdown */}
          <li
            className={`site-nav-item has-dd ${hoveredDropdown === 'resources' || activeDropdown === 'resources' ? 'is-open' : ''}`}
            onMouseEnter={() => handleMouseEnter('resources')}
            onMouseLeave={handleMouseLeave}
          >
            <div className="site-nav-row">
              <Link href="/articles" className="site-nav-link">
                Resources
              </Link>
              <button
                type="button"
                className="site-nav-dd-toggle"
                onClick={() => toggleDropdown('resources')}
                aria-expanded={activeDropdown === 'resources'}
                aria-label="Toggle Resources menu"
              >
                <svg className="site-nav-dd-toggle-chevron" width="14" height="14" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </button>
            </div>
            <div className="site-nav-dropdown">
              <div className="dd-inner">
                <div className="dd-list">
                  <Link href="/articles" className="dd-list-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-list-text">
                      <span className="dd-list-title">Articles</span>
                      <span className="dd-list-sub">Field notes, breakdowns, and frameworks on AI-native operations.</span>
                    </span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <a href="https://www.youtube.com/@Peyshq" className="dd-list-item" target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)}>
                    <span className="dd-list-text">
                      <span className="dd-list-title">YouTube</span>
                      <span className="dd-list-sub">Walkthroughs, talks, and product deep-dives on our channel.</span>
                    </span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </a>
                  <Link href="/career" className="dd-list-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-list-text">
                      <span className="dd-list-title">Careers</span>
                      <span className="dd-list-sub">Open roles and what it's like to build at Peys.</span>
                    </span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                  <Link href="/contact" className="dd-list-item" onClick={() => setMobileOpen(false)}>
                    <span className="dd-list-text">
                      <span className="dd-list-title">Contact Us</span>
                      <span className="dd-list-sub">Tell us about your operation and we'll get back within one business day.</span>
                    </span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="dd-arrow">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </Link>
                </div>
                <aside className="dd-meta">
                  <p className="dd-meta-eyebrow">Resources</p>
                  <p className="dd-meta-title">Field notes from the work.</p>
                  <p className="dd-meta-desc">Articles, talks, and the open roles helping us ship the next ones.</p>
                </aside>
              </div>
            </div>
          </li>

          {/* About Link */}
          <li className="site-nav-item" onMouseEnter={() => setHoveredDropdown(null)}>
            <div className="site-nav-row">
              <Link href="/about" className="site-nav-link" onClick={() => setMobileOpen(false)}>
                About
              </Link>
            </div>
          </li>

          {/* Mobile CTA */}
          <li className="site-nav-cta-mobile">
            <Link className="btn btn-primary" href="/contact" onClick={() => setMobileOpen(false)}>
              Get in touch
            </Link>
          </li>
        </ul>

        {/* Desktop CTA */}
        <Link className="site-nav-cta" href="/contact" onMouseEnter={() => setHoveredDropdown(null)}>
          Get in touch
        </Link>
      </nav>
    </header>
  )
}
