'use client'

import Link from 'next/link'

const faqItems = [
  {
    q: 'How quickly will we see results?',
    a: 'First production system in 4–8 weeks from signed SOW. We start with the highest-ROI workflow surfaced in the Blueprint and ship that before touching anything else, so you see measurable impact before the second module begins.',
    defaultOpen: true
  },
  {
    q: 'What does an engagement cost?',
    a: 'Cost varies based on the size and complexity of your operation. Discovery & Blueprint operates as a standalone deliverable — you can take the plan and go. Build engagements are scoped per module against modeled ROI; we share the math up front.',
    defaultOpen: false
  },
  {
    q: 'Do you work inside our existing tools and data?',
    a: 'Yes. Every system is deployed inside your stack — your tools, your data, your auth, your controls. We do not run on a sandbox or require migration. Compliance and audit teams sign off before we ship.',
    defaultOpen: false
  },
  {
    q: 'What happens after deployment?',
    a: 'We maintain and improve the system as your data, tools, and the AI landscape evolve. Quarterly review cadence on metrics with continuous tuning in between. You always own the IP and can take it in-house at any time.',
    defaultOpen: false
  },
  {
    q: 'Who owns the code and the models?',
    a: 'You do, from day one. Repos sit in your org, deployments run in your cloud, and models are either yours or licensed in your name. No vendor lock-in, ever.',
    defaultOpen: false
  },
  {
    q: 'How do you measure success?',
    a: 'In dollars, not vibes. Every engagement is anchored to a number — recovered revenue, cost saved, hours reclaimed — modeled three ways. We share the math up front and report against it quarterly.',
    defaultOpen: false
  }
]

export function FAQ() {
  return (
    <section className="faq-v3 faq-bg-paper-1" id="faq">
      <div className="wide">
        <div className="faq-grid">
          {/* Sidebar */}
          <div className="faq-side">
            <h2 className="faq-title">
              Questions,<br /><span>answered.</span>
            </h2>
            <p className="faq-sub">
              The stuff we hear most on the first call. Don&apos;t see yours?{' '}
              <Link className="link" href="/contact">
                Book a 30-minute conversation.
              </Link>
            </p>
          </div>

          {/* Accordion list using details/summary */}
          <div className="faq-list">
            {faqItems.map((item, idx) => (
              <details key={idx} className="faq-item" open={item.defaultOpen}>
                <summary className="faq-item-summary">
                  <span className="faq-item-q">{item.q}</span>
                  <span className="faq-item-plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-item-body">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
