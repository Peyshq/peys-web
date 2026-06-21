'use client'

export function Principles() {
  return (
    <section className="approach-section">
      <div className="wide">
        {/* Header */}
        <div className="approach-head">
          <h2 className="approach-title">
            How we work,<br />every time.
          </h2>
          <p className="approach-sub">
            Four core principles refined across <em className="ink-em">60+ production deployments</em>. Same value, scaled to fit a five-person ops team or a global supply chain.
          </p>
        </div>

        {/* Principles Grid */}
        <div className="approach-grid">
          {/* Card 01 */}
          <article className="approach-card">
            <span className="approach-num">01</span>
            <div>
              <h3 className="approach-card-title">ROI-focused</h3>
              <p className="approach-card-body">
                Every system we ship is tied to a measurable return. Three-scenario math up front — conservative, expected, aggressive. We ship against the number.
              </p>
            </div>
          </article>

          {/* Card 02 */}
          <article className="approach-card">
            <span className="approach-num">02</span>
            <div>
              <h3 className="approach-card-title">Speed to value</h3>
              <p className="approach-card-body">
                First production system in 4–8 weeks from signed SOW. No nine-month discovery, no prompt-and-pray. Each cycle ships before the next one starts.
              </p>
            </div>
          </article>

          {/* Card 03 */}
          <article className="approach-card">
            <span className="approach-num">03</span>
            <div>
              <h3 className="approach-card-title">Risk-mitigated</h3>
              <p className="approach-card-body">
                Progressive deployment, measurable modules, reversible decisions. No runaway scope, no surprise integrations, no infinite cost ceilings.
              </p>
            </div>
          </article>

          {/* Card 04 */}
          <article className="approach-card">
            <span className="approach-num">04</span>
            <div>
              <h3 className="approach-card-title">Built for you</h3>
              <p className="approach-card-body">
                Designed around how your business actually runs. Your tools, your data, your auth, your controls. Never an off-the-shelf retrofit.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
