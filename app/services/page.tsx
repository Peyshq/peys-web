import { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Services | Peys',
  description: 'Four ways to bring AI into your business — from an executive workshop through a long-term embedded partnership.',
  openGraph: {
    title: 'Services | Peys',
    description: 'Four ways to bring AI into your business — from an executive workshop through a long-term embedded partnership.',
  }
}

export default function ServicesOverviewPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar darkHero={false} />

      {/* ── 1. Hero Section ── */}
      <section className="svc-landing-hero">
        <div className="svc-landing-hero-dots" aria-hidden="true"></div>
        <div className="wide svc-landing-hero-inner">
          <h1 className="svc-landing-title">
            Four ways to bring AI<br />
            <span>into your business.</span>
          </h1>
          <div className="svc-landing-head">
            <p className="svc-landing-sub">
              Whether you're aligning your leadership team, validating a single opportunity, building a custom system, or running an AI department long-term — there's an engagement that fits where you are. Each one is designed to stand alone or feed into the next.
            </p>
            <div className="svc-landing-actions">
              <Link className="btn btn-primary btn-lg" href="/contact">
                Get in touch
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </Link>
              <a className="btn btn-secondary btn-lg" href="#ladder">Compare</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Ladder Section ── */}
      <section id="ladder" className="svc-landing-ladder">
        <div className="wide svc-landing-ladder-stack">
          {/* Tier 01: Workshop */}
          <Link href="/services/ai-leadership-workshop" className="svc-ladder-row">
            <div className="svc-ladder-row-meta">
              <div className="svc-ladder-row-n">01</div>
              <span className="svc-ladder-row-tier">Entry</span>
            </div>
            <div className="svc-ladder-row-body">
              <h2>Get every exec on the same page about AI.</h2>
              <p>Two sessions. Your team walks out aligned, with an action plan.</p>
            </div>
            <div className="svc-ladder-row-cta">
              <span className="svc-ladder-row-name">AI Leadership Workshop</span>
              <span className="svc-ladder-row-arrow">
                Learn more
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </span>
            </div>
          </Link>

          {/* Tier 02: Blueprint */}
          <Link href="/services/custom-ai-blueprint" className="svc-ladder-row">
            <div className="svc-ladder-row-meta">
              <div className="svc-ladder-row-n">02</div>
              <span className="svc-ladder-row-tier">Foundation</span>
            </div>
            <div className="svc-ladder-row-body">
              <h2>Stop guessing. Start with the math.</h2>
              <p>A 2–6 week audit + plan that makes the right build obvious.</p>
            </div>
            <div className="svc-ladder-row-cta">
              <span className="svc-ladder-row-name">Custom AI Blueprint</span>
              <span className="svc-ladder-row-arrow">
                Learn more
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </span>
            </div>
          </Link>

          {/* Tier 03: Engineering */}
          <Link href="/services/ai-engineering" className="svc-ladder-row">
            <div className="svc-ladder-row-meta">
              <div className="svc-ladder-row-n">03</div>
              <span className="svc-ladder-row-tier">Build</span>
            </div>
            <div className="svc-ladder-row-body">
              <h2>Built around your business. Owned by you.</h2>
              <p>A production-ready AI system that lives inside your stack.</p>
            </div>
            <div className="svc-ladder-row-cta">
              <span className="svc-ladder-row-name">Custom AI Project</span>
              <span className="svc-ladder-row-arrow">
                Learn more
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </span>
            </div>
          </Link>

          {/* Tier 04: Partnership */}
          <Link href="/services/ai-partnership" className="svc-ladder-row is-dark">
            <div className="svc-ladder-row-disc" aria-hidden="true"></div>
            <div className="svc-ladder-row-dots" aria-hidden="true"></div>
            <div className="svc-ladder-row-meta">
              <div className="svc-ladder-row-n is-ember">04</div>
              <span className="svc-ladder-row-tier">Ongoing</span>
            </div>
            <div className="svc-ladder-row-body">
              <h2>An AI department, embedded in your business.</h2>
              <p>A dedicated team shipping projects and paid on outcomes.</p>
            </div>
            <div className="svc-ladder-row-cta">
              <span className="svc-ladder-row-name">AI Technology Partnership</span>
              <span className="svc-ladder-row-arrow">
                Learn more
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ── 3. Decision Section ── */}
      <section className="svc-landing-decision">
        <div className="wide">
          <h2 className="svc-landing-decision-title">
            Not sure which one<br />
            <span>fits where you are?</span>
          </h2>
          <div className="svc-landing-decision-grid">
            <article className="svc-decision-card">
              <p className="svc-decision-q">"We're aligning the leadership team first."</p>
              <div>
                <p className="svc-decision-a">Start with the Workshop.</p>
                <Link className="link" href="/services/ai-leadership-workshop">AI Leadership Workshop →</Link>
              </div>
            </article>
            <article className="svc-decision-card">
              <p className="svc-decision-q">"We have a sense of where AI fits, but want the math."</p>
              <div>
                <p className="svc-decision-a">Run the Blueprint first.</p>
                <Link className="link" href="/services/custom-ai-blueprint">Custom AI Blueprint →</Link>
              </div>
            </article>
            <article className="svc-decision-card">
              <p className="svc-decision-q">"We know what to build — let's ship it."</p>
              <div>
                <p className="svc-decision-a">Start with a Project, or sign on long-term.</p>
                <Link className="link" href="/services/ai-engineering">Project or Partnership →</Link>
              </div>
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
