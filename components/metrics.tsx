'use client'

import Link from 'next/link'

export function Metrics() {
  return (
    <section className="manifesto-section">
      <div className="wide">
        <div className="manifesto-head">
          <h2 className="manifesto-title">
            Helping operators go from <br /> <span className="muted">"AI-curious"</span> to AI-Native.
          </h2>
        </div>
        
        <div className="manifesto-grid">
          {/* Average first-year ROI */}
          <article className="mosaic mosaic-big">
            <div className="mosaic-top">
              <span className="mosaic-eyebrow">Average first-year ROI</span>
              <div className="mosaic-dot"></div>
            </div>
            <div>
              <div className="mosaic-stat-huge">
                $1M<span className="mosaic-stat-plus">+</span>
              </div>
              <p className="mosaic-caption">
                Median projected return across all engagements from 2024-2026.
              </p>
            </div>
          </article>

          {/* Production deployments */}
          <article className="mosaic mosaic-stat">
            <span className="mosaic-eyebrow">Production deployments</span>
            <div>
              <div className="mosaic-stat-mid">60<span>+</span></div>
              <p className="mosaic-caption-small">AI systems shipped since 2024</p>
            </div>
          </article>

          {/* What we believe */}
          <article className="mosaic mosaic-dark mosaic-tall">
            <div className="mosaic-dark-texture" aria-hidden="true"></div>
            <span className="mosaic-eyebrow-dark">What we believe</span>
            <p className="mosaic-statement">
              The companies that win the next decade will be the ones that take a <em className="ember-em">first principles</em> approach to AI implementation.
            </p>
          </article>

          {/* Industries in production */}
          <article className="mosaic mosaic-stat">
            <span className="mosaic-eyebrow">Industries in production</span>
            <div>
              <div className="mosaic-stat-mid">11<span>+</span></div>
              <p className="mosaic-caption-small">From legal to manufacturing</p>
            </div>
          </article>

          {/* We chase ROI, not hype */}
          <article className="mosaic mosaic-dark mosaic-wide">
            <p className="mosaic-money">
              We chase ROI,<br />not hype.
            </p>
            <div className="mosaic-money-stats">
              <div>
                <div className="mosaic-money-num">$300K</div>
                <div className="mosaic-money-label">Avg. cost savings</div>
              </div>
              <div>
                <div className="mosaic-money-num">4–8wk</div>
                <div className="mosaic-money-label">To first production system</div>
              </div>
            </div>
          </article>

          {/* Rule one */}
          <article className="mosaic mosaic-stat">
            <span className="mosaic-eyebrow">Rule one</span>
            <p className="mosaic-rule">Data flow matters more than data readiness.</p>
            <Link className="link mosaic-rule-link" href="/articles/million-dollar-mistake">
              Read the principle →
            </Link>
          </article>
        </div>
      </div>
    </section>
  )
}
