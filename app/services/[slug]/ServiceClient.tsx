'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

interface Stat {
  value: string
  label: string
}

interface Outcome {
  number: string
  title: string
  description: string
  isEmber?: boolean
}

interface Phase {
  number: string
  title: string
  label: string
  description: string
  items: string[]
}

export interface ServiceData {
  slug: string
  badge: string
  title: string
  subtitle: string
  promiseTitle: string
  promiseSub: string
  stats: Stat[]
  outcomesTitle: string
  outcomesSub: string
  outcomes: Outcome[]
  phasesTitle: string
  phasesSub: string
  phases: Phase[]
  fitTitle: string
  fitRight: string[]
  fitNot: string[]
  ladderActive: number
}

export default function ServiceClient({ data }: { data: ServiceData }) {
  const [activePhase, setActivePhase] = useState<number>(0)

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar darkHero={false} />

      {/* ── 1. Hero ── */}
      <section className="svc-hero" data-astro-cid-gj64mmxn>
        <div className="svc-hero-dots" aria-hidden="true" data-astro-cid-gj64mmxn></div>
        <div className="wide svc-hero-inner" data-astro-cid-gj64mmxn>
          <div className="svc-hero-chip" data-astro-cid-gj64mmxn>
            <span className="svc-hero-chip-dot" aria-hidden="true" data-astro-cid-gj64mmxn></span>
            {data.badge}
          </div>
          <div className="svc-hero-grid" data-astro-cid-gj64mmxn>
            <h1 className="svc-hero-title" dangerouslySetInnerHTML={{ __html: data.title }} data-astro-cid-gj64mmxn />
            <div className="svc-hero-aside" data-astro-cid-gj64mmxn>
              <p className="svc-hero-sub" data-astro-cid-gj64mmxn>
                {data.subtitle}
              </p>
              <div className="svc-hero-actions" data-astro-cid-gj64mmxn>
                <Link className="btn btn-primary btn-lg" href="/contact" data-astro-cid-gj64mmxn>
                  Get in touch
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" data-astro-cid-gj64mmxn>
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-gj64mmxn></path>
                  </svg>
                </Link>
                <a className="btn btn-secondary btn-lg" href="#whats-inside" data-astro-cid-gj64mmxn>What's inside</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Promise Section ── */}
      <section className="svc-promise" id="whats-inside" data-astro-cid-gj64mmxn>
        <div className="wide" data-astro-cid-gj64mmxn>
          <div className="svc-promise-card" data-astro-cid-gj64mmxn>
            <div className="svc-promise-dots" aria-hidden="true" data-astro-cid-gj64mmxn></div>
            <div className="svc-promise-disc" aria-hidden="true" data-astro-cid-gj64mmxn></div>
            <div className="svc-promise-top" data-astro-cid-gj64mmxn>
              <h2 dangerouslySetInnerHTML={{ __html: data.promiseTitle }} data-astro-cid-gj64mmxn />
              <p data-astro-cid-gj64mmxn>
                {data.promiseSub}
              </p>
            </div>
            <div className="svc-promise-stats" data-astro-cid-gj64mmxn>
              {data.stats.map((stat, idx) => (
                <div key={idx} data-astro-cid-gj64mmxn>
                  <div className="svc-promise-stat-v" data-astro-cid-gj64mmxn>{stat.value}</div>
                  <div className="svc-promise-stat-l" data-astro-cid-gj64mmxn>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Outcomes Section ── */}
      <section className="svc-outcomes" data-astro-cid-gj64mmxn>
        <div className="wide" data-astro-cid-gj64mmxn>
          <div className="svc-head text-center" data-astro-cid-gj64mmxn>
            <h2 dangerouslySetInnerHTML={{ __html: data.outcomesTitle }} data-astro-cid-gj64mmxn />
            <p data-astro-cid-gj64mmxn>
              {data.outcomesSub}
            </p>
          </div>
          <div className="svc-outcomes-grid" data-astro-cid-gj64mmxn>
            {data.outcomes.map((outcome, idx) => (
              <article key={idx} className="svc-outcome" data-astro-cid-gj64mmxn>
                <div className="svc-outcome-top" data-astro-cid-gj64mmxn>
                  <span className={`svc-outcome-dot ${outcome.isEmber ? 'is-ember' : ''}`} data-astro-cid-gj64mmxn></span>
                  <span className="svc-outcome-num" data-astro-cid-gj64mmxn>{outcome.number}</span>
                </div>
                <div data-astro-cid-gj64mmxn>
                  <h3 data-astro-cid-gj64mmxn>{outcome.title}</h3>
                  <p data-astro-cid-gj64mmxn>{outcome.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Phases Section ── */}
      <section className="svc-phases" data-astro-cid-gj64mmxn>
        <div className="wide" data-astro-cid-gj64mmxn>
          <div className="svc-head" data-astro-cid-gj64mmxn>
            <h2 data-astro-cid-gj64mmxn>
              {data.phasesTitle}
            </h2>
            <p data-astro-cid-gj64mmxn>
              {data.phasesSub}
            </p>
          </div>
          <div className="svc-phases-list" data-astro-cid-gj64mmxn>
            {data.phases.map((phase, idx) => {
              const isOpen = activePhase === idx
              return (
                <article
                  key={idx}
                  className={`svc-phase ${isOpen ? 'is-open' : ''}`}
                  onClick={() => setActivePhase(idx)}
                  style={{ cursor: 'pointer' }}
                  data-astro-cid-gj64mmxn
                >
                  <header className="svc-phase-header" data-astro-cid-gj64mmxn>
                    <div className="svc-phase-n" data-astro-cid-gj64mmxn>{phase.number}</div>
                    <h3 data-astro-cid-gj64mmxn>{phase.title}</h3>
                    <span className="svc-phase-label" data-astro-cid-gj64mmxn>{phase.label}</span>
                    <div className="svc-phase-plus" data-astro-cid-gj64mmxn>
                      {isOpen ? '−' : '+'}
                    </div>
                  </header>
                  <div
                    className="svc-phase-body"
                    style={{
                      maxHeight: isOpen ? '1000px' : '0px',
                      overflow: 'hidden',
                      transition: 'max-height 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                    data-astro-cid-gj64mmxn
                  >
                    <div className="svc-phase-body-inner" data-astro-cid-gj64mmxn>
                      <p data-astro-cid-gj64mmxn>
                        {phase.description}
                      </p>
                      <ul data-astro-cid-gj64mmxn>
                        {phase.items.map((item, itemIdx) => (
                          <li key={itemIdx} data-astro-cid-gj64mmxn>
                            <span className="svc-phase-item-dot" data-astro-cid-gj64mmxn></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 5. Fit Section ── */}
      <section className="svc-fit" data-astro-cid-gj64mmxn>
        <div className="wide" data-astro-cid-gj64mmxn>
          <div className="svc-head" data-astro-cid-gj64mmxn>
            <h2 data-astro-cid-gj64mmxn>
              {data.fitTitle}
            </h2>
          </div>
          <div className="svc-fit-grid" data-astro-cid-gj64mmxn>
            <article className="svc-fit-card is-right" data-astro-cid-gj64mmxn>
              <h3 data-astro-cid-gj64mmxn>
                <span className="svc-fit-marker" aria-hidden="true" data-astro-cid-gj64mmxn></span>
                Right for you if...
              </h3>
              <ul data-astro-cid-gj64mmxn>
                {data.fitRight.map((item, idx) => (
                  <li key={idx} data-astro-cid-gj64mmxn>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" data-astro-cid-gj64mmxn>
                      <path d="M4 9l3 3 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-gj64mmxn></path>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="svc-fit-card is-not" data-astro-cid-gj64mmxn>
              <h3 data-astro-cid-gj64mmxn>
                <span className="svc-fit-marker" aria-hidden="true" data-astro-cid-gj64mmxn></span>
                Maybe not yet if...
              </h3>
              <ul data-astro-cid-gj64mmxn>
                {data.fitNot.map((item, idx) => (
                  <li key={idx} data-astro-cid-gj64mmxn>
                    <span className="svc-fit-ring" aria-hidden="true" data-astro-cid-gj64mmxn></span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ── 6. Ladder Section ── */}
      <section className="svc-ladder" id="ladder" data-astro-cid-gj64mmxn>
        <div className="wide" data-astro-cid-gj64mmxn>
          <div className="svc-head" data-astro-cid-gj64mmxn>
            <h2 
              dangerouslySetInnerHTML={{
                __html: data.slug === 'ai-leadership-workshop'
                  ? 'Where the<br/>workshop fits.'
                  : data.slug === 'custom-ai-blueprint'
                  ? 'Where the<br/>Blueprint fits.'
                  : data.slug === 'ai-engineering'
                  ? 'Where a<br/>Project fits.'
                  : 'Where the<br/>partnership fits.'
              }}
              data-astro-cid-gj64mmxn
            />
            <p data-astro-cid-gj64mmxn>
              {data.slug === 'ai-leadership-workshop'
                ? 'A natural starting point. Most teams who run the workshop graduate into a Blueprint within a quarter.'
                : data.slug === 'custom-ai-blueprint'
                ? 'The foundation. Most projects we ship start with a Blueprint — but the Blueprint stands on its own.'
                : data.slug === 'ai-engineering'
                ? 'The build. Often follows a Blueprint; sometimes runs concurrently with a Partnership as a single module.'
                : 'The compounding option. Can start day one, or after a Blueprint or a Project.'}
            </p>
          </div>
          <div className="svc-ladder-list" data-astro-cid-gj64mmxn>
            <Link href="/services/ai-leadership-workshop" className={`svc-ladder-card ${data.ladderActive === 0 ? 'is-active' : ''}`} data-astro-cid-gj64mmxn>
              <div className="svc-ladder-num" data-astro-cid-gj64mmxn>01</div>
              <div className="svc-ladder-body" data-astro-cid-gj64mmxn>
                <span className="svc-ladder-tier" data-astro-cid-gj64mmxn>Entry</span>
                <h3 data-astro-cid-gj64mmxn>Get every exec on the same page about AI.</h3>
                <p data-astro-cid-gj64mmxn>Two sessions. Your team walks out aligned, with an action plan.</p>
              </div>
              <span className="svc-ladder-cta" data-astro-cid-gj64mmxn>
                {data.ladderActive === 0 ? 'You are here' : 'Learn more'}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" data-astro-cid-gj64mmxn>
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-gj64mmxn></path>
                </svg>
              </span>
            </Link>

            <Link href="/services/custom-ai-blueprint" className={`svc-ladder-card ${data.ladderActive === 1 ? 'is-active' : ''}`} data-astro-cid-gj64mmxn>
              <div className="svc-ladder-num" data-astro-cid-gj64mmxn>02</div>
              <div className="svc-ladder-body" data-astro-cid-gj64mmxn>
                <span className="svc-ladder-tier" data-astro-cid-gj64mmxn>Foundation</span>
                <h3 data-astro-cid-gj64mmxn>Stop guessing. Start with the math.</h3>
                <p data-astro-cid-gj64mmxn>A 2–6 week audit + plan that makes the right build obvious.</p>
              </div>
              <span className="svc-ladder-cta" data-astro-cid-gj64mmxn>
                {data.ladderActive === 1 ? 'You are here' : 'Learn more'}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" data-astro-cid-gj64mmxn>
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-gj64mmxn></path>
                </svg>
              </span>
            </Link>

            <Link href="/services/ai-engineering" className={`svc-ladder-card ${data.ladderActive === 2 ? 'is-active' : ''}`} data-astro-cid-gj64mmxn>
              <div className="svc-ladder-num" data-astro-cid-gj64mmxn>03</div>
              <div className="svc-ladder-body" data-astro-cid-gj64mmxn>
                <span className="svc-ladder-tier" data-astro-cid-gj64mmxn>Build</span>
                <h3 data-astro-cid-gj64mmxn>Built around your business. Owned by you.</h3>
                <p data-astro-cid-gj64mmxn>A production-ready AI system that lives inside your stack.</p>
              </div>
              <span className="svc-ladder-cta" data-astro-cid-gj64mmxn>
                {data.ladderActive === 2 ? 'You are here' : 'Learn more'}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" data-astro-cid-gj64mmxn>
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-gj64mmxn></path>
                </svg>
              </span>
            </Link>

            <Link href="/services/ai-partnership" className={`svc-ladder-card ${data.ladderActive === 3 ? 'is-active' : ''}`} data-astro-cid-gj64mmxn>
              <div className="svc-ladder-num" data-astro-cid-gj64mmxn>04</div>
              <div className="svc-ladder-body" data-astro-cid-gj64mmxn>
                <span className="svc-ladder-tier" data-astro-cid-gj64mmxn>Ongoing</span>
                <h3 data-astro-cid-gj64mmxn>An AI department, embedded in your business.</h3>
                <p data-astro-cid-gj64mmxn>A dedicated team shipping projects and paid on outcomes.</p>
              </div>
              <span className="svc-ladder-cta" data-astro-cid-gj64mmxn>
                {data.ladderActive === 3 ? 'You are here' : 'Learn more'}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" data-astro-cid-gj64mmxn>
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-gj64mmxn></path>
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. Closing CTA ── */}
      <section id="book-a-call-cta" className="closing-cta" data-astro-cid-3y34dvtc>
        <div className="wide" data-astro-cid-3y34dvtc>
          <div className="closing-card" data-astro-cid-3y34dvtc>
            <div className="closing-disc" aria-hidden="true" data-astro-cid-3y34dvtc></div>
            <div className="closing-dots" aria-hidden="true" data-astro-cid-3y34dvtc></div>
            <div className="closing-top" data-astro-cid-3y34dvtc>
              <h2 className="closing-title" data-astro-cid-3y34dvtc>
                Ready to become<br/><span>AI-Native?</span>
              </h2>
            </div>
            <div className="closing-bottom" data-astro-cid-3y34dvtc>
              <p className="closing-sub" data-astro-cid-3y34dvtc>
                Book a 30-minute conversation. We'll map the highest-leverage workflows in your business and tell you whether AI is the right answer.
              </p>
              <div className="closing-actions" data-astro-cid-3y34dvtc>
                <Link href="/contact" className="btn btn-on-dark btn-lg" data-astro-cid-3y34dvtc>
                  Get in touch
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" data-astro-cid-3y34dvtc>
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-3y34dvtc></path>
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
