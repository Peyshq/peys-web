import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import ServiceClient, { ServiceData } from './ServiceClient'

const servicesData: Record<string, ServiceData> = {
  'ai-leadership-workshop': {
    slug: 'ai-leadership-workshop',
    badge: 'Entry · AI Leadership Workshop',
    title: 'Get every exec on the same page about AI.',
    subtitle: 'Two sessions, structured homework, hands-on work. Your team walks out with a shared vocabulary, a prioritized list of AI opportunities specific to your business, and a plan you can execute next week.',
    promiseTitle: 'An aligned <span class="ember-em">leadership team</span> is the single biggest predictor of AI success.',
    promiseSub: 'Most AI projects don\'t fail in engineering — they fail because the people sponsoring them disagree on what AI is, what it can do, and how to measure it. We fix that in two sessions.',
    stats: [
      {
        value: '2 sessions',
        label: 'Structured workshops, two weeks apart'
      },
      {
        value: 'Same week',
        label: 'You can execute the action plan immediately'
      },
      {
        value: 'Pre-decision',
        label: 'Done before you commit to a build'
      }
    ],
    outcomesTitle: 'What every exec walks out with.',
    outcomesSub: 'Six concrete things on day one. Nothing abstract, nothing fluffy.',
    outcomes: [
      {
        number: '01',
        title: 'A shared vocabulary for AI',
        description: 'Every leader on the team evaluating AI on the same axes — capabilities, limitations, and the risks that actually matter. No more circular meetings.',
        isEmber: true
      },
      {
        number: '02',
        title: 'Visibility on the shadow AI already inside your walls',
        description: 'A clear picture of where AI is being used today — in tools, by employees, in workflows — and the real risk that\'s already on your books.',
        isEmber: false
      },
      {
        number: '03',
        title: 'A prioritized list of opportunities specific to you',
        description: 'Surfaced by your leadership during structured homework, then pressure-tested with our practitioners. Not generic frameworks. Your business.',
        isEmber: false
      },
      {
        number: '04',
        title: 'Hands-on with the evaluation process we use',
        description: 'We work through each opportunity together — feasibility, ROI, what kind of solution actually fits. Your team learns the framework, not just the answer.',
        isEmber: false
      },
      {
        number: '05',
        title: 'A this-week action plan',
        description: 'Which AI tools to deploy to your team, how to roll out adoption, and the path to identifying what can be fully automated. Concrete, dated, owned.',
        isEmber: false
      },
      {
        number: '06',
        title: 'Clarity on tooling vs. custom engineering',
        description: 'You leave knowing exactly which opportunities are solved by better adoption of existing tools — and which actually require something custom built.',
        isEmber: false
      }
    ],
    phasesTitle: 'How the workshop runs.',
    phasesSub: 'Two sessions, two weeks apart. Homework in between. No death-by-deck.',
    phases: [
      {
        number: '01',
        title: 'Pre-work',
        label: 'Week 0',
        description: 'Each exec receives a short briefing pack and a structured homework prompt — three opportunities they think AI could affect in the business, with quick framing. Takes about 45 minutes.',
        items: [
          'Briefing pack',
          'Per-exec opportunity sketch',
          'Pre-read on common pitfalls'
        ]
      },
      {
        number: '02',
        title: 'Session 1 · Alignment',
        label: 'Week 1 · 3 hrs',
        description: 'We build the shared mental model live — what AI actually is, what it can and can\'t do today, and the framework we use to evaluate opportunities. Then we map your shadow AI exposure together.',
        items: [
          'Shared vocabulary',
          'Capabilities + limitations',
          'Shadow AI map',
          'Risk framework'
        ]
      },
      {
        number: '03',
        title: 'Session 2 · Opportunities',
        label: 'Week 2 · 3 hrs',
        description: 'We pressure-test the opportunity list each exec brought to homework, work through your top candidates using our evaluation process, and produce a prioritized action plan.',
        items: [
          'Opportunity pressure-testing',
          'Hands-on evaluation',
          'Prioritized action plan',
          'Tool vs. custom decision'
        ]
      },
      {
        number: '04',
        title: 'Action plan',
        label: 'Same week',
        description: 'You leave session 2 with the plan in hand. Which AI tools to roll out, how to drive adoption, what to evaluate next quarter, and which opportunities are candidates for a deeper Blueprint engagement.',
        items: [
          'Tooling rollout plan',
          'Adoption cadence',
          'Blueprint candidates',
          'Owners + dates'
        ]
      }
    ],
    fitTitle: 'Is this the right fit?',
    fitRight: [
      'You have a leadership team that needs to make decisions about AI in the next 1–2 quarters.',
      'You\'re hearing a lot about AI but aren\'t sure what\'s real vs. hype for YOUR business.',
      'You suspect there\'s shadow AI usage inside the company and want a handle on it.',
      'You want a low-risk, fast on-ramp before committing to a bigger engagement.'
    ],
    fitNot: [
      'You already know exactly what you want to build and are ready to start tomorrow.',
      'You\'re an individual contributor — this is designed for execs and decision-makers.',
      'You\'re looking for a vendor pitch, not a working session.'
    ],
    ladderActive: 0
  },
  'custom-ai-blueprint': {
    slug: 'custom-ai-blueprint',
    badge: 'Foundation · Custom AI Blueprint',
    title: 'Stop guessing. <em>Start with the math.</em>',
    subtitle: 'A 2–6 week engagement where an AI Solutions Architect and an AI Engineer plug into your operation, map where AI can actually create value, and hand you a build-ready plan — with or without us.',
    promiseTitle: 'The plan, the math, and the architecture — yours to keep.',
    promiseSub: 'Every Custom AI Project starts here, but the Blueprint stands on its own. You leave with a complete plan you can hand to any engineering team — including your own.',
    stats: [
      {
        value: '2–6 weeks',
        label: 'Architect + engineer embedded'
      },
      {
        value: '3-way ROI',
        label: 'Conservative · expected · aggressive'
      },
      {
        value: 'Build-ready',
        label: 'Spec, architecture, work breakdown'
      }
    ],
    outcomesTitle: 'What\'s actually in your hands<br/>at the end.',
    outcomesSub: 'Five documents and (often) a working artifact. Each one battle-tested across 60+ deployments.',
    outcomes: [
      {
        number: '01',
        title: 'Business case + opportunity ranking',
        description: 'Every opportunity in your business, sorted by ROI. Current-state pain mapped. Stakeholders. Risks. Change management. Success metrics — all in one executive-ready document.',
        isEmber: true
      },
      {
        number: '02',
        title: 'A three-scenario ROI model',
        description: 'Conservative, expected, and aggressive projections with the math shown. No black-box outputs. Your CFO can pressure-test every number.',
        isEmber: false
      },
      {
        number: '03',
        title: 'A comprehensive requirements spec',
        description: 'User journeys per persona, functional + non-functional requirements, UX flows, integration points, data + privacy constraints, and acceptance criteria. Everything a build team needs.',
        isEmber: false
      },
      {
        number: '04',
        title: 'The technical architecture package',
        description: 'C4 system diagrams, BPMN workflow diagrams, end-to-end data flows, API specs, the data model, and the infrastructure topology. Production-grade artifacts, not napkins.',
        isEmber: false
      },
      {
        number: '05',
        title: 'A work breakdown + sprint plan',
        description: 'Phases with entry and exit criteria, milestones with dependencies, sprint-level work packages traceable back to the spec, a resource plan, a risk register, and a communication cadence.',
        isEmber: false
      },
      {
        number: '06',
        title: 'Often: a working POC or wiki',
        description: 'For the highest-ROI opportunity, we usually ship something real — a working proof-of-concept, an internal wiki, or a minimum viable build. Real proof, not slides.',
        isEmber: false
      }
    ],
    phasesTitle: 'How the Blueprint runs.',
    phasesSub: 'Two to six weeks. Two senior practitioners embedded in your operation. Weekly readouts, never radio silence.',
    phases: [
      {
        number: '01',
        title: 'Diagnose',
        label: 'Week 1',
        description: 'We embed with your operators — not just leadership. We trace workflows at the task level, map where data lives and where it dies, and identify every opportunity AI could affect.',
        items: [
          'Operator shadowing',
          'Workflow tracing',
          'Data + tool inventory',
          'Opportunity catalog'
        ]
      },
      {
        number: '02',
        title: 'Model the math',
        label: 'Week 2–3',
        description: 'Every viable opportunity gets ROI modeled three ways. We pressure-test assumptions with your finance team. We rank by impact, not novelty. By end of this phase, the highest-leverage build is obvious — and defensible.',
        items: [
          'Three-scenario ROI',
          'Finance pressure-test',
          'Ranked opportunities',
          'Success metrics'
        ]
      },
      {
        number: '03',
        title: 'Design the system',
        label: 'Week 3–5',
        description: 'For the prioritized opportunity, we design the full system — requirements, UX flows, integrations, the technical architecture, the data model. The spec is detailed enough to hand to any competent engineering team.',
        items: [
          'Full requirements spec',
          'C4 + BPMN diagrams',
          'API + data model',
          'Acceptance criteria'
        ]
      },
      {
        number: '04',
        title: 'Plan the build',
        label: 'Week 5–6',
        description: 'Work breakdown structure, sprint plan, resource allocation, risk register, and communication cadence. You leave with a build-ready plan and (usually) a working POC for the top opportunity.',
        items: [
          'Sprint-level plan',
          'Resource + risk plan',
          'Working POC or wiki',
          'Build-ready handoff'
        ]
      }
    ],
    fitTitle: 'Is this the right fit?',
    fitRight: [
      'You\'ve identified one or more areas where AI might create real value, but want the math before committing.',
      'You\'re willing to invest mid-five-figures to de-risk a much larger build downstream.',
      'You want a deliverable that can stand alone — even if you decide to build it elsewhere.',
      'Your operators are willing to spend a few hours on workflow mapping with our team.'
    ],
    fitNot: [
      'You haven\'t yet aligned your exec team on AI — start with the Workshop first.',
      'You\'re hoping for a quick three-page memo or a sales deck.',
      'You\'re looking for tool recommendations, not a custom plan.'
    ],
    ladderActive: 1
  },
  'ai-engineering': {
    slug: 'ai-engineering',
    badge: 'Build · Custom AI Project',
    title: 'Built around your business. <em>Owned by you.</em>',
    subtitle: 'Everything in the Blueprint, plus a production-ready AI system custom-built around the workflows, data, and tools your team already uses. You own the code, the models, and the IP — from day one.',
    promiseTitle: 'A production system, <span class="ember-em">not a prototype.</span>',
    promiseSub: 'We don\'t ship demos. Every project includes acceptance testing against criteria you sign off on, full handoff documentation, source code, and team training. The system survives long after we leave.',
    stats: [
      {
        value: '4–8 weeks',
        label: 'Per module, end-to-end'
      },
      {
        value: '100% yours',
        label: 'Code, models, IP — no lock-in'
      },
      {
        value: 'Test-driven',
        label: 'Acceptance criteria signed before delivery'
      }
    ],
    outcomesTitle: 'What you walk away with.',
    outcomesSub: 'A production system, the source code, the docs, and a team trained to run it without us.',
    outcomes: [
      {
        number: '01',
        title: 'A purpose-built system, deployed',
        description: 'Engineered around the actual workflows, data stack, and existing tools surfaced in the Blueprint. Not a generic template. Not a wrapper around someone else\'s product.',
        isEmber: true
      },
      {
        number: '02',
        title: 'Full integration with your stack',
        description: 'Lives inside your existing tools, auth, and data — no rip-and-replace, no parallel system to maintain. Compliance and audit teams sign off before we ship.',
        isEmber: false
      },
      {
        number: '03',
        title: 'Modular architecture',
        description: 'Each component is independently maintainable, updatable, and replaceable. No vendor lock-in. You can swap pieces as the AI landscape evolves.',
        isEmber: false
      },
      {
        number: '04',
        title: 'Acceptance testing you sign off on',
        description: 'We define success criteria with you up front, write tests against them, and don\'t ship until you sign. No hand-wavy "looks good" deployments.',
        isEmber: false
      },
      {
        number: '05',
        title: 'Handoff docs detailed enough to take over',
        description: 'Architecture, runbooks, troubleshooting guides, decision logs. Detailed enough that your team — or any other engineering team — can maintain the system independently.',
        isEmber: false
      },
      {
        number: '06',
        title: 'Source code + IP, in your repos, in your name',
        description: 'You own everything. Repos sit in your org, deployments run in your cloud, models are yours or licensed in your name. We don\'t hold the keys.',
        isEmber: false
      }
    ],
    phasesTitle: 'How a Project ships.',
    phasesSub: 'Same shape every time. The Blueprint sets the spec. The build follows. Acceptance comes before the invoice.',
    phases: [
      {
        number: '01',
        title: 'Blueprint',
        label: '2–6 weeks',
        description: 'Every Project starts with a Blueprint — the math, the spec, the architecture. By the time we write code, the build is fully scoped and you\'ve already signed off on success criteria.',
        items: [
          'Three-scenario ROI',
          'Full requirements spec',
          'Technical architecture',
          'Acceptance criteria'
        ]
      },
      {
        number: '02',
        title: 'Build',
        label: '4–8 weeks per module',
        description: 'Spec-driven development with our internal agentic-coding harness. Test-driven evaluation at every layer. Weekly demos and progress reports. No prompt-and-pray, no nine-month sprints to nowhere.',
        items: [
          'Spec-driven development',
          'Agentic coding harness',
          'Regression-tested evals',
          'Weekly client demos'
        ]
      },
      {
        number: '03',
        title: 'Acceptance',
        label: 'Before delivery',
        description: 'We run through the acceptance criteria together, with your team, on your data, in your stack. Nothing ships until you sign. If a criterion isn\'t met, we don\'t invoice — we keep building.',
        items: [
          'Joint acceptance testing',
          'On your data, in your stack',
          'Signed sign-off',
          'Production cutover'
        ]
      },
      {
        number: '04',
        title: 'Handoff',
        label: 'Last 1–2 weeks',
        description: 'Source code transferred to your repos. Models in your name. Full documentation (architecture, runbooks, decision logs) handed over. Team training sessions — recorded, indexed, searchable. You leave knowing exactly how it works.',
        items: [
          'Source + IP transfer',
          'Runbooks + decision logs',
          'Hands-on team training',
          'Recorded + indexed sessions'
        ]
      }
    ],
    fitTitle: 'Is this the right fit?',
    fitRight: [
      'You\'ve validated the opportunity (via a Blueprint or otherwise) and are ready to build.',
      'You want a system that lives in your stack and is owned by your team — not a SaaS subscription.',
      'You\'re comfortable with a 4–8 week timeline per module, with weekly demos.',
      'You have data and workflows worth automating that don\'t exist as off-the-shelf products.'
    ],
    fitNot: [
      'You haven\'t done a Blueprint and aren\'t sure what to build yet — start there.',
      'You\'re looking for a Salesforce-style configurable product.',
      'You want a fixed-price subscription with someone else owning the system.'
    ],
    ladderActive: 2
  },
  'ai-partnership': {
    slug: 'ai-partnership',
    badge: 'Ongoing · AI Technology Partnership',
    title: 'An AI department, <em>embedded in your business.</em>',
    subtitle: 'A dedicated AI Solutions Architect and Technical PM working alongside your team — continuously identifying opportunities, scoping projects, shipping systems, and hitting performance metrics. Paid on outcomes.',
    promiseTitle: 'We don\'t pitch projects. <span class="ember-em">We hit numbers.</span>',
    promiseSub: 'A Partnership runs on a performance agreement tied to 3–5 measurable business outcomes. Quarterly business reviews. Locked baselines. Tiered payouts. You get the upside; we share the risk.',
    stats: [
      {
        value: 'Embedded team',
        label: 'Architect + PM, dedicated'
      },
      {
        value: '3–5 metrics',
        label: 'Tied to real business outcomes'
      },
      {
        value: 'Quarterly QBRs',
        label: 'Full transparency on every number'
      }
    ],
    outcomesTitle: 'What the partnership<br/>delivers, ongoing.',
    outcomesSub: 'A real AI capability inside your org — without hiring, training, or managing the team yourself.',
    outcomes: [
      {
        number: '01',
        title: 'A dedicated AI Solutions Architect',
        description: 'Knows your business deeply. Continuously surfaces new opportunities, scopes them, and stays one project ahead of where you are today. The strategic counterpart to your leadership team.',
        isEmber: true
      },
      {
        number: '02',
        title: 'A dedicated Technical Project Manager',
        description: 'Owns execution. Manages the dev team. Runs sprint demos. Sends weekly status updates. The single throat-to-choke for delivery.',
        isEmber: false
      },
      {
        number: '03',
        title: 'Per-project mini-Blueprints + builds',
        description: 'Every new initiative gets its own scoped mini-Blueprint with ROI math, success metrics, and a work breakdown. Builds follow the same Project shape — acceptance testing, handoff, training, code in your repos.',
        isEmber: false
      },
      {
        number: '04',
        title: 'Quarterly Business Reviews with the math shown',
        description: 'Performance vs. baselines. Deployment impact. What\'s next. The performance compensation calculation with every number visible. No black-box invoices, ever.',
        isEmber: false
      },
      {
        number: '05',
        title: 'A performance agreement, locked + tiered',
        description: '3–5 metrics. Threshold / target / stretch payouts. Quarterly calculated and paid. A confounding-variable log so we can isolate what the AI actually drove.',
        isEmber: false
      },
      {
        number: '06',
        title: 'Annual renewal at 12 months',
        description: 'Baselines reset. New metrics added based on track record. Compensation rates adjusted. The partnership compounds — every cycle ships faster than the last.',
        isEmber: false
      }
    ],
    phasesTitle: 'How a Partnership runs.',
    phasesSub: 'Three layers running concurrently — embedded strategy, per-project delivery, and the ongoing performance loop.',
    phases: [
      {
        number: '01',
        title: 'Master roadmap',
        label: 'Set in month 1',
        description: 'We start by building the master roadmap — every AI opportunity in your business, prioritized, with the metrics each one moves. This is the canonical source for everything we ship over the next 12 months.',
        items: [
          'Master opportunity map',
          'Roadmap with sequencing',
          '3–5 partnership metrics',
          'Locked baselines'
        ]
      },
      {
        number: '02',
        title: 'Per-project cycles',
        label: 'Every 4–10 weeks',
        description: 'Each project gets a mini-Blueprint, a build, acceptance testing, handoff documentation, and training. Same shape as a standalone Project — repeated for each module in the roadmap. Performance verified post-deployment before scoping the next.',
        items: [
          'Mini-Blueprint per project',
          'Build + acceptance + handoff',
          'Post-deployment verification',
          'Then scope the next'
        ]
      },
      {
        number: '03',
        title: 'Quarterly Business Reviews',
        label: 'Every 3 months',
        description: 'Full metric transparency — performance vs. baselines, deployment impact, what\'s shipped, what\'s next, and the performance compensation calculation with every number shown. Plus the confounding-variable log so we can both see what the AI drove.',
        items: [
          'Metric performance',
          'Compensation calculation',
          'Confounding-variable log',
          'Expansion opportunity log'
        ]
      },
      {
        number: '04',
        title: 'Annual renewal',
        label: 'At 12 months',
        description: 'Baselines reset against the new operating reality. Metrics evolve based on what worked. Compensation rates adjusted based on track record. New roadmap horizon set. The relationship compounds — never starts from scratch.',
        items: [
          'Baseline reset',
          'Metric evolution',
          'Rate adjustment',
          'New roadmap horizon'
        ]
      }
    ],
    fitTitle: 'Is this the right fit?',
    fitRight: [
      'You\'re serious about AI as a long-term strategic capability — not a one-off project.',
      'You\'re mid-market or enterprise with a real budget and real metrics to move.',
      'You\'d rather buy outcomes than rent engineers — and want compensation tied to performance.',
      'You don\'t want to hire, train, and manage an in-house AI team yet.'
    ],
    fitNot: [
      'You\'re testing the waters — start with a Blueprint or a single Project first.',
      'You want to commission a single, scoped piece of work and be done.',
      'Your business doesn\'t yet have stable metrics to tie a performance agreement to.'
    ],
    ladderActive: 3
  }
}

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = servicesData[slug]
  if (!data) return {}

  const titleName = data.badge.includes('·')
    ? data.badge.split('·')[1].trim()
    : data.badge.trim()

  return {
    title: `${titleName} | Peys`,
    description: data.subtitle,
    openGraph: {
      title: `${titleName} | Peys`,
      description: data.subtitle,
    }
  }
}

export async function generateStaticParams() {
  return [
    { slug: 'ai-leadership-workshop' },
    { slug: 'custom-ai-blueprint' },
    { slug: 'ai-engineering' },
    { slug: 'ai-partnership' }
  ]
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const data = servicesData[slug]

  if (!data) {
    notFound()
  }

  return <ServiceClient data={data} />
}
