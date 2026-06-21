'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

interface CaseStudy {
  slug: string
  href: string
  industry: string
  dataIndustry: string
  eyebrow: string
  client: string
  title: string
  summary: string
  metricValue: string
  metricLabel: string
  isDark: boolean
}

const caseStudiesList: CaseStudy[] = [
  {
    slug: 'pre3',
    href: '/case-studies/pre3',
    industry: 'Real Estate',
    dataIndustry: 'Real Estate',
    eyebrow: 'REAL ESTATE',
    client: 'Pre/3',
    title: 'An AI underwriting agent for multifamily acquisitions.',
    summary: 'A multifamily acquisitions firm was capping deal throughput on manual data entry. We replaced it with an AI agent that underwrites a deal in minutes.',
    metricValue: '30 → 5 min',
    metricLabel: 'Underwriting time per deal',
    isDark: true
  },
  {
    slug: '4am-media',
    href: '/case-studies/4am-media',
    industry: 'E-commerce & DTC',
    dataIndustry: 'E-commerce',
    eyebrow: 'E-COMMERCE & DTC',
    client: '4AM Media',
    title: 'High-volume support, turned into a revenue engine.',
    summary: 'A multi-brand DTC operator was burning analyst hours on refund tickets. We replaced the queue with a system that recovers revenue instead.',
    metricValue: '$200K/mo',
    metricLabel: 'Recovered revenue',
    isDark: false
  },
  {
    slug: 'sanctifai-dental',
    href: '/case-studies/sanctifai-dental',
    industry: 'Healthcare & Dental',
    dataIndustry: 'Healthcare',
    eyebrow: 'HEALTHCARE & DENTAL',
    client: 'SanctifAI Dental',
    title: 'End-to-end claims processing, replacing manual billing.',
    summary: 'Dental practices spend hours every week reconciling X12 claims, ERAs, and denials. We built a system that handles it overnight, with audit trails.',
    metricValue: '50%+',
    metricLabel: 'Clearinghouse cost cut',
    isDark: true
  },
  {
    slug: 'gobel-flakes',
    href: '/case-studies/gobel-flakes',
    industry: 'Legal',
    dataIndustry: 'Legal',
    eyebrow: 'LEGAL',
    client: 'Gobel Flakes',
    title: 'Agentic legal ops that scale caseload, not headcount.',
    summary: 'A personal injury defense firm ran litigation across six disconnected systems and six legal assistants. Now: one assistant, one agentic system, $330K a year back.',
    metricValue: '$330K/yr',
    metricLabel: 'Annual savings',
    isDark: false
  },
  {
    slug: 'deal-answer',
    href: '/case-studies/deal-answer',
    industry: 'Financial Services',
    dataIndustry: 'Financial Services',
    eyebrow: 'FINANCIAL SERVICES',
    client: 'Deal Answer',
    title: 'KYC onboarding automation for fund administration.',
    summary: 'Onboarding new LP entities took weeks of manual document-chasing across three portals. We replaced the workflow with a system that runs in hours.',
    metricValue: '200+',
    metricLabel: 'LLCs onboarded',
    isDark: true
  },
  {
    slug: 'palfinger',
    href: '/case-studies/palfinger',
    industry: 'Industrial Manufacturing',
    dataIndustry: 'Industrial Manufacturing',
    eyebrow: 'INDUSTRIAL MANUFACTURING',
    client: 'Palfinger',
    title: 'Agentic competitive intelligence at industrial scale.',
    summary: 'A publicly-traded global equipment manufacturer was tracking 50–100 competitors by hand. Now: an agentic system monitoring 200 competitors across 10,000+ sources per cycle.',
    metricValue: '100 hrs/mo',
    metricLabel: 'Recovered',
    isDark: false
  },
  {
    slug: 'wildpack-beverage',
    href: '/case-studies/wildpack-beverage',
    industry: 'Manufacturing',
    dataIndustry: 'Manufacturing',
    eyebrow: 'MANUFACTURING',
    client: 'Wildpack Beverage',
    title: 'Back-office reconciliation across plants and ERPs.',
    summary: 'Eight co-packing plants on three ERPs meant a month-end close held together by spreadsheets. We automated the reconciliation end to end.',
    metricValue: '8 plants',
    metricLabel: 'Live',
    isDark: true
  },
  {
    slug: 'oscar-canopy-dental',
    href: '/case-studies/oscar-canopy-dental',
    industry: 'Healthcare & Dental',
    dataIndustry: 'Healthcare',
    eyebrow: 'HEALTHCARE & DENTAL',
    client: 'Oscar / Canopy Dental',
    title: 'Patient ops and insurance verification for multi-location dental.',
    summary: 'Eight dental locations were losing hours to eligibility checks and after-hours gaps. We put patient ops and insurance verification on autopilot.',
    metricValue: '8 locations',
    metricLabel: 'Live',
    isDark: false
  },
  {
    slug: 'grossman-green',
    href: '/case-studies/grossman-green',
    industry: 'Legal',
    dataIndustry: 'Legal',
    eyebrow: 'LEGAL',
    client: 'Grossman Green',
    title: 'Litigation operations packaged into a daily decision engine.',
    summary: 'A litigation team\'s docket lived across three systems and a partner\'s memory. We packaged it into one daily decision engine.',
    metricValue: '$45K/mo',
    metricLabel: 'Reclaimed',
    isDark: true
  }
]

const filterTabs = [
  { name: 'All', value: 'All' },
  { name: 'Real Estate', value: 'Real Estate' },
  { name: 'E-commerce & DTC', value: 'E-commerce' },
  { name: 'Healthcare & Dental', value: 'Healthcare' },
  { name: 'Legal', value: 'Legal' },
  { name: 'Financial Services', value: 'Financial Services' },
  { name: 'Industrial Manufacturing', value: 'Industrial Manufacturing' },
  { name: 'Manufacturing', value: 'Manufacturing' }
]

const getIndustrySlug = (dataIndustry: string) => {
  switch (dataIndustry) {
    case 'Real Estate':
      return 'real-estate'
    case 'E-commerce':
      return 'ecommerce-d2c'
    case 'Healthcare':
      return 'healthcare'
    case 'Legal':
      return 'legal'
    case 'Financial Services':
      return 'financial-services'
    case 'Industrial Manufacturing':
    case 'Manufacturing':
      return 'manufacturing'
    default:
      return 'legal'
  }
}

export default function CaseStudiesPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter)
    setShowAll(false) // Reset expansion on filter change
  }

  // Filter logic
  const filteredStudies = caseStudiesList.filter((cs) => {
    if (activeFilter === 'All') return true
    return cs.dataIndustry === activeFilter
  })

  // Check if show-all button should be visible
  const isShowAllButtonVisible = activeFilter === 'All' && filteredStudies.length > 4

  // Helper to count items per filter
  const getFilterCount = (filterVal: string) => {
    if (filterVal === 'All') return caseStudiesList.length
    return caseStudiesList.filter((cs) => cs.dataIndustry === filterVal).length
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar darkHero={false} />

      {/* ── Landing Hero ── */}
      <section className="cs-landing-hero">
        <div className="cs-landing-hero-dots" aria-hidden="true"></div>
        <div className="wide">
          <h1 className="cs-landing-title">
            Receipts.<br />
            <span>Not promises.</span>
          </h1>
          <div className="cs-landing-foot">
            <p className="cs-landing-sub">
              Production AI systems shipped across e-commerce, healthcare, legal,
              financial services, and manufacturing. Real businesses, real numbers,
              real operators willing to talk to you about what changed.
            </p>
            <div className="cs-landing-actions">
              <Link className="btn btn-primary btn-lg" href="/contact">
                Get in touch
              </Link>
              <a className="btn btn-secondary btn-lg" href="#work">
                See the work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Case Studies List Section ── */}
      <section className="cs-landing-list-section" id="work">
        <div className="wide">
          {/* Header & Filter Stats */}
          <div className="cs-filter-head">
            <span className="cs-filter-eyebrow">Filter by industry</span>
            <span className="cs-filter-total" data-total>
              {filteredStudies.length} {filteredStudies.length === 1 ? 'study' : 'studies'}
            </span>
          </div>

          {/* Filter Row */}
          <div className="cs-filter-row">
            {filterTabs.map((tab) => {
              const count = getFilterCount(tab.value)
              const isActive = activeFilter === tab.value
              return (
                <button
                  key={tab.value}
                  className={`cs-filter ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleFilterClick(tab.value)}
                  type="button"
                  data-filter={tab.value}
                >
                  {tab.name}
                  <span className="cs-filter-count">{count}</span>
                </button>
              )
            })}
          </div>

          {/* Cards List */}
          <div className="cs-list">
            {caseStudiesList.map((cs, originalIndex) => {
              const isExtra = originalIndex >= 4
              const indexInFiltered = filteredStudies.findIndex((item) => item.slug === cs.slug)
              const isVisible = indexInFiltered !== -1 && !(activeFilter === 'All' && !showAll && indexInFiltered >= 4)

              return (
                <article
                  key={cs.slug}
                  className={`cs-band ${cs.isDark ? 'is-dark' : ''} ${isExtra ? 'is-extra' : ''}`}
                  style={{ display: isVisible ? 'grid' : 'none' }}
                  data-index={originalIndex}
                  data-industry={cs.dataIndustry}
                >
                  {cs.isDark && <div className="cs-band-orb" aria-hidden="true"></div>}
                  
                  {/* Full-card link */}
                  <Link
                    href={cs.href}
                    className="cs-band-stretch"
                    aria-label={`Read the ${cs.client} case study`}
                  />

                  <div className="cs-band-id">
                    <span className="cs-band-eyebrow">
                      <Link
                        href={`/industries/${getIndustrySlug(cs.dataIndustry)}`}
                        className="cs-band-industry-link"
                        aria-label={`${cs.eyebrow} — view industry page`}
                      >
                        {cs.eyebrow}
                        <span className="cs-band-industry-arrow" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    </span>
                    <span className="cs-band-client">{cs.client}</span>
                  </div>

                  <div className="cs-band-body">
                    <h2 className="cs-band-title">{cs.title}</h2>
                    <p className="cs-band-summary">{cs.summary}</p>
                  </div>

                  <div className="cs-band-metric">
                    <div className="cs-band-metric-n">{cs.metricValue}</div>
                    <div className="cs-band-metric-l">{cs.metricLabel}</div>
                    <span className="cs-band-cta">
                      Read the case study
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path
                          d="M3 7h8M8 4l3 3-3 3"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </span>
                  </div>
                </article>
              )
            })}
          </div>

          {/* "Show all" Button */}
          <div className={`cs-showall-wrap ${!isShowAllButtonVisible ? 'is-hidden' : ''}`}>
            <button
              className={`cs-showall ${showAll ? 'is-open' : ''}`}
              onClick={() => {
                const nextShowAll = !showAll
                setShowAll(nextShowAll)
                if (!nextShowAll) {
                  const workElement = document.getElementById('work')
                  if (workElement) {
                    workElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                }
              }}
              type="button"
              data-showall
            >
              <span data-showall-label>
                {showAll ? 'Show fewer' : `Show all ${filteredStudies.length} case studies`}
              </span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── Closing CTA Section ── */}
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
                    <path
                      d="M3 7h8M8 4l3 3-3 3"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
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
