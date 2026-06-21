'use client'

import { useState } from 'react'
import Link from 'next/link'

const industriesList = [
  {
    tabName: 'Legal',
    title: 'AI for Legal & Law Firms',
    sub: 'Custom AI for intake, case management, and document automation — built alongside attorneys, for attorneys.',
    bullets: [
      'Intake & lead qualification',
      'Case lifecycle automation',
      'Deadline & docket management',
      'Document automation & discovery'
    ],
    link: '/industries/legal',
    metric: '$330K/yr',
    metricLabel: 'Annual savings',
    metricCase: 'Agentic legal ops that scale caseload, not headcount.'
  },
  {
    tabName: 'Healthcare',
    title: 'AI for Healthcare',
    sub: 'AI for clinical documentation, claims processing, and patient operations — without disrupting the care team.',
    bullets: [
      'Claims processing & X12',
      'Insurance verification & billing',
      'ERA reconciliation',
      'Patient scheduling & intake'
    ],
    link: '/industries/healthcare',
    metric: '50%+',
    metricLabel: 'Clearinghouse cost cut',
    metricCase: 'End-to-end dental claims processing.'
  },
  {
    tabName: 'Insurance',
    title: 'AI for Insurance',
    sub: 'AI for claims, policy servicing, and document intelligence — reads what humans read, faster.',
    bullets: [
      'Claims processing',
      'Policy servicing workflows',
      'Compliance documentation',
      'Cross-system reconciliation'
    ],
    link: '/industries/insurance',
    metric: '85%',
    metricLabel: 'Faster claims processing',
    metricCase: 'Multi-carrier claims platform.'
  },
  {
    tabName: 'Financial',
    title: 'AI for Financial Services',
    sub: 'AI for compliance, KYC, fund administration, and advisory operations — designed for audit-grade environments.',
    bullets: [
      'KYC & investor onboarding',
      'Fund administration workflows',
      'Audit-grade capture',
      'Multi-portal reconciliation'
    ],
    link: '/industries/financial-services',
    metric: '200+',
    metricLabel: 'LLCs onboarded',
    metricCase: 'KYC automation for fund administration.'
  },
  {
    tabName: 'E-Commerce',
    title: 'AI for E-Commerce',
    sub: 'AI for support, retention, and revenue recovery — turning ticket volume into a revenue engine.',
    bullets: [
      'Support ticket automation',
      'Refund-to-revenue recovery',
      'Retention & CX workflows',
      'Multi-brand support scaling'
    ],
    link: '/industries/ecommerce-d2c',
    metric: '$200K/mo',
    metricLabel: 'Recovered revenue',
    metricCase: 'High-volume support turned revenue engine.'
  },
  {
    tabName: 'Real Estate',
    title: 'AI for Real Estate',
    sub: 'AI for transaction operations, lead qualification, and property management workflows — built for scaled teams.',
    bullets: [
      'Lead response automation',
      'Tenant communication',
      'Market analysis & reporting',
      'Transaction orchestration'
    ],
    link: '/industries/real-estate',
    metric: '<5 min',
    metricLabel: 'Avg. lead response',
    metricCase: 'Lead response and tenant comms platform.'
  },
  {
    tabName: 'Professional',
    title: 'AI for Professional Services',
    sub: 'AI for client delivery, intake, and back-office operations — packaging firm expertise into systems that scale.',
    bullets: [
      'Knowledge capture',
      'Deliverable automation',
      'Expertise systematization',
      'Onboarding & retrieval'
    ],
    link: '/industries/professional-services',
    metric: '3x',
    metricLabel: 'Delivery velocity',
    metricCase: 'Firm expertise packaged into delivery systems.'
  },
  {
    tabName: 'Manufacturing',
    title: 'AI for Manufacturing',
    sub: 'AI for market intelligence, supplier ops, and document-heavy workflows — built for industrial OEMs.',
    bullets: [
      'Field documentation',
      'Service quality standardization',
      'Back-office reconciliation',
      'Market intelligence'
    ],
    link: '/industries/manufacturing',
    metric: '100 hrs/mo',
    metricLabel: 'Recovered',
    metricCase: 'Agentic competitive intelligence at industrial scale.'
  }
]

export function Industries() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="industries-section" id="industries">
      <div className="wide">
        <div className="industries-head">
          <h2 className="industries-title">
            Built for the businesses<br />
            that actually have to<br />
            <span>work tomorrow.</span>
          </h2>
        </div>

        {/* Tab List */}
        <div className="ind-tabs" role="tablist">
          {industriesList.map((ind, idx) => (
            <button
              key={ind.tabName}
              className={`ind-tab ${activeIndex === idx ? 'is-active' : ''}`}
              role="tab"
              aria-selected={activeIndex === idx}
              onClick={() => setActiveIndex(idx)}
            >
              {ind.tabName}
            </button>
          ))}
        </div>

        {/* Panels */}
        <div className="ind-panels">
          {industriesList.map((ind, idx) => (
            <article
              key={ind.title}
              className={`ind-panel ${activeIndex === idx ? 'is-active' : ''}`}
              style={{ display: activeIndex === idx ? 'grid' : 'none' }}
            >
              <div className="ind-panel-body">
                <div>
                  <h3 className="ind-panel-title">{ind.title}</h3>
                  <p className="ind-panel-sub">{ind.sub}</p>
                </div>
                <div>
                  <ul className="ind-panel-bullets">
                    {ind.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        <span className="ind-dot"></span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <Link className="link ind-panel-link" href={ind.link}>
                    Learn more about {ind.tabName.toLowerCase()} →
                  </Link>
                </div>
              </div>
              <aside className="ind-panel-feature">
                <div className="ind-panel-disc" aria-hidden="true"></div>
                <span className="ind-panel-feature-eyebrow">Featured deployment</span>
                <div>
                  <div className="ind-panel-metric">{ind.metric}</div>
                  <p className="ind-panel-metric-label">{ind.metricLabel}</p>
                  <p className="ind-panel-metric-case">{ind.metricCase}</p>
                </div>
              </aside>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
