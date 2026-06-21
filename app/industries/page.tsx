'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

interface IndustryCardData {
  number: string
  name: string
  slug: string
  description: string
  metricValue: string
  metricLabel: string
  metricCase: string
  isDark?: boolean
}

const industries: IndustryCardData[] = [
  {
    number: '01 / 08',
    name: 'Legal & Law Firms',
    slug: 'legal',
    description: 'Custom AI for intake, case management, and document automation — built alongside attorneys, for attorneys.',
    metricValue: '$60K/mo',
    metricLabel: 'Monthly savings',
    metricCase: 'Litigation lifecycle automation',
  },
  {
    number: '02 / 08',
    name: 'Healthcare',
    slug: 'healthcare',
    description: 'AI for clinical documentation, claims processing, and patient operations — without disrupting the care team.',
    metricValue: '50%+',
    metricLabel: 'Clearinghouse cost cut',
    metricCase: 'Dental claims processing',
  },
  {
    number: '03 / 08',
    name: 'Insurance',
    slug: 'insurance',
    description: 'AI for claims, policy servicing, and document intelligence — reads what humans read, faster.',
    metricValue: '85%',
    metricLabel: 'Faster claims processing',
    metricCase: 'Multi-carrier claims platform',
  },
  {
    number: '04 / 08',
    name: 'Financial Services',
    slug: 'financial-services',
    description: 'AI for compliance, KYC, fund administration, and advisory operations — designed for audit-grade environments.',
    metricValue: '200+',
    metricLabel: 'LLCs onboarded',
    metricCase: 'KYC for fund administration',
    isDark: true,
  },
  {
    number: '05 / 08',
    name: 'E-Commerce',
    slug: 'ecommerce-d2c',
    description: 'AI for support, retention, and revenue recovery — turning ticket volume into a revenue engine.',
    metricValue: '$200K/mo',
    metricLabel: 'Recovered revenue',
    metricCase: 'Support turned revenue engine',
  },
  {
    number: '06 / 08',
    name: 'Real Estate',
    slug: 'real-estate',
    description: 'AI for transaction operations, lead qualification, and property management workflows — built for scaled teams.',
    metricValue: '<5 min',
    metricLabel: 'Avg. lead response',
    metricCase: 'Lead response & tenant comms',
  },
  {
    number: '07 / 08',
    name: 'Professional Services',
    slug: 'professional-services',
    description: 'AI for client delivery, intake, and back-office operations — packaging firm expertise into systems that scale.',
    metricValue: '3x',
    metricLabel: 'Delivery velocity',
    metricCase: 'Firm expertise as systems',
    isDark: true,
  },
  {
    number: '08 / 08',
    name: 'Manufacturing',
    slug: 'manufacturing',
    description: 'AI for market intelligence, supplier ops, and document-heavy workflows — built for industrial OEMs.',
    metricValue: '15–30',
    metricLabel: 'Sources/month',
    metricCase: 'AI market scouting OEM',
  },
]

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar darkHero={false} />

      {/* ── 1. Hero Section ── */}
      <section className="ind-landing-hero">
        <div className="ind-landing-hero-dots" aria-hidden="true"></div>
        <div className="wide">
          <h1 className="ind-landing-title">
            Built for the businesses<br />
            {`that actually have to`}<br />
            <span>work tomorrow.</span>
          </h1>
          <p className="ind-landing-sub">
            Every industry runs on its own physics. These are the eight where we have the depth to ship AI that respects that reality — built alongside your operators, deployed inside your stack, owned by you.
          </p>
        </div>
      </section>

      {/* ── 2. Grid Section ── */}
      <section className="ind-landing-grid-section">
        <div className="wide">
          <div className="ind-landing-grid">
            {industries.map((ind, idx) => (
              <Link key={idx} href={`/industries/${ind.slug}`} className={`ind-card ${ind.isDark ? 'is-dark' : ''}`}>
                {ind.isDark && <div className="ind-card-disc" aria-hidden="true"></div>}
                <div className="ind-card-meta">
                  <span className="ind-card-counter">{ind.number}</span>
                  <span className="ind-card-name">{ind.name}</span>
                </div>
                <div className="ind-card-body">
                  <h2>{ind.name}</h2>
                  <p>{ind.description}</p>
                </div>
                <div className="ind-card-foot">
                  <div className="ind-card-metric">
                    <div className={`ind-card-metric-v ${ind.isDark ? 'is-ember' : ''}`}>{ind.metricValue}</div>
                    <div className="ind-card-metric-l">{ind.metricLabel}</div>
                    <div className="ind-card-metric-case">{ind.metricCase}</div>
                  </div>
                  <span className="ind-card-cta">
                    Explore
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Approach Section ── */}
      <section className="ind-landing-approach">
        <div className="wide">
          <div className="ind-landing-approach-head">
            <h2>
              Same approach.<br />
              <span>Different language.</span>
            </h2>
            <p>How we work across verticals — translated to fit your operation, not the other way around.</p>
          </div>
          <div className="ind-landing-approach-grid">
            <article>
              <span className="num">01</span>
              <h3>Learn the work first</h3>
              <p>We shadow operators, trace workflows at the task level, and map where data is created, handled, and where it dies — before we suggest a single system.</p>
            </article>
            <article>
              <span className="num">02</span>
              <h3>Speak your dialect</h3>
              <p>Statute math, conflict checks, X12 codes, KYC variables, RMA workflows. We learn the vocabulary so the system feels native — not generic.</p>
            </article>
            <article>
              <span className="num">03</span>
              <h3>Build what fits</h3>
              <p>Inside your existing tools, your auth, your data, your compliance. Modular, swappable, owned by you. No rip-and-replace.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── 4. Closing CTA ── */}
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
                Book a 30-minute conversation. We'll map the highest-leverage workflows in your business and tell you whether AI is the right answer.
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

      <Footer />
    </main>
  )
}
