'use client'

import Link from 'next/link'

export function Articles() {
  return (
    <section className="insights-section">
      <div className="wide">
        {/* Header */}
        <div className="insights-head">
          <div>
            <h2 className="insights-title">
              Notes from <br /> <span>the bench.</span>
            </h2>
            <p className="insights-sub">
              Field notes, frameworks, and unscripted thinking from our engineers and architects.
            </p>
          </div>
          <Link className="link insights-all" href="/articles">
            All articles →
          </Link>
        </div>

        {/* Insights Grid */}
        <div className="insights-grid">
          {/* Featured Insight */}
          <Link className="insight-featured" href="/articles/million-dollar-mistake">
            <div className="insight-featured-dots" aria-hidden="true"></div>
            <div className="insight-featured-dot" aria-hidden="true"></div>
            <div className="insight-featured-top">
              <span className="insight-tag">STRATEGY</span>
            </div>
            <div>
              <h3 className="insight-featured-title">The Million-Dollar Mistake We Made With a $35 Billion Company</h3>
              <p className="insight-featured-excerpt">
                Six mistakes we made on a $35B enterprise engagement — and the lessons that now shape every partnership we run.
              </p>
              <span className="insight-featured-cta">Read the article →</span>
            </div>
          </Link>

          {/* Compact Insights List */}
          <div className="insights-compact">
            <Link className="insight-compact" href="/articles/how-we-build">
              <div className="insight-compact-top">
                <span className="insight-tag">STRATEGY</span>
              </div>
              <h3 className="insight-compact-title">How We Build AI Systems, Start to Finish</h3>
              <span className="insight-compact-cta">Read →</span>
            </Link>
            
            <Link className="insight-compact" href="/articles/ai-layoff-wave">
              <div className="insight-compact-top">
                <span className="insight-tag">STRATEGY</span>
              </div>
              <h3 className="insight-compact-title">The AI Layoff Wave Is Real. Here&apos;s What Happens Next.</h3>
              <span className="insight-compact-cta">Read →</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
