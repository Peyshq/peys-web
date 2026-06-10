'use client'

import Image from 'next/image'
import Link from 'next/link'

const footerLinks = {
  Services: [
    { label: 'AI Agents', href: '/#services' },
    { label: 'Workflow Automation', href: '/#services' },
    { label: 'Internal Tools', href: '/#services' },
    { label: 'Sales Automation', href: '/#services' },
  ],
  Company: [
    { label: 'Our Work', href: '/work' },
    { label: 'Process', href: '/#process' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/#faq' },
  ],
  Connect: [
    { label: 'GitHub', href: 'https://github.com/Peyshq', external: true },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/peys/about/', external: true },
    { label: 'X (Twitter)', href: 'https://x.com/peyshq', external: true },
    { label: 'YouTube', href: 'https://www.youtube.com/@Peyshq', external: true },
    { label: 'Instagram', href: 'https://www.instagram.com/peyshq/', external: true },
    { label: 'support@peys.me', href: 'mailto:support@peys.me' },
  ],
}

const socialIcons = [
  {
    label: 'GitHub', href: 'https://github.com/Peyshq',
    icon: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  },
  {
    label: 'LinkedIn', href: 'https://www.linkedin.com/company/peys/about/',
    icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>
  },
  {
    label: 'X', href: 'https://x.com/peyshq',
    icon: <path d="M4 4l16 16M4 20L20 4" />
  },
  {
    label: 'YouTube', href: 'https://www.youtube.com/@Peyshq',
    icon: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></>,
  },
  {
    label: 'Instagram', href: 'https://www.instagram.com/peyshq/',
    icon: <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></>,
  },
]

export function Footer() {
  return (
    <footer className="section-ink border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-14 mb-14">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
              <Image src="/peys-logo.svg" alt="PEYS" width={24} height={24} className="w-6 h-6 object-contain" />
              <span className="text-[14px] font-bold tracking-tight text-foreground" style={{ fontFamily: 'var(--font-inter-tight)' }}>
                PEYS
              </span>
            </Link>
            <p className="text-[13px] text-white/25 leading-relaxed max-w-xs font-light mb-6">
              Custom AI systems, automation workflows, and intelligent software — designed for real businesses.
            </p>

            {/* Social row */}
            <div className="flex items-center gap-1.5">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-8 h-8 rounded-lg border border-white/[0.06] flex items-center justify-center text-white/20 hover:text-white/50 hover:border-white/[0.14] hover:bg-white/[0.03] transition-all duration-200"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-[10px] font-medium text-white/15 tracking-[0.12em] uppercase mb-4">
                  {category}
                </h3>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      {'external' in link && link.external ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-[13px] text-white/30 hover:text-white/60 transition-colors font-light">
                          {link.label}
                        </a>
                      ) : link.href.startsWith('mailto:') ? (
                        <a href={link.href} className="text-[13px] text-white/30 hover:text-white/60 transition-colors font-light">
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className="text-[13px] text-white/30 hover:text-white/60 transition-colors font-light">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-white/12 font-light">
            © {new Date().getFullYear()} PEYS. All rights reserved.
          </p>
          <a href="mailto:support@peys.me" className="text-[11px] text-white/12 hover:text-white/30 transition-colors font-light">
            support@peys.me
          </a>
        </div>
      </div>
    </footer>
  )
}
