'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

interface Role {
  slug: string
  title: string
  description: string
  location: string
  type: string
}

const openRoles: Role[] = [
  {
    slug: 'career-1',
    title: 'Full Stack AI Engineer',
    description: 'Build production AI systems end-to-end — from backend architecture and agent orchestration to the interfaces operators actually use.',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    slug: 'career-2',
    title: 'Data Scientist',
    description: 'Turn client data into the foundation for production AI — workflow analysis, ROI modeling, evals, and the measurement layer behind every system we ship.',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    slug: 'career-3',
    title: 'Enterprise Account Executive',
    description: 'Own the full enterprise sales cycle for our AI Technology Partner offer — six- and seven-figure engagements with mid-market and enterprise operators.',
    location: 'Remote (US)',
    type: 'Full-time',
  },
  {
    slug: 'career-4',
    title: 'Enterprise Solutions Architect',
    description: 'Lead Custom AI Blueprint engagements end-to-end — embed inside the client, map every workflow, build the ROI model, and design the systems we ship.',
    location: 'Remote (US)',
    type: 'Full-time',
  },
]

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar darkHero={false} />

      {/* ── 1. Hero ── */}
      <section className="careers-hero" data-astro-cid-fumaiwkd>
        <div className="wide careers-hero-inner" data-astro-cid-fumaiwkd>
          <h1 className="careers-hero-title" data-astro-cid-fumaiwkd>Join our studio</h1>
          <p className="careers-hero-sub" data-astro-cid-fumaiwkd>
            We're hiring builders who want to ship production AI systems for real businesses — not chase the next demo cycle.
          </p>
        </div>
      </section>

      {/* ── 2. Shape Section ── */}
      <section className="careers-shape" data-astro-cid-fumaiwkd>
        <div className="wide" data-astro-cid-fumaiwkd>
          <div className="careers-shape-head" data-astro-cid-fumaiwkd>
            <h2 className="careers-shape-title" data-astro-cid-fumaiwkd>
              The shape of<br />
              <span>working here.</span>
            </h2>
            <p className="careers-shape-sub" data-astro-cid-fumaiwkd>
              We're an AI-Native transformation partner. We embed alongside leadership teams, learn how the business actually runs, and design the custom AI systems that make it run better. If that sounds like the work you want to do, here's what to expect.
            </p>
          </div>
          <div className="careers-shape-grid" data-astro-cid-fumaiwkd>
            <article className="shape-card" data-astro-cid-fumaiwkd>
              <span className="shape-num" data-astro-cid-fumaiwkd>01</span>
              <h3>Real systems, real stakes</h3>
              <p>Every system we ship is tied to a number on the P&L. We measure impact before the build and track it after we ship.</p>
            </article>
            <article className="shape-card" data-astro-cid-fumaiwkd>
              <span className="shape-num" data-astro-cid-fumaiwkd>02</span>
              <h3>Senior bar, small team</h3>
              <p>Everyone you'll work with has shipped production systems. No juniors in name only. We hire late and slow.</p>
            </article>
            <article className="shape-card" data-astro-cid-fumaiwkd>
              <span className="shape-num" data-astro-cid-fumaiwkd>03</span>
              <h3>Spec-driven, agentic</h3>
              <p>Our engineering team runs a custom harness that ships production-grade features at extreme speed. Specs in, tested systems out.</p>
            </article>
            <article className="shape-card" data-astro-cid-fumaiwkd>
              <span className="shape-num" data-astro-cid-fumaiwkd>04</span>
              <h3>Embedded with operators</h3>
              <p>Our Solutions Architects work inside the operations they're transforming. The math is the brief.</p>
            </article>
            <article className="shape-card" data-astro-cid-fumaiwkd>
              <span className="shape-num" data-astro-cid-fumaiwkd>05</span>
              <h3>Ownership from day one</h3>
              <p>Real compensation, real impact. The repo, the deployments, and the credit all belong to the team that ships.</p>
            </article>
            <article className="shape-card" data-astro-cid-fumaiwkd>
              <span className="shape-num" data-astro-cid-fumaiwkd>06</span>
              <h3>Built for the long arc</h3>
              <p>We partner with clients for years, not months. The work compounds, and so does the leverage.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── 3. Open Roles ── */}
      <section className="careers-roles" id="open-positions" data-astro-cid-fumaiwkd>
        <div className="wide" data-astro-cid-fumaiwkd>
          <div className="careers-roles-head" data-astro-cid-fumaiwkd>
            <h2>Open roles.</h2>
            <p>See below for open positions. We hire high agency individuals with a proven track record of success.</p>
          </div>
          <div className="careers-roles-list" data-astro-cid-fumaiwkd>
            {openRoles.map((role) => (
              <Link key={role.slug} href={`/career/${role.slug}`} className="role-card" data-astro-cid-fumaiwkd>
                <div className="role-card-main" data-astro-cid-fumaiwkd>
                  <h3>{role.title}</h3>
                  <p>{role.description}</p>
                </div>
                <div className="role-card-meta" data-astro-cid-fumaiwkd>
                  <span>{role.location}</span>
                  <span>·</span>
                  <span>{role.type}</span>
                </div>
                <div className="role-card-arrow" aria-hidden="true" data-astro-cid-fumaiwkd>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" data-astro-cid-fumaiwkd>
                    <path d="M5 9h8M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-fumaiwkd></path>
                  </svg>
                </div>
              </Link>
            ))}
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
