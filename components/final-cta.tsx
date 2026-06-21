'use client'

import Link from 'next/link'

export function FinalCTA() {
  return (
    <section id="book-a-call-cta" className="closing-cta">
      <div className="wide">
        <div className="closing-card">
          <div className="closing-disc" aria-hidden="true"></div>
          <div className="closing-dots" aria-hidden="true"></div>
          
          <div className="closing-top">
            <h2 className="closing-title">
              Ready to become<br />
              <span>AI-Native?</span>
            </h2>
          </div>
          
          <div className="closing-bottom">
            <p className="closing-sub">
              Book a 30-minute conversation. We&apos;ll map the highest-leverage workflows in your business and tell you whether AI is the right answer.
            </p>
            <div className="closing-actions">
              <Link href="/contact" className="btn btn-on-dark btn-lg">
                Get in touch
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
