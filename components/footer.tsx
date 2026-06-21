'use client'

import Link from 'next/link'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wide">
        {/* Top: brand + nav columns */}
        <div className="footer-body">
          <div className="footer-brand">
            <Link href="/" className="footer-logo-link">
              <div className="flex items-center gap-2">
                <img
                  src="/brand_assets/brand_logo.svg"
                  alt="Peys"
                  className="w-8 h-8 object-contain"
                  style={{ width: '30px', height: '30px', filter: 'brightness(0)' }}
                />
                <img
                  src="/brand_assets/brand_name.svg"
                  alt="Peys"
                  className="h-6 object-contain"
                  style={{ height: '24px', width: 'auto', filter: 'brightness(0)' }}
                />
              </div>
            </Link>
            <p className="footer-tagline">
              Your AI partner for the AI era. We design, build, and deploy custom AI systems for real businesses.
            </p>
            <div className="footer-contact">
              <a href="mailto:support@peys.me" className="footer-email">
                support@peys.me
              </a>
            </div>
          </div>

          <div className="footer-columns">
            {/* Column 1: Services */}
            <div className="footer-column">
              <span className="footer-column-title">Services</span>
              <ul className="footer-column-list">
                <li>
                  <Link href="/services/ai-leadership-workshop">AI Leadership Workshop</Link>
                </li>
                <li>
                  <Link href="/services/custom-ai-blueprint">Custom AI Blueprint</Link>
                </li>
                <li>
                  <Link href="/services/ai-engineering">AI Engineering</Link>
                </li>
                <li>
                  <Link href="/services/ai-partnership">AI Partnership</Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Industries */}
            <div className="footer-column">
              <span className="footer-column-title">Industries</span>
              <ul className="footer-column-list">
                <li>
                  <Link href="/industries/legal">AI for Legal</Link>
                </li>
                <li>
                  <Link href="/industries/healthcare">AI for Healthcare</Link>
                </li>
                <li>
                  <Link href="/industries/insurance">AI for Insurance</Link>
                </li>
                <li>
                  <Link href="/industries/financial-services">AI for Financial Services</Link>
                </li>
                <li>
                  <Link href="/industries/ecommerce-d2c">AI for E-commerce</Link>
                </li>
                <li>
                  <Link href="/industries/real-estate">AI for Real Estate</Link>
                </li>
                <li>
                  <Link href="/industries/professional-services">AI for Professional Services</Link>
                </li>
                <li>
                  <Link href="/industries/manufacturing">AI for Manufacturing</Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Resources */}
            <div className="footer-column">
              <span className="footer-column-title">Resources</span>
              <ul className="footer-column-list">
                <li>
                  <Link href="/case-studies">Case Studies</Link>
                </li>
                <li>
                  <Link href="/articles">Articles</Link>
                </li>
                <li>
                  <Link href="/career">Careers</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Company */}
            <div className="footer-column">
              <span className="footer-column-title">Company</span>
              <ul className="footer-column-list">
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms-of-service">Terms of Service</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />

        {/* Bottom row */}
        <div className="footer-bottom">
          <p className="footer-copy">&copy; 2026 Peys. All rights reserved.</p>
          
          <ul className="footer-social">
            <li>
              <a href="https://www.linkedin.com/company/peys/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" fillRule="evenodd" d="M5 1.75a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5zM3.75 4.5a1.25 1.25 0 1 1 2.5 0 1.25 1.25 0 0 1-2.5 0zm-1.5 4A.75.75 0 0 1 3 7.75h4a.75.75 0 0 1 .75.75v13a.75.75 0 0 1-.75.75H3a.75.75 0 0 1-.75-.75v-13zm1.5.75v11.5h2.5V9.25h-2.5zm5.5-.75a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 .75.75v.434l.435-.187a7.792 7.792 0 0 1 2.358-.595c2.775-.252 5.207 1.928 5.207 4.728v8.62a.75.75 0 0 1-.75.75h-4a.75.75 0 0 1-.75-.75v-7a1.25 1.25 0 0 0-2.5 0v7a.75.75 0 0 1-.75.75h-4a.75.75 0 0 1-.75-.75v-13zm1.5.75v11.5h2.5V14.5a2.75 2.75 0 1 1 5.5 0v6.25h2.5v-7.87c0-1.904-1.661-3.408-3.57-3.234a6.31 6.31 0 0 0-1.904.48l-1.48.635a.75.75 0 0 1-1.046-.69V9.25h-2.5z" clipRule="evenodd"></path>
                </svg>
              </a>
            </li>
            <li>
              <a href="https://x.com/peyshq" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 25" aria-hidden="true">
                  <path fill="currentColor" fillRule="evenodd" d="m21.586 21.875-7.497-10.928.012.01 6.76-7.832h-2.259L13.095 9.5 8.722 3.125H2.798l7 10.203-.002-.001-7.382 8.548h2.26l6.122-7.093 4.865 7.093h5.925zM7.827 4.83l10.52 15.34h-1.79L6.028 4.83h1.798z" clipRule="evenodd"></path>
                </svg>
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/@Peyshq" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8zM10 15.3V8.7l5.2 3.3-5.2 3.3z"></path>
                </svg>
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/peyshq/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" fillRule="evenodd" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" clipRule="evenodd"></path>
                </svg>
              </a>
            </li>
          </ul>

          <a href="#top" className="footer-back-to-top">
            <span>Back to top</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="19" x2="12" y2="5"></line>
              <polyline points="6 11 12 5 18 11"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
