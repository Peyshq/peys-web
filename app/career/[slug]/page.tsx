import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { ApplyForm } from './ApplyForm'

interface RoleData {
  slug: string
  title: string
  role_title: string
  sub: string
  chips: string[]
  body_html: string
}

// ── Inline career data (no external JSON dependency) ──────────────────────────
const careersData: Record<string, RoleData> = {
  'career-1': {
    slug: 'career-1',
    title: 'Full Stack AI Engineer | Peys',
    role_title: 'Full Stack AI Engineer',
    sub: 'Build production AI systems end-to-end — from backend architecture and agent orchestration to the interfaces operators actually use.',
    chips: ['Engineering', 'Full-time', 'Remote'],
    body_html: `
      <section class="role-body wide">
        <div class="role-prose">
          <h2>About the role</h2>
          <p>We're looking for a senior full-stack engineer who wants to ship real AI systems — not demos. You'll work directly with clients, embed in their operations, and build the systems that run their business. Everything we ship is production-grade and client-owned from day one.</p>

          <h2>What you'll do</h2>
          <ul>
            <li>Design and build end-to-end AI systems — from data pipelines and agent orchestration to the operator interfaces teams use daily</li>
            <li>Integrate directly into client stacks: CRMs, ERPs, databases, and custom APIs</li>
            <li>Own the full engineering lifecycle: scoping, architecture, build, and post-deployment tuning</li>
            <li>Work alongside Solutions Architects to translate business workflows into reliable AI systems</li>
            <li>Maintain and improve live systems as the AI landscape evolves</li>
          </ul>

          <h2>What we're looking for</h2>
          <ul>
            <li>5+ years of production engineering experience — you've shipped real systems at scale</li>
            <li>Strong command of TypeScript/Python and modern AI frameworks (LangChain, LlamaIndex, or similar)</li>
            <li>Experience integrating with LLM APIs (OpenAI, Anthropic, Gemini) in production environments</li>
            <li>Comfort working across the stack: databases, backend APIs, and client-facing interfaces</li>
            <li>High agency — you figure things out and move fast without needing hand-holding</li>
          </ul>

          <h2>Nice to have</h2>
          <ul>
            <li>Experience with agentic systems, RAG pipelines, or multi-model orchestration</li>
            <li>Consulting or client-facing engineering background</li>
            <li>Familiarity with enterprise compliance and security requirements</li>
          </ul>
        </div>

        <div class="role-glance">
          <h3>At a glance</h3>
          <ul class="role-glance-list">
            <li><span>Role</span><span>Full Stack AI Engineer</span></li>
            <li><span>Type</span><span>Full-time</span></li>
            <li><span>Location</span><span>Remote</span></li>
            <li><span>Team</span><span>Engineering</span></li>
          </ul>
          <a href="#apply" class="btn btn-primary">Apply now</a>
        </div>
      </section>
    `,
  },

  'career-2': {
    slug: 'career-2',
    title: 'Data Scientist | Peys',
    role_title: 'Data Scientist',
    sub: 'Turn client data into the foundation for production AI — workflow analysis, ROI modeling, evals, and the measurement layer behind every system we ship.',
    chips: ['Data', 'Full-time', 'Remote'],
    body_html: `
      <section class="role-body wide">
        <div class="role-prose">
          <h2>About the role</h2>
          <p>We need a data scientist who thinks in business outcomes, not just model metrics. You'll be the measurement layer across every engagement — building the ROI models that justify builds, the evals that prove systems work, and the dashboards that track impact after launch.</p>

          <h2>What you'll do</h2>
          <ul>
            <li>Build ROI models and workflow analyses that anchor every engagement to a measurable business outcome</li>
            <li>Design and run evals to test AI system performance before and after deployment</li>
            <li>Translate client data (SQL databases, spreadsheets, APIs) into clean foundations for AI pipelines</li>
            <li>Create reporting dashboards that track KPIs post-launch</li>
            <li>Work with engineering to tune models and improve system performance over time</li>
          </ul>

          <h2>What we're looking for</h2>
          <ul>
            <li>3+ years working with real-world business data — you know messy data and how to clean it</li>
            <li>Strong SQL, Python (pandas, scikit-learn), and data visualization skills</li>
            <li>Experience building business cases and ROI models, not just ML experiments</li>
            <li>Ability to communicate findings clearly to non-technical stakeholders</li>
            <li>Analytical mindset — you measure what matters and ignore what doesn't</li>
          </ul>

          <h2>Nice to have</h2>
          <ul>
            <li>Experience with LLM evaluation frameworks</li>
            <li>Background in operations research or process optimization</li>
            <li>Consulting experience or client-facing roles</li>
          </ul>
        </div>

        <div class="role-glance">
          <h3>At a glance</h3>
          <ul class="role-glance-list">
            <li><span>Role</span><span>Data Scientist</span></li>
            <li><span>Type</span><span>Full-time</span></li>
            <li><span>Location</span><span>Remote</span></li>
            <li><span>Team</span><span>Data</span></li>
          </ul>
          <a href="#apply" class="btn btn-primary">Apply now</a>
        </div>
      </section>
    `,
  },

  'career-3': {
    slug: 'career-3',
    title: 'Enterprise Account Executive | Peys',
    role_title: 'Enterprise Account Executive',
    sub: 'Own the full enterprise sales cycle for our AI Technology Partner offer — six- and seven-figure engagements with mid-market and enterprise operators.',
    chips: ['Sales', 'Full-time', 'Remote (US)'],
    body_html: `
      <section class="role-body wide">
        <div class="role-prose">
          <h2>About the role</h2>
          <p>We need a closer who understands enterprise software, can navigate complex buying committees, and knows how to sell transformation — not software licenses. You'll own the full sales cycle from prospecting through signed SOW for our highest-value engagements.</p>

          <h2>What you'll do</h2>
          <ul>
            <li>Own pipeline development, qualification, and close for six- and seven-figure AI transformation engagements</li>
            <li>Navigate complex enterprise buying processes — economic buyers, legal, IT security, and procurement</li>
            <li>Partner with Solutions Architects to scope and present technical proposals</li>
            <li>Build long-term relationships with VP- and C-suite decision makers</li>
            <li>Represent Peys at industry events and through outbound prospecting</li>
          </ul>

          <h2>What we're looking for</h2>
          <ul>
            <li>5+ years of enterprise B2B sales experience with demonstrated quota attainment</li>
            <li>Experience selling professional services, consulting, or complex software — not commodities</li>
            <li>Comfortable discussing AI, automation, and business operations at a strategic level</li>
            <li>High EQ and the ability to build trust with senior executives quickly</li>
            <li>Self-directed — you build your own pipeline and know how to move deals</li>
          </ul>

          <h2>Nice to have</h2>
          <ul>
            <li>Experience selling AI or data services</li>
            <li>Existing network in legal, healthcare, finance, or professional services verticals</li>
            <li>Background in management consulting or digital transformation</li>
          </ul>
        </div>

        <div class="role-glance">
          <h3>At a glance</h3>
          <ul class="role-glance-list">
            <li><span>Role</span><span>Enterprise Account Executive</span></li>
            <li><span>Type</span><span>Full-time</span></li>
            <li><span>Location</span><span>Remote (US)</span></li>
            <li><span>Team</span><span>Sales</span></li>
          </ul>
          <a href="#apply" class="btn btn-primary">Apply now</a>
        </div>
      </section>
    `,
  },

  'career-4': {
    slug: 'career-4',
    title: 'Enterprise Solutions Architect | Peys',
    role_title: 'Enterprise Solutions Architect',
    sub: 'Lead Custom AI Blueprint engagements end-to-end — embed inside the client, map every workflow, build the ROI model, and design the systems we ship.',
    chips: ['Strategy', 'Full-time', 'Remote (US)'],
    body_html: `
      <section class="role-body wide">
        <div class="role-prose">
          <h2>About the role</h2>
          <p>You'll be the person who goes on-site (or deeply embedded remotely) with clients, learns how their operation actually runs, identifies where AI provides real leverage, and translates that into the technical brief the engineering team builds from. This is a senior, client-facing role at the intersection of strategy and technical design.</p>

          <h2>What you'll do</h2>
          <ul>
            <li>Lead Custom AI Blueprint engagements — deep discovery sessions, workflow mapping, ROI modeling, and technical system design</li>
            <li>Act as the primary point of contact for the client throughout the engagement</li>
            <li>Produce detailed technical specs that engineering can build from without ambiguity</li>
            <li>Present findings and recommendations to VP- and C-suite stakeholders</li>
            <li>Stay close to deployed systems post-launch to ensure they're performing against the ROI model</li>
          </ul>

          <h2>What we're looking for</h2>
          <ul>
            <li>5+ years in solutions engineering, technical consulting, or enterprise architecture</li>
            <li>Experience bridging business strategy and technical implementation</li>
            <li>Strong understanding of AI systems, APIs, databases, and enterprise software ecosystems</li>
            <li>Exceptional communication skills — you can explain complex systems to non-technical executives</li>
            <li>High agency and comfort with ambiguity — clients don't always know what they need yet</li>
          </ul>

          <h2>Nice to have</h2>
          <ul>
            <li>Management consulting or Big 4 background</li>
            <li>Hands-on AI or engineering experience</li>
            <li>Experience in legal, healthcare, finance, or operations-heavy verticals</li>
          </ul>
        </div>

        <div class="role-glance">
          <h3>At a glance</h3>
          <ul class="role-glance-list">
            <li><span>Role</span><span>Enterprise Solutions Architect</span></li>
            <li><span>Type</span><span>Full-time</span></li>
            <li><span>Location</span><span>Remote (US)</span></li>
            <li><span>Team</span><span>Strategy</span></li>
          </ul>
          <a href="#apply" class="btn btn-primary">Apply now</a>
        </div>
      </section>
    `,
  },
}

// ── Other roles sidebar list ───────────────────────────────────────────────────
const otherRolesList = [
  {
    slug: 'career-1',
    title: 'Full Stack AI Engineer',
    description: 'Build production AI systems end-to-end — from backend architecture and agent orchestration to the interfaces operators actually use.'
  },
  {
    slug: 'career-2',
    title: 'Data Scientist',
    description: 'Turn client data into the foundation for production AI — workflow analysis, ROI modeling, evals, and the measurement layer behind every system we ship.'
  },
  {
    slug: 'career-3',
    title: 'Enterprise Account Executive',
    description: 'Own the full enterprise sales cycle for our AI Technology Partner offer — six- and seven-figure engagements with mid-market and enterprise operators.'
  },
  {
    slug: 'career-4',
    title: 'Enterprise Solutions Architect',
    description: 'Lead Custom AI Blueprint engagements end-to-end — embed inside the client, map every workflow, build the ROI model, and design the systems we ship.'
  }
]

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = careersData[slug]
  if (!data) return {}

  return {
    title: data.title,
    openGraph: {
      title: data.title
    }
  }
}

export async function generateStaticParams() {
  return [
    { slug: 'career-1' },
    { slug: 'career-2' },
    { slug: 'career-3' },
    { slug: 'career-4' }
  ]
}

export default async function CareerDetailPage({ params }: Props) {
  const { slug } = await params
  const data = careersData[slug]

  if (!data) {
    notFound()
  }

  const otherRoles = otherRolesList.filter((role) => role.slug !== slug)

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar darkHero={false} />

      {/* Hero Section */}
      <section className="role-hero">
        <div aria-hidden="true" className="role-hero-dots"></div>
        <div className="wide role-hero-inner">
          <Link className="role-back" href="/career">
            ← All open roles
          </Link>
          <div className="role-hero-chips">
            {data.chips.map((chip, idx) => (
              <span key={idx} className="role-chip">
                {chip}
              </span>
            ))}
          </div>
          <h1 className="role-title">{data.role_title}</h1>
          <p className="role-sub">{data.sub}</p>
        </div>
      </section>

      {/* Body Section */}
      <div dangerouslySetInnerHTML={{ __html: data.body_html }} />

      {/* Apply Form Section */}
      <section className="role-apply" id="apply">
        <div className="wide">
          <div className="role-apply-head">
            <h2 className="role-apply-title">Apply for this position</h2>
            <p className="role-apply-sub">Submit your details and resume below.</p>
          </div>
          <ApplyForm roleTitle={data.role_title} />
        </div>
      </section>

      {/* Other Open Roles Section */}
      <section className="role-other">
        <div className="wide">
          <h2>Other open roles.</h2>
          <div className="role-other-list">
            {otherRoles.map((role) => (
              <Link key={role.slug} href={`/career/${role.slug}`} className="role-other-card">
                <div>
                  <h3>{role.title}</h3>
                  <p>{role.description}</p>
                </div>
                <span className="link">View →</span>
              </Link>
            ))}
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
                Book a 30-minute conversation. We&apos;ll map the highest-leverage workflows in your business and tell you whether AI is the right answer.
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
