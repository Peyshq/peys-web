'use client'

import { useParams, notFound } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

interface ArticleDetail {
  slug: string
  title: string
  subtitle: string
  category: string
  readTime: string
  author: string
  date: string
  coverImage: string
  content: string[] // Paragraphs (supporting some bold/header markup)
}

const articlesDetailsData: Record<string, ArticleDetail> = {
  'roi-math': {
    slug: 'roi-math',
    title: "The ROI Math Behind AI Systems — When It Works, When It Doesn't, and Why Most Projects Plateau",
    subtitle: "When AI projects pay off, when they don't, and why most plateau before the returns compound.",
    category: "Strategy",
    readTime: "9 min",
    author: "Devin Kearns",
    date: "April 8, 2026",
    coverImage: "/images/articles/roi-math/cover.png",
    content: [
      "Most AI conversations start with the technology. We start with the business case.",
      "Does the math work? That's the first question. Not 'can AI do this task?' — of course it can. The question is whether the cost to build, integrate, maintain, and run the system produces enough value over a reasonable time horizon to justify the investment. And not just at launch. Over time. Because plenty of AI projects look great at month one and collapse by month six.",
      "Only about 7% of enterprises are seeing meaningful ROI from AI systems they've implemented. Not zero ROI — most companies get some return from AI tools. But transformation-level ROI, the kind that actually changes how the business operates? Single digits.",
      "Here's why, and how to end up on the right side of that number.",
      "## Where AI Doesn't Make Sense",
      "We tell clients this on sales calls: sometimes the math just doesn't work. Here's where we consistently see it fall apart.",
      "**Low-frequency tasks.** If a workflow happens 25 times a month, the ROI on building a custom system to automate it is usually negligible. The build cost and ongoing maintenance eat the savings.",
      "**Expensive integrations.** Some legacy platforms charge $5K per month — $60K annually — just for API access. If the projected value of the automation is $20K per year, you're underwater on day one. We've seen cases where the AI system itself could be built in an afternoon, but the integration cost makes the entire project uneconomical.",
      "**Heavy-judgment work.** High-level strategic decisions. Complex client relationships with years of history and inside context. Creative direction that requires taste. AI can assist here, but putting it in the primary seat usually hurts — conversion rates drop, retention suffers, brand takes damage. If you're running at 100% efficacy with humans and drop to 60% with AI, the volume increase better be enormous to make up the difference.",
      "**Unclear business logic.** If the process isn't defined, if there's no clear metric for success, if nobody can articulate the rules — AI is the wrong solution. You'll end up designing the business logic and the AI system simultaneously, which gets extremely messy and expensive. We've been burned by this. Scope creep, misaligned expectations, systems that technically work but don't produce business outcomes.",
      "## The Cost Equation Most People Skip",
      "Most pilot ROI calculations include two inputs: what does it cost to build, and what's the projected usage cost (tokens, compute). Those are necessary but wildly insufficient.",
      "The real equation includes build cost, integration cost (which is sometimes the biggest line item), ongoing model usage, maintenance and improvement over time, change management — the training, adoption, and reorganization required — and the operational complexity of managing the system alongside existing workflows.",
      "Stack all of those against the value delivered over a specific time horizon. That's the actual ROI equation. Skip any of those inputs and you'll be surprised — and not in a good way — six months into production.",
      "## The Metrics That Actually Matter",
      "Revenue and expenses are what most companies in the $2M to $250M range track. Neither tells you where AI is creating value. Here's what does.",
      "**Revenue per employee.** A $5M company with 40 people: $125K per employee. Same revenue with 12 people: $416K. The question is whether AI systems allowed you to scale revenue without proportionally scaling headcount. This is going to be the defining metric of the AI era.",
      "**Capacity utilization.** What percentage of your team's time goes to revenue-generating activities versus administrative overhead? Consulting firms track this religiously. If your senior people are spending a third of their day assembling data from scattered systems and pinging colleagues for information, that's capacity being burned on low-value work.",
      "**Cycle time.** How long does a unit of work take to move through the business? From lead inquiry to proposal sent. From ticket received to resolution. But cycle time only matters if speed has a clear through-line to revenue. Cutting your sales cycle from 30 days to 7 doesn't automatically increase conversion — that's a psychology problem, not a technology problem. Apply this metric carefully.",
      "**Cost per unit of outcome.** What does it cost to deliver one project, process one case, complete one transaction? This is where the math gets concrete and defensible.",
      "Notice what's absent from this list: 'time saved.' Time saved is the easiest thing to measure and the least reliable indicator of ROI. Saving someone 45 minutes a day sounds great. But if those 45 minutes don't translate into capacity that gets redeployed to revenue-generating work, it's invisible on the P&L. Time saved needs to decompose into one of the metrics above to mean anything.",
      "## The Flywheel That Compounds",
      "Here's where it gets interesting, and why one-time projects almost always underperform embedded partnerships.",
      "Every business has a primary constraint — a bottleneck that limits throughput. Maybe it's how many deals your team can analyze. Maybe it's how many clients your onboarding process can handle. Maybe it's how fast your service delivery team can produce work.",
      "When you remove that constraint with an AI system, something predictable happens: the bottleneck shifts downstream. You speed up lead processing, now your sales team is drowning. You automate onboarding, now your delivery team can't keep up. You increase delivery capacity, now your billing and collections process is the constraint.",
      "This is the theory of constraints applied to AI. AI doesn't remove constraints. It shifts them. And each shift creates a new opportunity.",
      "The flywheel works like this: identify the constraint. Build and deploy a system to address it. Watch the capacity increase or cost reduction take effect. Capture the value. Then reinvest into the next bottleneck that surfaces.",
      "Constraint → Build → Unlock → Capture → Next constraint. Repeat.",
      "Each cycle compounds. The business gets faster, leaner, and more capable. Revenue per employee climbs. Margins expand. And because each system generates data and operational knowledge that makes the next one easier, the pace of improvement accelerates.",
      "But this flywheel isn't automatic. It requires someone who can see the whole operation, anticipate where the next bottleneck will appear, and design the next system before the constraint becomes a crisis. It requires sequencing — doing things in the right order, at the right time. And it requires aligned incentives, because the person building the systems needs to care about whether they actually produce business outcomes, not just whether they technically function."
    ]
  },
  'million-dollar-mistake': {
    slug: 'million-dollar-mistake',
    title: "The Million-Dollar Mistake We Made With a $35 Billion Company",
    subtitle: "Six mistakes we made on a $35B enterprise engagement — and the lessons that now shape every partnership we run.",
    category: "Practice",
    readTime: "10 min",
    author: "Devin Kearns",
    date: "May 8, 2026",
    coverImage: "/images/pages/shared/wide-office-interview-bg.svg",
    content: [
      "Building enterprise software is easy to get wrong. In 2025, we contracted to rebuild a core customer service pipeline for a $35B multinational. We met the technical success parameters, but the project taught us hard lessons about user adoption and operational boundaries.",
      "Here are the mistakes we made and the principles we now enforce on every build.",
      "## 1. Designing for the VP, Not the Agent",
      "We spent weeks in conference rooms with the VP of Operations. We mapped the theoretical flow. We built exactly what they asked for: a fully unified control panel. But when we launched, we realized that the agents on the floor hated it. They preferred their old clunky tools because our panel required three extra clicks to resolve common billing issues.",
      "Lesson: The person buying the software is rarely the person using it. We now embed alongside floor agents on day one of discovery.",
      "## 2. Underestimating the Cost of System Sync Latency",
      "We designed our LLM pipeline to trigger webhooks in real-time. But the client's legacy mainframe updated records in nightly batches. Pushing updates in real-time caused race conditions and data conflicts across systems. We had to rewrite the sync logic to match their mainframe physics.",
      "## 3. Ignoring the 'Silent Obstructors'",
      "In every enterprise, there are managers whose leverage depends on the complexity of current manual steps. Automating those steps threatens their headcount metrics. We built the system, but team managers quiet-quit using it, routing tickets around the automation.",
      "Now, we build incentives for middle management directly into the roadmap — freeing them to lead strategy rather than managing data transcription."
    ]
  },
  'how-we-build': {
    slug: 'how-we-build',
    title: "How We Build AI Systems, Start to Finish",
    subtitle: "The process we use to ship production AI systems, refined across 60+ deployments in 18 months.",
    category: "Practice",
    readTime: "11 min",
    author: "Devin Kearns",
    date: "May 1, 2026",
    coverImage: "/images/pages/shared/wide-office-interview-bg.svg",
    content: [
      "We don't start with models. We start with the workflow.",
      "Over the past 18 months, we have deployed 60+ custom AI integrations. Through trial and error, we have standardized a build process designed to guarantee delivery without breaking client operations.",
      "## Phase 1: Shadowing and Discovery",
      "We embed an architect alongside your team. We don't read your SOP documents — we watch your team do the work. We record screen shares, trace where files get stuck, and identify the actual database schemas involved. The output is a complete operational map.",
      "## Phase 2: Prompt Engineering and Feasibility PoCs",
      "We test prompt variables against real data samples. We measure accuracy, latency, and token costs. If a model fails to extract data with 98%+ precision, we redesign the prompt chain or declare the task infeasible. We de-risk the math before writing integration code.",
      "## Phase 3: Core Pipeline Build",
      "We write the orchestrator, set up row-level security parameters, and connect the API routes. We build the operator panels so your team can monitor agent logs and override decisions when needed.",
      "## Phase 4: Staged Sandbox Launches",
      "We deploy to isolated staging databases, running historical data through the system to audit accuracy. We transition to live operations only after clearing the acceptance parameters."
    ]
  },
  'ai-layoff-wave': {
    slug: 'ai-layoff-wave',
    title: "The AI Layoff Wave Is Real. Here's What Happens Next.",
    subtitle: "Q1 2026 brought 80,000 tech layoffs — about half attributed to AI. Here's what comes next.",
    category: "Industry",
    readTime: "8 min",
    author: "Devin Kearns",
    date: "April 22, 2026",
    coverImage: "/images/pages/shared/wide-office-interview-bg.svg",
    content: [
      "The narrative around AI and employment is shifting from prediction to reality.",
      "In Q1 2026, technology companies reported over 80,000 layoffs. Unlike previous cycles, executives explicitly cited AI efficiency and automation as the primary drivers. But this wave isn't just about cutting costs; it's about shifting talent toward high-leverage positions.",
      "## The Elimination of the Middle Tier",
      "The roles facing the highest attrition are entry-level transcription, manual testing, and basic support positions. These are tasks where input-to-output logic is predictable. Companies are realizing they can automate 80% of these pipelines, routing the remaining 20% to senior practitioners.",
      "## The Rise of the Operator",
      "As manual tasks vanish, the demand for 'Operators' — individuals who can manage, audit, and coordinate AI systems — is growing. The value shifts from the ability to *do* the transcription to the ability to *audit* the system that does it. High-agency individuals who master system orchestration will command premium salaries."
    ]
  },
  'data-readiness': {
    slug: 'data-readiness',
    title: "Your Data Doesn't Need to Be Clean. Here's What Actually Matters.",
    subtitle: "Stop waiting for clean data. Here's the bar your data actually needs to clear before deploying AI.",
    category: "Practice",
    readTime: "8 min",
    author: "Devin Kearns",
    date: "April 15, 2026",
    coverImage: "/images/pages/shared/wide-office-interview-bg.svg",
    content: [
      "The single biggest excuse we hear for delaying AI initiatives is: 'Our data is too messy.'",
      "We've seen companies spend $100K+ and 12 months hiring data cleaning consultants to organize databases, only to realize that the models didn't need the columns structured that way. The truth is, modern LLMs are incredibly good at parsing messy, unstructured text.",
      "## What Doesn't Matter",
      "**Inconsistent formatting.** A mix of dates, addresses, and currency strings across columns doesn't bother an LLM. It can identify patterns and extract information regardless of syntax.",
      "**Duplicate records.** Clean databases are nice, but duplicate entries don't break prompt chains. We can filter duplicates programmatically during ingestion.",
      "## What Actually Matters",
      "**Access.** Can the model retrieve the files? If your data is locked behind closed legacy mainframes with no API, the system is dead. Connectivity is the real bottleneck.",
      "**Contextual Integrity.** Do you actually record the variables that decide the outcome? If your agents decide client approvals based on phone conversations that are never logged, the model cannot replicate the logic. Trapped context is the enemy of automation."
    ]
  },
  'ecommerce-case-study': {
    slug: 'ecommerce-case-study',
    title: "How We Turned a Customer Support Cost Center Into a Revenue Engine — $200K/Month in Recovered Revenue",
    subtitle: "How we rebuilt a DTC operator's customer support flow into a $200K/month revenue engine.",
    category: "Case study",
    readTime: "14 min",
    author: "Devin Kearns",
    date: "April 1, 2026",
    coverImage: "/images/pages/shared/wide-office-interview-bg.svg",
    content: [
      "For most D2C brands, customer support is an expense line item. You hire agents to process refunds and answer tracking questions as cheaply as possible.",
      "In late 2025, we partnered with a high-volume apparel brand. By embedding custom AI agents into their helpdesk, we turned their support queue into a direct sales channel, generating $200K/month in incremental revenue.",
      "## The Friction: Auto-Processing Return Demands",
      "When a buyer requested a return, the helpdesk automatically issued a shipping label. We realized that 28% of returns were due to sizing issues. The buyer still wanted the item, but didn't want the hassle of ordering another size.",
      "## The Build: Dynamic Exchange Incentives",
      "We deployed a support agent that reads return emails, identifies the product size, checks Shopify inventory in real-time, and replies within 3 minutes offering a direct size exchange or 120% store credit. By answering immediately with the exact solution, we converted returns into exchanges, saving margins and retaining customers."
    ]
  },
  'ai-native-first-principles': {
    slug: 'ai-native-first-principles',
    title: "What It Actually Means to Be AI Native — A First Principles Approach",
    subtitle: "Becoming AI native isn't about buying tools. It's about rebuilding how your business works from first principles.",
    category: "Strategy",
    readTime: "8 min",
    author: "Devin Kearns",
    date: "March 25, 2026",
    coverImage: "/images/pages/shared/wide-office-interview-bg.svg",
    content: [
      "Many companies believe they are adopting AI because they bought ChatGPT seats for their staff.",
      "This is like buying laptops in 1995, keeping your physical ledger systems, and calling your business digital. True leverage doesn't come from tools that help humans type slightly faster; it comes from rebuilding the core architecture of your workflows from first principles.",
      "## Tool Adoption vs. System Integration",
      "Tool adoption is adding AI on top of existing steps. System integration is using AI to collapse the steps entirely.",
      "For example, a traditional firm receives an invoice, an analyst opens it, types the details into Excel, verifies it, and uploads it to QuickBooks. Giving the analyst an AI summarizer saves them 2 minutes. An AI-Native firm routes the invoice email directly to an orchestrator that extracts the details, audits the ledger, matches the PO, and drafts the payment in QuickBooks automatically, requiring the human operator only to review exceptions. That is system integration."
    ]
  },
  'what-actually-matters': {
    slug: 'what-actually-matters',
    title: "What Actually Matters in AI Right Now — And What Doesn't",
    subtitle: "The signal-to-noise problem in AI today — and the few things mid-market operators should actually care about.",
    category: "Strategy",
    readTime: "7 min",
    author: "Devin Kearns",
    date: "March 18, 2026",
    coverImage: "/images/pages/shared/wide-office-interview-bg.svg",
    content: [
      "The noise in the AI industry is deafening. Every week brings a new model release, a new valuation, or a new agent framework.",
      "If you are a mid-market CEO or COO, 95% of this news is irrelevant. You don't need to care about model benchmarks or GPU supply chains. You need to focus on context and connection.",
      "## What Doesn't Matter",
      "**Model benchmarks.** The difference between 88% and 91% on a coding benchmark has zero correlation with whether a system can extract billing data from your invoices. Most modern models are more than capable of executing standard business logic.",
      "## What Actually Matters",
      "**Reliability and Fallbacks.** What happens when the model returns an error? Designing robust fallback routines (e.g. routing the task to a human) is the difference between a system that runs forever and one that breaks on day two.",
      "**Operational Ownership.** Do you own the code, or are you renting a SaaS dashboard that can raise prices next quarter? Build custom IP inside your repositories."
    ]
  },
  'ai-native-vision': {
    slug: 'ai-native-vision',
    title: "What an AI Native Company Actually Looks Like",
    subtitle: "75% of SMBs use AI. Only 15% have embedded it into operations. That gap is the whole story of this era.",
    category: "Strategy",
    readTime: "10 min",
    author: "Devin Kearns",
    date: "March 11, 2026",
    coverImage: "/images/pages/shared/wide-office-interview-bg.svg",
    content: [
      "There is a huge gap between *using* AI and *operating* as an AI-Native company.",
      "Most businesses treat AI as an individual assistant — a better spell-checker or a copywriter. An AI-Native company treats AI as infrastructure, building automated pipelines that run autonomously across databases, systems, and communication channels.",
      "## The Operating Reality",
      "An AI-Native firm runs with a very high revenue-per-employee ratio. They scale caseload, customer volume, or transactions without adding proportional headcount. The human team shifts from executing repetitive tasks to managing the systems that perform them, leading to massive margin expansion and operational speed."
    ]
  },
  'why-mid-market-companies-are-in-the-best-position-to-win-in-the-ai-era': {
    slug: 'why-mid-market-companies-are-in-the-best-position-to-win-in-the-ai-era',
    title: "Why Mid-Market Companies Are in the Best Position to Win in the AI Era",
    subtitle: "Why the 'AI is hard' narrative is wrong for $5M-$250M companies — and why you're best positioned to win.",
    category: "Strategy",
    readTime: "12 min",
    author: "Devin Kearns",
    date: "March 4, 2026",
    coverImage: "/images/pages/shared/wide-office-interview-bg.svg",
    content: [
      "Big enterprises have massive budgets but are bottlenecked by committee reviews, compliance audits, and legacy politics. Small startups have speed but lack historical data, revenue streams, and actual customers.",
      "Mid-market companies ($5M to $250M) are in the sweet spot. You have the data, the customers, and the resources to build real custom systems — and the speed to ship them before big competitors can clear legal review.",
      "## The Mid-Market Advantage",
      "You don't need to build foundational models. You can use APIs and open-source infrastructure to stitch custom pipelines around your proprietary database structures. By building custom IP that you fully own, you protect your margins and create long-term enterprise value."
    ]
  }
}

export default function ArticleDetailPage() {
  const params = useParams()
  const slug = params.slug as string

  const data = articlesDetailsData[slug]

  if (!data) {
    notFound()
  }

  // Related articles: pick 3 others
  const related = Object.values(articlesDetailsData)
    .filter(art => art.slug !== slug)
    .slice(0, 3)

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      {/* ── 1. Hero ── */}
      <section className="art-hero" data-astro-cid-zm77yjld>
        <div className="art-hero-bg" style={{ backgroundImage: `url("${data.coverImage}")`, opacity: 0.15 }} aria-hidden="true" data-astro-cid-zm77yjld></div>
        <div className="art-hero-overlay" aria-hidden="true" data-astro-cid-zm77yjld></div>
        <div className="wide art-hero-inner" data-astro-cid-zm77yjld>
          <Link href="/articles" className="art-hero-back" data-astro-cid-zm77yjld>
            ← All articles
          </Link>
          <div className="art-hero-pills" data-astro-cid-zm77yjld>
            <span className="art-hero-pill" data-astro-cid-zm77yjld>{data.category}</span>
            <span className="art-hero-meta-dot" aria-hidden="true" data-astro-cid-zm77yjld></span>
            <span className="art-hero-meta" data-astro-cid-zm77yjld>{data.readTime} read · {data.date}</span>
          </div>
          <h1 className="art-hero-title font-light" data-astro-cid-zm77yjld>{data.title}</h1>
          <p className="art-hero-sub" data-astro-cid-zm77yjld>{data.subtitle}</p>
          <footer className="art-hero-byline" data-astro-cid-zm77yjld>
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-sm font-semibold shrink-0 text-white border border-white/10">
              DK
            </div>
            <div data-astro-cid-zm77yjld>
              <div className="art-hero-author-name text-white" data-astro-cid-zm77yjld>{data.author}</div>
              <div className="art-hero-author-role text-white/40 text-xs" data-astro-cid-zm77yjld>Peys</div>
            </div>
          </footer>
        </div>
      </section>

      {/* ── 2. Content Body ── */}
      <section className="art-body" data-astro-cid-zm77yjld>
        <div className="wide">
          <article className="prose prose-invert max-w-3xl mx-auto space-y-6">
            {data.content.map((paragraph, idx) => {
              if (paragraph.startsWith('##')) {
                return (
                  <h2 key={idx} className="text-white text-2xl sm:text-3xl font-semibold mt-10 mb-4 pt-4 border-t border-white/5">
                    {paragraph.replace('##', '').trim()}
                  </h2>
                )
              }
              // Basic check for strong styling
              const isStrong = paragraph.startsWith('**')
              if (isStrong) {
                const match = paragraph.match(/\*\*(.*?)\*\*(.*)/)
                if (match) {
                  return (
                    <p key={idx} className="text-white/70 font-light leading-relaxed text-base">
                      <strong className="text-white font-semibold">{match[1]}</strong>
                      {match[2]}
                    </p>
                  )
                }
              }
              return (
                <p key={idx} className="text-white/70 font-light leading-relaxed text-base">
                  {paragraph}
                </p>
              )
            })}
          </article>
        </div>
      </section>

      {/* ── 3. More Articles Grid ── */}
      <section className="art-more" data-astro-cid-zm77yjld>
        <div className="wide" data-astro-cid-zm77yjld>
          <div className="art-more-head" data-astro-cid-zm77yjld>
            <h2 className="text-white" data-astro-cid-zm77yjld>More articles.</h2>
          </div>
          <div className="art-more-grid" data-astro-cid-zm77yjld>
            {related.map((art) => (
              <Link
                key={art.slug}
                href={`/articles/${art.slug}`}
                className="art-card"
                data-astro-cid-mlrcthyr>
                <div className="art-card-top" data-astro-cid-mlrcthyr>
                  <span className="art-card-cat" data-astro-cid-mlrcthyr>{art.category}</span>
                  <span className="art-card-read" data-astro-cid-mlrcthyr>{art.readTime}</span>
                </div>
                <div className="art-card-mid" data-astro-cid-mlrcthyr>
                  <h3 data-astro-cid-mlrcthyr>{art.title}</h3>
                  <p data-astro-cid-mlrcthyr>{art.subtitle}</p>
                </div>
                <div className="art-card-foot" data-astro-cid-mlrcthyr>
                  <span className="art-card-byline" data-astro-cid-mlrcthyr>{art.author} · {art.date}</span>
                  <span className="art-card-read-cta" data-astro-cid-mlrcthyr>
                    Read
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" data-astro-cid-mlrcthyr>
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-mlrcthyr></path>
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
