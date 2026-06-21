import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { ApplyForm } from './ApplyForm'

import careersDataRaw from '@/scratch/careers_clean_data.json'

interface RoleData {
  slug: string
  title: string
  role_title: string
  sub: string
  chips: string[]
  hero_html: string
  body_html: string
}

const careersData = careersDataRaw as Record<string, RoleData>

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

  // Filter other roles
  const otherRoles = otherRolesList.filter((role) => role.slug !== slug)

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      {/* Careers pages are light-themed heroes, so darkHero must be false */}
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

      {/* Body Section with Prose & Glance */}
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
