'use client'

import Link from 'next/link'

const caseStudies = [
  {
    counter: 'CASE STUDY · 01',
    industry: 'PRE/3 · REAL ESTATE',
    metric: '30 → 5 min',
    isEmber: true,
    title: 'An AI underwriting agent for multifamily acquisitions.',
    stats: [
      { num: '6×', label: 'Faster underwriting' },
      { num: '90%+', label: 'Extraction accuracy' },
      { num: '100+', label: 'Broker formats handled' }
    ],
    link: '/case-studies/pre3'
  },
  {
    counter: 'CASE STUDY · 02',
    industry: '4AM MEDIA · E-COMMERCE',
    metric: '$200K/mo',
    isEmber: false,
    title: 'High-volume support, turned into a revenue engine.',
    stats: [
      { num: '$200K/mo', label: 'Recovered revenue' },
      { num: '87%', label: 'Support cost cut' },
      { num: '40K+', label: 'Tickets/mo' }
    ],
    link: '/case-studies/4am-media'
  },
  {
    counter: 'CASE STUDY · 03',
    industry: 'SANCTIFAI DENTAL · HEALTHCARE',
    metric: '50%+',
    isEmber: false,
    title: 'End-to-end claims processing, replacing manual billing.',
    stats: [
      { num: '50%+', label: 'Clearinghouse cost cut' },
      { num: '500+', label: 'CDT codes' },
      { num: '2', label: 'Practices live' }
    ],
    link: '/case-studies/sanctifai-dental'
  }
]

export function CaseStudies() {
  return (
    <section id="work" className="work-section">
      <div className="wide">
        {/* Header */}
        <div className="work-head">
          <div>
            <h2 className="work-title">Selected work.</h2>
            <p className="work-sub">Real results from organizations that trusted us to ship custom AI systems.</p>
          </div>
          <Link className="link work-all" href="/case-studies">
            View all case studies →
          </Link>
        </div>

        {/* Case Studies Grid */}
        <div className="work-grid">
          {caseStudies.map((cs, idx) => (
            <article key={idx} className="work-card">
              <Link href={cs.link} className="work-card-link">
                <div className="work-card-header">
                  <div className="work-card-grid-bg" aria-hidden="true"></div>
                  <div className="work-card-header-top">
                    <span className="work-card-counter">{cs.counter}</span>
                    <span className="work-card-industry">{cs.industry}</span>
                  </div>
                  <div className={`work-card-metric ${cs.isEmber ? 'is-ember' : ''}`}>{cs.metric}</div>
                </div>
                
                <div className="work-card-body">
                  <p className="work-card-title">{cs.title}</p>
                  <dl className="work-card-stats">
                    {cs.stats.map((stat, sIdx) => (
                      <div key={sIdx}>
                        <dt>{stat.num}</dt>
                        <dd>{stat.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <span className="link work-card-cta">View case study →</span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Unified Testimonial Block */}
        <div className="work-testimonial">
          <div className="work-testimonial-grid">
            <div>
              <div className="work-testimonial-dot" aria-hidden="true"></div>
              <p className="work-testimonial-quote">
                &quot;Peys helped us cut $35K a month in customer support outsourcing costs. 90% of tickets are handled autonomously now. We&apos;re projecting <strong>over a million dollars in ROI this year</strong> when you combine the cost savings with retained revenue... <strong>Couldn&apos;t be happier with this team.</strong>&quot;
              </p>
              <footer className="work-testimonial-foot">
                <div>
                  <div className="work-testimonial-name">Brendan P.</div>
                  <div className="work-testimonial-role">VP · 4AM Media</div>
                </div>
              </footer>
            </div>
            
            <aside className="work-testimonial-result">
              <span className="work-testimonial-result-label">The result</span>
              <div className="work-testimonial-result-num">
                $1M<span>+</span>
              </div>
              <p className="work-testimonial-result-desc">in projected first-year ROI</p>
              <Link className="link" href="/case-studies/4am-media">
                Read the 4AM Media story →
              </Link>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
