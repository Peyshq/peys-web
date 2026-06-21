'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar darkHero={false} />

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-dots" aria-hidden="true"></div>
        <div className="wide about-hero-inner">
          <h1 className="about-hero-title">
            A small studio,<br />
            <span>building serious AI.</span>
          </h1>
          <p className="about-hero-sub">
            We partner with mid-market and enterprise teams to design, build, and deploy custom AI systems. Not chatbots. Not pilots. Real systems, owned by the client, measured by the money they move.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="wide">
          <div className="about-story-text" style={{ maxWidth: '720px', margin: '0 auto' }}>
            <h2 className="about-story-title" style={{ textAlign: 'center', marginBottom: '40px' }}>About us</h2>
            <p>
              Peys was founded in 2026 with the belief that AI would change the way we work, play, and live... forever. In the early days, we were one of only a handful of teams successfully deploying production-ready systems for real-world business — this remains true to this day. While the rest of the world was treating AI like a fun new toy, we were obsessively figuring out how it can be used to provide massive leverage for real businesses.
            </p>
            <p>
              So we built a small senior team that focuses on practical execution over hype: integrating directly into the tools companies already use, building systems that are reliable in the real world, and creating long-term AI architecture that compounds over time. From autonomous workflows to intelligent data systems, we help forward-thinking companies build businesses where AI becomes part of the operating core.
            </p>
            <p>
              Today we run engagements across multiple industries from a few offices and a globally-distributed studio. Same approach every time: understand the operation, build around it, prove the ROI.
            </p>
          </div>
        </div>
      </section>

      {/* Numbers Section */}
      <section className="about-numbers">
        <div className="wide">
          <div className="about-numbers-card">
            <div className="about-numbers-disc" aria-hidden="true"></div>
            <div className="about-numbers-dots" aria-hidden="true"></div>
            <div className="about-numbers-head">
              <h2>Real systems.<br />Real receipts.</h2>
            </div>
            <div className="about-numbers-stats">
              <div className="about-numbers-stat">
                <div className="stat-v">60+</div>
                <div className="stat-l">AI systems shipped to production</div>
              </div>
              <div className="about-numbers-stat">
                <div className="stat-v">11+</div>
                <div className="stat-l">Industries in production today</div>
              </div>
              <div className="about-numbers-stat">
                <div className="stat-v is-ember">$13M+</div>
                <div className="stat-l">Total ROI produced for clients</div>
              </div>
              <div className="about-numbers-stat">
                <div className="stat-v">2026</div>
                <div className="stat-l">Founded to build serious AI</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beliefs Section */}
      <section className="about-beliefs">
        <div className="wide">
          <div className="about-beliefs-head">
            <h2 className="beliefs-title">What we believe.</h2>
            <p className="beliefs-sub">Three convictions the studio is built on. Not a mission statement. Just the things you'd notice in our work.</p>
          </div>
          <div className="about-beliefs-grid">
            <article className="belief-card">
              <div className="belief-top">
                <span className="belief-num">01</span>
                <span className="belief-dot"></span>
              </div>
              <div>
                <h3>ROI drives every decision.</h3>
                <p>Every engagement is anchored to a number — recovered revenue, cost saved, hours reclaimed. We model the math three ways before any code is written. If the math doesn't work, we say so.</p>
              </div>
            </article>
            <article className="belief-card">
              <div className="belief-top">
                <span className="belief-num">02</span>
                <span className="belief-dot"></span>
              </div>
              <div>
                <h3>Build around the operator.</h3>
                <p>We don't ask teams to learn new tools. We embed inside the practice management system, the CMS, the ERP — wherever the work already happens. The system has to feel like a weight off, not a workflow change.</p>
              </div>
            </article>
            <article className="belief-card">
              <div className="belief-top">
                <span className="belief-num">03</span>
                <span className="belief-dot"></span>
              </div>
              <div>
                <h3>Clients own everything.</h3>
                <p>Source code in their repos. Models in their name. Deployments in their cloud. We do not hold the keys to anything. The day we walk away, the system keeps running.</p>
              </div>
            </article>
          </div>
        </div>
      </section>


      {/* Careers Section */}
      <section className="about-careers" id="careers">
        <div className="wide">
          <div className="about-careers-card">
            <div>
              <h2>We're hiring across <br />strategy, engineering, and ops.</h2>
              <p>Open roles right now. We hire late and slow — the senior bar is high, and the work is real.</p>
            </div>
            <div className="about-careers-actions">
              <a className="btn btn-primary btn-lg" href="/career">
                See open roles
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </a>
              <a className="link" href="mailto:support@peys.me">support@peys.me →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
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
                <a href="/contact" className="btn btn-on-dark btn-lg">
                  Get in touch
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
