import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'

interface Reality {
  number: string
  title: string
  description: string
  meta: string
}

interface LifecycleStage {
  number: string
  title: string
  description: string
  ops: string[]
}

interface FAQ {
  q: string
  a: string
}

interface DeployedSystem {
  number: string
  title: string
  description: string
  outcomeLabel: string
  outcomeValue: string
}

interface CaseStudyStat {
  value: string
  label: string
  isEmber: boolean
}

interface CaseStudyData {
  caseTitle: string
  caseSub: string
  tag: string
  title: string
  description: string
  linkHref: string
  linkText: string
  stats: CaseStudyStat[]
}

interface InfraCategory {
  title: string
  items: string[]
}

interface Tenet {
  number: string
  title: string
  description: string
}

interface FitPrinciple {
  title: string
  description: string
}

interface IndustryData {
  slug: string
  title: string
  subtitle: string
  bgImage: string
  realityTitle: string
  realitySub: string
  realities: Reality[]
  lifecycleTitle: string
  lifecycleSub: string
  lifecycleStages: LifecycleStage[]
  fitTitle: string
  fitSub: string
  aiHandles: string[]
  teamHandles: string[]
  fitPrinciple: FitPrinciple | null
  systemsTitle: string
  systemsSub: string
  systems: DeployedSystem[]
  case: CaseStudyData | null
  infraTitle: string
  infraSub: string
  infra: InfraCategory[]
  philosophyTitle: string
  philosophySub: string
  philosophy: Tenet[]
  faqs: FAQ[]
}

const industriesData: Record<string, IndustryData> = {
  "legal": {
    "slug": "legal",
    "title": "AI for legal operations and modern law firms.",
    "subtitle": "Legal AI software for intake, case management, document automation, and client communication — built around how your firm actually runs.",
    "bgImage": "/images/pages/shared/wide-office-interview-bg.svg",
    "realityTitle": "You are losing time and revenue in predictable places",
    "realitySub": "We have audited more than forty firms — solo, mid-market, and AmLaw 200. The specifics change. The friction points do not.",
    "realities": [
      {
        "number": "01",
        "title": "After-hours intake is bleeding out the front door",
        "description": "Calls and web forms hit between 5pm Friday and 9am Monday. Most firms route them to voicemail or a generic answering service that captures a name, a number, and almost nothing useful. By Monday morning, the contingency-fee opportunity has already signed with the firm that called back at 6:14pm.",
        "meta": "Estimated leak · 28–42% of inbound matters"
      },
      {
        "number": "02",
        "title": "Paralegals are running on data entry, not casework",
        "description": "Intake forms get retyped into Clio. Insurance details get retyped into the matter. Medical providers get retyped into the records-request template. The same three fields move across six systems by hand. Senior paralegals spend the back half of their day on work a first-year could do — and often does.",
        "meta": "Recurring admin · 3–5 hrs / paralegal / day"
      },
      {
        "number": "03",
        "title": "Medical records sit in inboxes for weeks",
        "description": "Records are requested, faxed back, dropped into a shared drive, then forgotten until someone notices a deadline. There is no system tracking which provider has returned what, which signature is missing, or which request needs a third follow-up. The case waits while the inbox grows.",
        "meta": "Average cycle · 38 days to complete records"
      },
      {
        "number": "04",
        "title": "Calendaring is a single point of failure",
        "description": "Deadlines live in one person's head and one Outlook calendar. Filings, response windows, and statutes get tracked in the same colored block as a partner's tee time. One vacation, one resignation, one missed sync — and the firm is exposed.",
        "meta": "Malpractice risk · concentrated, unmonitored"
      },
      {
        "number": "05",
        "title": "Client updates are the most-skipped task in the firm",
        "description": "Clients call to ask \"what is happening with my case.\" Staff explains the same status three times a week. Attorneys put off the update email because it is the fourth-priority task on a sixteen-priority day. The relationship erodes quietly until a 1-star review arrives.",
        "meta": "Top driver · client complaints, refund demands"
      },
      {
        "number": "06",
        "title": "Institutional knowledge walks out the door",
        "description": "The senior associate who knew the judge's preferences, the working motion templates, the right deposition outline — they took a job in-house. Nothing was written down. The firm rebuilds the same playbook every three years.",
        "meta": "Untracked attrition cost · partner-equivalent hours"
      }
    ],
    "lifecycleTitle": "The operational lifecycle of a law firm",
    "lifecycleSub": "Before we talk about AI, we map the machine. Every firm we work with starts here — the four operational surfaces every matter touches, and the work that happens on each.",
    "lifecycleStages": [
      {
        "number": "01",
        "title": "Intake",
        "description": "From first touch to signed retainer. Most firms leak revenue here.",
        "ops": [
          "Lead capture. Web, phone, referrals, after-hours",
          "Qualification. Statute, jurisdiction, viability",
          "Conflict checks. Across CMS + prior matters"
        ]
      },
      {
        "number": "02",
        "title": "Case operations",
        "description": "The middle of the funnel — where work actually happens, slowly.",
        "ops": [
          "Document handling. Intake forms, pleadings, exhibits",
          "Medical records. Requests, follow-ups, summaries",
          "Deadline tracking. Statutes, filings, response windows"
        ]
      },
      {
        "number": "03",
        "title": "Communication",
        "description": "The work the firm does to stay in sync with itself and with clients.",
        "ops": [
          "Client status updates. Recurring, milestone-triggered",
          "Attorney coordination. Internal handoffs, second-chair notes",
          "Follow-ups. Records, opposing counsel, experts"
        ]
      },
      {
        "number": "04",
        "title": "Knowledge & search",
        "description": "The firm's memory. Usually trapped in one senior attorney's head.",
        "ops": [
          "Case retrieval. Find prior matter, pleadings, outcomes",
          "Precedent lookup. Across firm, jurisdiction, judge",
          "Internal SOPs. How this firm runs a 1099 vs a W-2 case"
        ]
      }
    ],
    "fitTitle": "AI is infrastructure, not a replacement for your attorneys",
    "fitSub": "We do not believe in an \"AI lawyer.\" We believe in an AI operations layer that takes the predictable, repetitive, system-to-system work off your team so your attorneys can spend their time on the work that earns the fee.",
    "aiHandles": [
      "Repetitive intake steps. Form parsing, data normalization, CMS entry",
      "Document classification. Sort, tag, route, and version-track",
      "Task generation. Convert matter events into work-queue items",
      "Routing & assignment. Right matter, right attorney, right time",
      "Reminders & follow-ups. Records, depositions, opposing counsel",
      "Information retrieval. Across CMS, drive, email, prior matters",
      "Workflow orchestration. Stitching steps across Clio, Outlook, e-sign"
    ],
    "teamHandles": [
      "Legal strategy. Theory of the case, motion choice, posture",
      "Negotiation. Demands, mediations, settlement architecture",
      "Judgment. Privilege calls, ethical gray areas",
      "Approvals. Sign-off on filings, releases, retainers",
      "Client relationships. Trust, comfort, hard conversations",
      "Courtroom advocacy. Argument, cross, closing — the human craft",
      "Anything irreversible. Filings, settlements, dismissals"
    ],
    "fitPrinciple": {
      "title": "Anything irreversible passes through a human.",
      "description": "Filings, settlements, fee agreements, demand letters, dismissals. The AI drafts, organizes, and surfaces — your attorneys decide and sign."
    },
    "systemsTitle": "What we actually build",
    "systemsSub": "Six systems we have deployed in production at law firms. None of them are chatbots. All of them are operational infrastructure that connects the tools you already use.",
    "systems": [
      {
        "number": "System / 01",
        "title": "AI Intake Qualification",
        "description": "After-hours web leads are qualified, summarized, routed, and logged into the CMS before staff arrives in the morning.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Webform"
      },
      {
        "number": "System / 02",
        "title": "Litigation Timeline Automation",
        "description": "Court deadlines, filings, response windows, and document requests are tracked from matter creation and surfaced before they become a problem.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "CMS"
      },
      {
        "number": "System / 03",
        "title": "Medical Records Pipeline",
        "description": "Records are requested, tracked across providers, chased on a schedule, and summarized as they come in. No more inbox archaeology.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Fax / HIE"
      },
      {
        "number": "System / 04",
        "title": "Client Status Engine",
        "description": "Clients get proactive, milestone-driven updates in plain English. Attorneys approve in a single click instead of writing emails from scratch.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "CMS"
      },
      {
        "number": "System / 05",
        "title": "Firm Knowledge Assistant",
        "description": "Attorneys retrieve case procedures, internal SOPs, template motions, and prior matter context in seconds — across the firm's full corpus.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Drive"
      },
      {
        "number": "System / 06",
        "title": "Discovery Workflow Orchestration",
        "description": "Requests, productions, and privilege logs move on a tracked rail. Nothing is \"in someone's pile\" — every artifact has a state.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "CMS"
      }
    ],
    "case": {
      "caseTitle": "In production.",
      "caseSub": "One example of what we've shipped in the legal space.",
      "tag": "Legal · Case study",
      "title": "Agentic Legal Ops That Scale Caseload Not Headcount",
      "description": "How a Florida personal injury defense firm running litigation across six disconnected systems transformed its case lifecycle from six legal assistants juggling manual work into a single agentic system recovering $330K/yr — with 95%+ deadline compliance across jurisdictions.",
      "linkHref": "/case-studies/gobel-flakes",
      "linkText": "Read the case study →",
      "stats": [
        {
          "value": "$330K/yr",
          "label": "Annual savings",
          "isEmber": true
        },
        {
          "value": "6 → 1",
          "label": "Headcount",
          "isEmber": false
        },
        {
          "value": "95%+",
          "label": "Deadline compliance",
          "isEmber": false
        }
      ]
    },
    "infraTitle": "Fits into the stack you already run",
    "infraSub": "We do not ask firms to migrate. We build legal AI software on top of the legal case management software you already run — AI for Clio, Filevine, MyCase, PracticePanther, Smokeball, and Litify. Your CMS stays the system of record, your comms stay where staff already work, and the AI lives in the seams between them.",
    "infra": [
      {
        "title": "Case management",
        "items": [
          "Clio",
          "MyCase",
          "PracticePanther",
          "Filevine",
          "Smokeball",
          "Litify"
        ]
      },
      {
        "title": "Communications",
        "items": [
          "Outlook",
          "Google Workspace",
          "Dialpad",
          "RingCentral",
          "Twilio",
          "Zoom"
        ]
      },
      {
        "title": "Documents & storage",
        "items": [
          "Google Drive",
          "OneDrive",
          "SharePoint",
          "NetDocuments",
          "iManage",
          "Dropbox"
        ]
      },
      {
        "title": "Workflow & data",
        "items": [
          "HubSpot",
          "Airtable",
          "Slack",
          "n8n",
          "Zapier",
          "Vector DB"
        ]
      }
    ],
    "philosophyTitle": "How we think about AI inside a law firm",
    "philosophySub": "",
    "philosophy": [
      {
        "number": "01",
        "title": "AI is operational infrastructure.",
        "description": "Not a feature, not a chatbot, not a magic button on a marketing page. The work it does is the same work your staff has always done — moved into a system where it runs reliably."
      },
      {
        "number": "02",
        "title": "Accuracy is the floor.",
        "description": "If a system is not measurably more accurate than your current process, we do not ship it. We measure before, after, and continuously — and we say so when something is off."
      },
      {
        "number": "03",
        "title": "Operational fit beats novelty.",
        "description": "The best AI system is the one that disappears into your firm's actual workflow. If staff have to change how they work to use it, it is the wrong system."
      },
      {
        "number": "04",
        "title": "Humans stay in the loop on judgment.",
        "description": "Strategy, negotiation, advocacy, and anything irreversible go through an attorney. The AI is the paralegal that never sleeps, not the partner."
      }
    ],
    "faqs": [
      {
        "q": "How long does AI implementation take for a law firm?",
        "a": "A first system — typically intake or client status — is in production inside 4 to 8 weeks. We start with a workflow audit, ship a single high-leverage system end-to-end, and only then expand. We do not believe in 6-month roadmaps that never reach a production user."
      },
      {
        "q": "What is involved in implementing AI at a law firm?",
        "a": "A weekly working session with a partner or operations lead, async access to a paralegal for workflow questions, and read-only credentials into the systems we are integrating with. No platform to learn. No staff retraining required until the system is live."
      },
      {
        "q": "How is law firm data protected with AI?",
        "a": "Data stays inside your existing systems. We do not store firm data in our infrastructure. Models we use are configured to not retain prompts, and access is scoped per matter, respecting the ACLs already in your CMS and drive."
      },
      {
        "q": "How accurate is AI in legal work?",
        "a": "Every system has a human checkpoint at the irreversible step — sending the email, filing the document, signing the agreement. The AI surfaces and drafts; an attorney or paralegal accepts. Errors are logged, reviewed weekly, and fed back into the system."
      },
      {
        "q": "Does AI replace your legal case management software?",
        "a": "No. Your CMS — Clio, Filevine, MyCase, whatever — stays the system of record. We build on top of it. The operational layer is additive."
      },
      {
        "q": "How much does legal AI software cost?",
        "a": "Fixed-fee for the initial audit and the first system. Retainer for ongoing operations, optimization, and additional systems. We do not bill hourly for AI work — outcomes, not seat time."
      },
      {
        "q": "What is the best legal case management software for insurance defense law firms?",
        "a": "There is no single best legal case management software for insurance defense law firms — Filevine, Clio, Litify, MyCase, and PracticePanther all serve defense work, and the right choice depends on case volume, carrier relationships, and reporting needs. The bigger leverage for most defense firms is not switching CMS but adding an AI operations layer on top of the one already in place. We have replaced legal case management software workflows entirely with an AI operating layer that automates the full litigation lifecycle."
      },
      {
        "q": "What can an AI paralegal actually do?",
        "a": "An AI paralegal handles the repetitive, system-to-system work that fills a paralegal's day — intake form parsing and CMS entry, medical records requests and follow-ups, deadline tracking, document classification, client status drafting, and matter context retrieval. It does not replace a human paralegal's judgment on what to prioritize, when to escalate, or how to handle a difficult client. Senior paralegals move from data entry to casework."
      },
      {
        "q": "How is AI used for legal document automation?",
        "a": "Legal document automation uses AI to draft, classify, and route the documents a law firm produces every day — intake packets, retainer agreements, demand letters, medical records summaries, discovery responses, status updates, and routine motions. The attorney reviews and signs. The AI handles the assembly. Done correctly, legal document automation cuts the time a firm spends on document production by 60 to 80 percent while keeping every irreversible action under attorney sign-off."
      }
    ]
  },
  "healthcare": {
    "slug": "healthcare",
    "title": "HIPAA-compliant AI for healthcare operations.",
    "subtitle": "Healthcare automation built around your operation — AI for clinical documentation, claims processing, prior authorization, and patient communication, deployed in the systems your practice already runs.",
    "bgImage": "/images/pages/industries/healthcare/hero-bg.svg",
    "realityTitle": "You are losing time and revenue in predictable places",
    "realitySub": "We have mapped operations at solo practices, multi-site groups, and hospital-affiliated specialty clinics. The specifics change. The friction points do not.",
    "realities": [
      {
        "number": "01",
        "title": "Front-desk staff are doing four jobs at once",
        "description": "Phones ringing, walk-ins waiting, eligibility checks pending, intake forms half-typed. The receptionist is the operational nerve center, and every interrupted call is a missed schedule, a missed copay, or a missed authorization window.",
        "meta": "Front-desk admin · 30–45% of staff hours"
      },
      {
        "number": "02",
        "title": "Eligibility and benefits are verified at the wrong time",
        "description": "Coverage is checked the day of the visit — sometimes after the patient is in the chair. Surprise denials, mid-month plan changes, and out-of-network confusion arrive as billing problems weeks later, by which point recovery is half the cost.",
        "meta": "Avoidable denials · 9–14% of submitted claims"
      },
      {
        "number": "03",
        "title": "Prior authorizations live in a fax purgatory",
        "description": "Procedures get scheduled before auth is approved. Faxes go out, faxes come back, status lives in a sticky note. The patient is on the books, the carrier hasn't responded, and the practice eats the gap when the OR is occupied.",
        "meta": "Auth turnaround · 5–12 days, no standard SLA"
      },
      {
        "number": "04",
        "title": "Claims denials get worked one at a time",
        "description": "An ERA arrives with a CARC code, a biller pulls the claim, the practice management system shows three notes from three different staff, and the appeal letter is rewritten from scratch. The same denial reason recurs every month and no one is fixing the upstream cause.",
        "meta": "Denial rework · 40–60 min per claim"
      },
      {
        "number": "05",
        "title": "Patient communication leaks at every milestone",
        "description": "Pre-op instructions go out by phone if there's time. Lab results show up in a portal the patient never logs into. The post-op follow-up question becomes a 2 AM voicemail and a no-show next week. Engagement collapses precisely where outcomes are decided.",
        "meta": "No-show rate · 12–22% of scheduled visits"
      },
      {
        "number": "06",
        "title": "Clinical notes are a tax on every visit",
        "description": "Providers spend 30–60 minutes a day finishing charts after the last patient leaves. Documentation drives burnout, drives turnover, and drives the next coding error. The EHR is the system of record and the operational bottleneck at the same time.",
        "meta": "Charting overhead · 1–2 hrs / provider / day"
      }
    ],
    "lifecycleTitle": "The operational lifecycle of a healthcare practice",
    "lifecycleSub": "Before we talk about AI, we map the machine. Every practice we work with starts here — the four operational surfaces every patient touches, and the work that happens on each.",
    "lifecycleStages": [
      {
        "number": "01",
        "title": "Access & intake",
        "description": "From first call to the chair. The fastest place to lose a patient — or break a claim.",
        "ops": [
          "Lead capture. Phone, web, referrals, after-hours",
          "Eligibility check. Real-time payer verification",
          "Demographics & forms. Pre-visit packets, e-sign"
        ]
      },
      {
        "number": "02",
        "title": "Clinical operations",
        "description": "The visit itself — and the documentation tail that follows it.",
        "ops": [
          "Chart prep. History pull, problem list, last visit",
          "Ambient documentation. Visit notes drafted from conversation",
          "Order entry. Labs, imaging, referrals, e-prescriptions"
        ]
      },
      {
        "number": "03",
        "title": "Revenue cycle",
        "description": "Where the work the practice has already done becomes the money the practice actually gets.",
        "ops": [
          "Charge capture. Visit → claim, no codes left on the table",
          "Prior authorization. Submit, track, escalate",
          "Claim submission. X12 837, scrubs, clearinghouse"
        ]
      },
      {
        "number": "04",
        "title": "Patient engagement",
        "description": "Everything that happens between visits — and decides whether the next visit happens at all.",
        "ops": [
          "Appointment reminders. Multi-channel, multi-touch",
          "Care-plan adherence. Med refills, follow-ups, instructions",
          "Results delivery. Plain-English summary + clinician note"
        ]
      }
    ],
    "fitTitle": "AI is infrastructure, not a replacement for your clinicians",
    "fitSub": "We do not believe in an \"AI doctor.\" We believe in an AI operations layer that takes the predictable, repetitive, system-to-system work off your team so your clinicians and billers can spend their time on the work that requires a license.",
    "aiHandles": [
      "Eligibility & benefits verification. Real-time checks against payer portals before the visit",
      "Prior authorization workflows. Packet drafting, submission, follow-up cadence",
      "Clinical note drafting. Ambient → structured note, provider edits and signs",
      "Charge capture & coding suggestions. ICD-10 + CPT from the note, flagged for billers",
      "Claim scrubbing. Rule checks, missing-field detection before the clearinghouse",
      "ERA reconciliation. Auto-post clean items, route exceptions",
      "Patient communication. Reminders, instructions, results, billing — channel-aware"
    ],
    "teamHandles": [
      "Clinical judgment. Diagnosis, treatment plans, escalation decisions",
      "Procedure consent. Conversations that require informed agreement",
      "Coding sign-off. Provider attests, biller approves the final claim",
      "Appeals strategy. Which denials to fight, how, and with what evidence",
      "Patient relationships. Hard news, sensitive cases, lifecycle care",
      "Operational exceptions. Anything that doesn't match the template",
      "Anything irreversible. Submitted claims, prescribed meds, signed orders"
    ],
    "fitPrinciple": {
      "title": "Anything irreversible passes through a human.",
      "description": "Diagnoses, prescriptions, signed orders, submitted claims, denied-claim appeals. The AI drafts, organizes, and surfaces — your clinicians and billers decide and sign."
    },
    "systemsTitle": "What we actually build",
    "systemsSub": "Six systems we have deployed in production at healthcare practices. None of them are chatbots. All of them are operational infrastructure that connects the tools you already use.",
    "systems": [
      {
        "number": "System / 01",
        "title": "Eligibility & Benefits Engine",
        "description": "Patient eligibility, copay, deductible, and authorization status are pulled in real time at the moment of scheduling — not the day of the visit.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "EHR"
      },
      {
        "number": "System / 02",
        "title": "Claims Submission & Reconciliation",
        "description": "X12 electronic claims are scrubbed, submitted, and reconciled against ERAs — clean items post automatically, exceptions go to a triaged work queue.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "EHR"
      },
      {
        "number": "System / 03",
        "title": "Prior Authorization Engine",
        "description": "Procedures that need auth are detected before scheduling, packets are drafted from the chart, and submissions are tracked through approval or denial.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "EHR"
      },
      {
        "number": "System / 04",
        "title": "Ambient Documentation Assistant",
        "description": "Visit conversations are turned into structured clinical notes — provider edits and signs. No more chart catch-up after hours.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "EHR"
      },
      {
        "number": "System / 05",
        "title": "Patient Communication Engine",
        "description": "Reminders, prep instructions, results, and billing messages go out on the right channel at the right time — with attribution back to the chart.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "EHR"
      },
      {
        "number": "System / 06",
        "title": "Denial Root-Cause System",
        "description": "Denials are grouped by reason, payer, and provider — root causes get fixed upstream instead of fought ticket-by-ticket downstream.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Practice mgmt"
      }
    ],
    "case": {
      "caseTitle": "In production.",
      "caseSub": "One example of what we've shipped in the healthcare space.",
      "tag": "Healthcare · Case study",
      "title": "End-to-End Dental Claims Processing and Reconciliation",
      "description": "How a dental practice replaced its clearinghouse and manual claims posting with AI claims processing and automated ERA reconciliation across 500+ CDT codes. A dental RCM software replacement that cut clearinghouse cost and accelerated A/R — built for dental practices running Open Dental.",
      "linkHref": "/case-studies/sanctifai-dental",
      "linkText": "Read the case study →",
      "stats": [
        {
          "value": "50%+",
          "label": "Clearinghouse cost cut",
          "isEmber": true
        },
        {
          "value": "500+",
          "label": "CDT codes in scope",
          "isEmber": false
        },
        {
          "value": "X12",
          "label": "Fully electronic claim cycle",
          "isEmber": false
        }
      ]
    },
    "infraTitle": "Fits into the stack you already run",
    "infraSub": "We do not ask practices to migrate. We build healthcare automation on top of the systems you already run — AI for Epic, athenahealth, eClinicalWorks, Open Dental, DrChrono, and Cerner. Your EHR stays the chart of record, your clearinghouse stays the rail to payers, and the AI lives in the seams between them.",
    "infra": [
      {
        "title": "EHR & practice mgmt",
        "items": [
          "Epic",
          "Cerner",
          "athenahealth",
          "eClinicalWorks",
          "DrChrono",
          "Open Dental"
        ]
      },
      {
        "title": "Revenue cycle",
        "items": [
          "Availity",
          "Change Healthcare",
          "Waystar",
          "Office Ally",
          "Inovalon",
          "Trizetto"
        ]
      },
      {
        "title": "Communications",
        "items": [
          "Twilio",
          "RingCentral",
          "Spruce",
          "Mend",
          "Klara",
          "Patient portals"
        ]
      },
      {
        "title": "Workflow & data",
        "items": [
          "HL7 / FHIR",
          "X12 837/835/270/271",
          "n8n",
          "Airtable",
          "Slack",
          "Vector DB"
        ]
      }
    ],
    "philosophyTitle": "How we think about AI inside a practice",
    "philosophySub": "",
    "philosophy": [
      {
        "number": "01",
        "title": "AI is operational infrastructure.",
        "description": "Not a feature, not a chatbot, not a magic button on a marketing page. The work it does is the same work your staff has always done — moved into a system where it runs reliably."
      },
      {
        "number": "02",
        "title": "Accuracy is the floor.",
        "description": "In healthcare, wrong is dangerous. If a system is not measurably more accurate than your current process, we do not ship it. We measure, calibrate, and disclose drift."
      },
      {
        "number": "03",
        "title": "Operational fit beats novelty.",
        "description": "The best AI system is the one that disappears into the practice's actual workflow. If staff have to change how they work to use it, it is the wrong system."
      },
      {
        "number": "04",
        "title": "Humans stay in the loop on care.",
        "description": "Diagnosis, treatment, prescribing, claims sign-off — all go through a licensed human. The AI prepares, drafts, and surfaces; clinicians and billers decide."
      }
    ],
    "faqs": [
      {
        "q": "How long does AI implementation take for a medical practice?",
        "a": "A first system — typically eligibility verification or claims reconciliation — is in production inside 4 to 8 weeks. We start with a workflow audit, ship a single high-leverage system end-to-end, and only then expand."
      },
      {
        "q": "What is involved in implementing AI at a medical practice?",
        "a": "A weekly working session with the practice manager or RCM lead, async access to a biller or clinician for workflow questions, and read-only credentials into the systems we are integrating with. No new platform to learn until the system is live."
      },
      {
        "q": "Is your AI HIPAA compliant?",
        "a": "Yes. We build HIPAA-compliant AI for healthcare operations. Data stays inside your existing systems. We sign BAAs with every model, storage, and processing layer we use. Models are configured to not retain prompts, access is scoped per role, and audit trails are written to your EHR or PM system."
      },
      {
        "q": "How accurate is AI in healthcare?",
        "a": "Every system has a human checkpoint at the clinical or financial decision — submitting a claim, sending an order, prescribing a medication. The AI surfaces and drafts; a clinician or biller accepts. Errors are logged, reviewed weekly, and fed back."
      },
      {
        "q": "Does AI replace your EHR system?",
        "a": "No. Your EHR — Epic, athenahealth, Open Dental, whatever — stays the system of record. We build on top of it. The operational layer is additive."
      },
      {
        "q": "How much does healthcare AI cost?",
        "a": "Fixed-fee for the initial audit and the first system. Retainer for ongoing operations, optimization, and additional systems. We do not bill hourly for AI work — outcomes, not seat time."
      },
      {
        "q": "How much does an AI medical scribe cost?",
        "a": "AI medical scribe pricing depends on the practice's specialty, EHR, and visit volume. Off-the-shelf scribe tools price per provider per month. Custom builds — where the scribe is integrated into the practice's existing chart workflow rather than running as a separate tool — are priced as a fixed-fee build plus ongoing retainer. We baseline charting time before deployment and report against that baseline."
      },
      {
        "q": "What is AI revenue cycle management?",
        "a": "AI revenue cycle management automates the work between a completed visit and posted payment — eligibility verification, prior authorization, charge capture, claim scrubbing, submission, ERA reconciliation, and denial management. The clinician and biller stay in the loop on every clinical or financial decision. The AI drafts, organizes, and surfaces. A human approves and signs."
      },
      {
        "q": "Can AI integrate with my EHR?",
        "a": "Yes. We build AI for Epic, athenahealth, eClinicalWorks, Open Dental, DrChrono, Cerner, and most modern EHR systems — using HL7/FHIR feeds, X12 transactions, and direct API access where the EHR supports it. We do not replace the EHR. The chart stays the source of truth."
      }
    ]
  },
  "insurance": {
    "slug": "insurance",
    "title": "AI for insurance automation — carriers and agencies.",
    "subtitle": "AI for insurance operations — claims automation, underwriting automation, policy administration, and agent enablement, built around how your carrier or agency actually runs.",
    "bgImage": "/images/pages/industries/insurance/hero-bg.svg",
    "realityTitle": "You are losing time and revenue in predictable places",
    "realitySub": "We have mapped operations at regional carriers, MGAs, and national specialty lines. The specifics change. The friction points do not.",
    "realities": [
      {
        "number": "01",
        "title": "FNOL is a phone tree and a spreadsheet",
        "description": "First Notice of Loss comes in after hours, on weekends, and across time zones. The intake agent captures a few fields, queues a callback, and the policyholder waits 18 hours for the first conversation. By the time the adjuster has the file, the photos are already on Facebook.",
        "meta": "Initial contact lag · 12–24 hrs after FNOL"
      },
      {
        "number": "02",
        "title": "Claims documents arrive in twelve different shapes",
        "description": "Police reports, repair estimates, medical bills, photos, contractor invoices — every one a different format, every one re-keyed into the claims system. The adjuster spends more time data-entering than adjusting.",
        "meta": "Doc handling · 35–55% of adjuster day"
      },
      {
        "number": "03",
        "title": "Underwriting decisions sit on supplemental requests",
        "description": "An underwriter asks for one more document and the application stops. The agent calls the insured, the insured emails a PDF, no one tracks the cycle. Three weeks later, a clean risk has shopped elsewhere.",
        "meta": "Avg. cycle drag · 3–8 days per supplemental"
      },
      {
        "number": "04",
        "title": "Policy administration eats the back office",
        "description": "Endorsements, renewals, cancellations, address changes — every one a form, every one a phone call, every one a manual update across the policy admin system, the agent portal, and the GL. Errors compound across the chain.",
        "meta": "Service ratio · 1 CSR per 800–1,200 policies"
      },
      {
        "number": "05",
        "title": "Fraud signals are noticed too late",
        "description": "Patterns that would flag a suspicious claim — repeat parties, repeat shops, repeat timing — show up in three different systems. SIU sees them after the payment goes out. Recovery is a fraction of prevention.",
        "meta": "Avg. fraud detection · post-payment, not pre"
      },
      {
        "number": "06",
        "title": "Agents are paid to sell and stuck doing service",
        "description": "Producers spend half their week on COIs, certs, renewals, and 'just one more form.' The carrier expects the agent to be the customer interface, but the work the customer needs is admin work — and it kills new business.",
        "meta": "Producer service work · 40–55% of week"
      }
    ],
    "lifecycleTitle": "The operational lifecycle of an insurance carrier or agency",
    "lifecycleSub": "Before we talk about AI, we map the machine. Every carrier we work with starts here — the four operational surfaces every policy and claim touches, and the work that happens on each.",
    "lifecycleStages": [
      {
        "number": "01",
        "title": "Quote & underwriting",
        "description": "From submission to bound policy. Where speed wins business — and bad data costs portfolios.",
        "ops": [
          "Submission intake. Agent, broker, direct — multi-channel",
          "Risk data pull. Carrier APIs, MVR, prior loss runs",
          "Rate & quote. Run, compare, present"
        ]
      },
      {
        "number": "02",
        "title": "Claims operations",
        "description": "The middle of the funnel — FNOL through settlement. Where customer experience and loss ratios both get decided.",
        "ops": [
          "FNOL capture. Phone, web, app, chat, after-hours",
          "Triage & assign. Severity, line, geography, adjuster",
          "Document intake. Photos, reports, estimates, bills"
        ]
      },
      {
        "number": "03",
        "title": "Policy servicing",
        "description": "Everything that happens between bind and renewal — and decides whether the policy renews at all.",
        "ops": [
          "Endorsements. Coverage changes, named insureds, vehicles",
          "Renewals. Re-rate, re-quote, re-issue, communicate",
          "Billing & lapse. Invoices, payment plans, reinstatement"
        ]
      },
      {
        "number": "04",
        "title": "Distribution & service",
        "description": "Agents, brokers, and policyholders — the front line that defines the carrier's reputation.",
        "ops": [
          "Agent enablement. Quote support, product training, comp",
          "Broker submissions. Multi-line brokerage workflow",
          "Policyholder service. Phone, chat, portal, app"
        ]
      }
    ],
    "fitTitle": "AI is infrastructure, not a replacement for your adjusters and underwriters",
    "fitSub": "We do not believe in an \"AI adjuster.\" We believe in an AI operations layer that takes the predictable, repetitive, system-to-system work off your team so your licensed staff can spend their time on the work the policy requires.",
    "aiHandles": [
      "FNOL intake & triage. Conversational capture, severity scoring, adjuster routing",
      "Document classification. Police reports, estimates, bills, photos — sorted and indexed",
      "Supplemental chase. Identify missing docs, send requests, track receipt",
      "Policy admin orchestration. Endorsements, renewals, cancels — across systems",
      "Knowledge retrieval. Coverage forms, endorsements, carrier rules",
      "Communications. Claimant updates, policyholder service, agent comms",
      "Fraud signal aggregation. Cross-system pattern detection for SIU"
    ],
    "teamHandles": [
      "Coverage determination. What is — and is not — covered",
      "Reserve setting. Adjuster judgment on exposure",
      "Settlement decisions. Negotiation, approval authority",
      "Underwriting risk calls. Bind, decline, refer to senior",
      "SIU investigation. Fraud confirmation, EUO, referrals",
      "Complex customer conversations. Denials, large losses, escalations",
      "Anything irreversible. Issued policies, paid claims, cancellations"
    ],
    "fitPrinciple": {
      "title": "Anything regulated passes through a human.",
      "description": "Coverage determinations, reserves, settlements, declinations, cancellations. The AI drafts, organizes, and surfaces — your licensed adjusters and underwriters decide and sign."
    },
    "systemsTitle": "What we actually build",
    "systemsSub": "Six systems that map to the operational realities of running a carrier. None of them are chatbots. All of them are operational infrastructure that connects the tools you already use.",
    "systems": [
      {
        "number": "System / 01",
        "title": "FNOL Intake & Triage",
        "description": "Loss notices captured 24/7 across phone, web, and chat — qualified, classified, and routed to the right adjuster before staff arrives.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Phone"
      },
      {
        "number": "System / 02",
        "title": "Documents-to-File Pipeline",
        "description": "Photos, reports, estimates, and bills get parsed, classified, and filed to the claim file with structured data extracted into the system of record.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Email"
      },
      {
        "number": "System / 03",
        "title": "Submission & Supplemental Engine",
        "description": "Broker submissions are parsed, risk data is pulled, missing items are chased on a cadence — underwriters see complete submissions instead of half-files.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Email"
      },
      {
        "number": "System / 04",
        "title": "Endorsement & Renewal Engine",
        "description": "Policy changes, renewals, cancellations, and COIs run as orchestrated workflows — agents and policyholders get same-day turnaround, errors stop compounding.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "PAS"
      },
      {
        "number": "System / 05",
        "title": "Carrier Knowledge Assistant",
        "description": "Coverage forms, endorsements, underwriting rules, and product manuals retrievable by agents and reps in seconds — always citing the source document.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Drive"
      },
      {
        "number": "System / 06",
        "title": "Fraud Signal Aggregator",
        "description": "Patterns across parties, providers, shops, and timing are surfaced to SIU before payment — not after. Suspicious files flagged with reasoning, not opaque scores.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Claims system"
      }
    ],
    "case": {
      "caseTitle": "In production.",
      "caseSub": "One example of what we've shipped in the insurance & legal space.",
      "tag": "Insurance & Legal · Case study",
      "title": "A Multi-Agent AI Intake System — the FNOL Pattern Carriers Use",
      "description": "How a Florida personal injury defense firm built a six-agent AI intake system — greeting, qualifying, classifying case type, and pushing structured lead data straight into case management. The same multi-agent AI claims processing pattern carriers use for FNOL automation and agencies use for submission intake.",
      "linkHref": "/case-studies/grossman-green",
      "linkText": "Read the case study →",
      "stats": [
        {
          "value": "24/7",
          "label": "Intake coverage",
          "isEmber": true
        },
        {
          "value": "6",
          "label": "Specialized agents",
          "isEmber": false
        },
        {
          "value": "Filevine",
          "label": "Direct CMS sync",
          "isEmber": false
        }
      ]
    },
    "infraTitle": "Fits into the stack you already run",
    "infraSub": "We do not ask carriers or agencies to migrate. We build insurance automation on top of the policy administration software you already run — AI for Guidewire, Duck Creek, Majesco, Applied Epic, EZLynx, and Insurity. Your PAS stays the system of record, your claims system stays the rail, and the AI lives in the seams between them.",
    "infra": [
      {
        "title": "Policy admin",
        "items": [
          "Guidewire",
          "Duck Creek",
          "Majesco",
          "Insurity",
          "Applied Epic",
          "EZLynx"
        ]
      },
      {
        "title": "Claims systems",
        "items": [
          "Guidewire ClaimCenter",
          "Snapsheet",
          "ImageRight",
          "DocuPhase",
          "Origami",
          "Custom CMS"
        ]
      },
      {
        "title": "Communications",
        "items": [
          "Twilio",
          "RingCentral",
          "Outlook",
          "Email",
          "Chat",
          "Agent portals"
        ]
      },
      {
        "title": "Workflow & data",
        "items": [
          "ACORD forms",
          "ISO ClaimSearch",
          "LexisNexis",
          "n8n",
          "Slack",
          "Vector DB"
        ]
      }
    ],
    "philosophyTitle": "How we think about AI inside a carrier",
    "philosophySub": "",
    "philosophy": [
      {
        "number": "01",
        "title": "AI is operational infrastructure.",
        "description": "Not a feature, not a chatbot, not a magic button on a marketing page. The work it does is the same work your staff has always done — moved into a system where it runs reliably."
      },
      {
        "number": "02",
        "title": "Accuracy is the floor.",
        "description": "Insurance is a regulated business. If a system is not measurably more accurate than your current process, we do not ship it. We measure, calibrate, and disclose drift to compliance."
      },
      {
        "number": "03",
        "title": "Operational fit beats novelty.",
        "description": "The best AI system is the one that disappears into the carrier's actual workflow. If staff have to change how they work to use it, it is the wrong system."
      },
      {
        "number": "04",
        "title": "Humans stay in the loop on coverage.",
        "description": "Coverage calls, reserve setting, settlements, declinations, fraud confirmations — all go through a licensed adjuster or underwriter. The AI prepares, drafts, and surfaces."
      }
    ],
    "faqs": [
      {
        "q": "How long does AI implementation take for an insurance carrier or agency?",
        "a": "A first system — typically FNOL triage or supplemental chase — is in production inside 4 to 8 weeks. We start with a workflow audit, ship a single high-leverage system end-to-end, and only then expand."
      },
      {
        "q": "What is involved in implementing AI at an insurance carrier?",
        "a": "A weekly working session with a claims, underwriting, or operations lead, async access to an adjuster or CSR for workflow questions, and read-only credentials into the systems we are integrating with. No new platform to learn until the system is live."
      },
      {
        "q": "How is policyholder data protected with AI?",
        "a": "Data stays inside your existing systems. We do not store carrier data in our infrastructure. Models we use are configured to not retain prompts, access is scoped per role and per state, and audit trails are written to your PAS or claims system."
      },
      {
        "q": "How accurate is AI in insurance operations?",
        "a": "Every system has a human checkpoint at the regulated decision — coverage, reserve, payment, decline, cancel. The AI surfaces and drafts; a licensed person accepts. Errors are logged, reviewed weekly, and fed back into the system."
      },
      {
        "q": "Does AI replace your policy administration software?",
        "a": "No. Your PAS — Guidewire, Duck Creek, Majesco, in-house — stays the system of record. We build on top of it. The operational layer is additive."
      },
      {
        "q": "How much does insurance automation cost?",
        "a": "Fixed-fee for the initial audit and the first system. Retainer for ongoing operations, optimization, and additional systems. We do not bill hourly for AI work — outcomes, not seat time."
      },
      {
        "q": "What is the best policy administration software for AI integration?",
        "a": "Most modern policy administration software — Guidewire, Duck Creek, Majesco, Insurity, Applied Epic, EZLynx — supports the API access and data export needed to layer AI on top. The right choice depends on line of business, regulatory footprint, and carrier vs. agency context. The bigger leverage for most insurers is not switching PAS but adding an AI operations layer on top of the one already in place — automating endorsements, renewals, cancellations, and COIs without re-platforming."
      },
      {
        "q": "How does AI claims processing work?",
        "a": "AI claims processing automates the work between FNOL and settlement — conversational FNOL intake across phone, web, and chat; severity scoring; coverage matching; adjuster routing; document classification of police reports, repair estimates, medical bills, and photos; supplemental document chase; and SIU fraud pattern detection. Every regulated decision — coverage, reserve, payment, decline — stays under a licensed adjuster. The AI surfaces and drafts. A human signs."
      },
      {
        "q": "Can AI work with Guidewire, Duck Creek, or other carrier systems?",
        "a": "Yes. We build AI for Guidewire, Duck Creek, Majesco, Applied Epic, EZLynx, Insurity, and most modern policy administration software and claims systems — using API access, ACORD form integration, and document workflow tools where the system supports it. Custom or legacy systems — AS/400, mainframe, in-house PAS — we integrate where your work already lives. We do not replace the PAS or claims system. They stay the system of record."
      }
    ]
  },
  "financial-services": {
    "slug": "financial-services",
    "title": "AI for financial services — RIAs, fund administrators, and family offices.",
    "subtitle": "KYC automation, compliance, client reporting, surveillance, and advisor operations — built on custom AI for audit-grade environments and the systems your firm already runs.",
    "bgImage": "/images/pages/industries/financial-services/hero-bg.svg",
    "realityTitle": "You are losing time and revenue in predictable places",
    "realitySub": "We have mapped operations at RIAs, fund administrators, family offices, and broker-dealers. The specifics change. The friction points do not.",
    "realities": [
      {
        "number": "01",
        "title": "Investor onboarding takes weeks, not minutes",
        "description": "KYC, accreditation, suitability, AML — each step asks for documents the investor has already sent twice. Forms get re-collected, signatures get re-chased, and a $5M commitment waits two weeks while ops chases a missing W-9.",
        "meta": "Onboarding cycle · 7–21 days, friction-loaded"
      },
      {
        "number": "02",
        "title": "Compliance is a paper trail held together with spreadsheets",
        "description": "Disclosures, attestations, supervisory reviews, trade attestations — every line of policy maps to a row in a spreadsheet that someone reconciles by hand once a quarter. Audit-ready only on Audit Day.",
        "meta": "Comp/audit prep · multi-week sprints, recurring"
      },
      {
        "number": "03",
        "title": "Client reporting is a manual assembly job",
        "description": "Quarterly reports require pulling positions, fees, attribution, and commentary across three systems. Analysts spend a week formatting PDFs that clients open, scan, and forward to their accountants without comment.",
        "meta": "Reporting prep · 40–80 hrs / quarter / team"
      },
      {
        "number": "04",
        "title": "Data lives in silos that do not talk",
        "description": "CRM, portfolio accounting, custody, document management, compliance — five systems, three vendors, two homegrown extracts. Asking 'how exposed are we to X?' takes a week and a senior analyst.",
        "meta": "Cross-system question lag · days, not seconds"
      },
      {
        "number": "05",
        "title": "Advisor and PM time goes to assembly, not advice",
        "description": "Senior people spend hours each week pulling prep packets, writing meeting notes, and reconciling positions. The work that earns the fee — judgment, relationships, strategy — gets the leftover time.",
        "meta": "Advisor admin · 30–45% of working week"
      },
      {
        "number": "06",
        "title": "Fraud and surveillance signals lag the activity",
        "description": "Suspicious trading, unusual transfers, anomalous communications — reviewed days after the fact, in batches, by exception. Recovery is a fraction of prevention.",
        "meta": "Detection latency · days to weeks behind activity"
      }
    ],
    "lifecycleTitle": "The operational lifecycle of an RIA, fund administrator, or family office",
    "lifecycleSub": "Before we talk about AI, we map the machine. Every firm we work with starts here — the four operational surfaces every client and entity touches, and the work that happens on each.",
    "lifecycleStages": [
      {
        "number": "01",
        "title": "Onboarding & KYC",
        "description": "From first touch to funded account. Where new business is won — or lost to friction.",
        "ops": [
          "Investor intake. Suitability, accreditation, qualification",
          "KYC / AML. Identity, screening, source of funds",
          "Document collection. Subscription, W-9/W-8, ID, formation"
        ]
      },
      {
        "number": "02",
        "title": "Compliance & operations",
        "description": "The systems of record that keep the firm audit-ready and the regulators satisfied.",
        "ops": [
          "Disclosures & attestations. Quarterly, annual, employee-level",
          "Surveillance & monitoring. Trade review, comms, transfers",
          "Policy & procedure. Updates, distribution, attestation"
        ]
      },
      {
        "number": "03",
        "title": "Client servicing & reporting",
        "description": "The ongoing relationship — quarterly cycles, statements, queries, and the work between meetings.",
        "ops": [
          "Statements & confirms. Generate, deliver, archive",
          "Performance reporting. TWR, IRR, attribution, commentary",
          "Client requests. Distributions, statements, queries"
        ]
      },
      {
        "number": "04",
        "title": "Investment & advisory ops",
        "description": "The work that actually moves the portfolio — and the operational tail it leaves behind.",
        "ops": [
          "Research synthesis. Memos, comparables, models",
          "Trade workflow. Allocation, execution, settlement",
          "Cap table & SPV ops. Issuance, ledgers, waterfalls"
        ]
      }
    ],
    "fitTitle": "AI is infrastructure, not a replacement for your advisors and compliance team",
    "fitSub": "We do not believe in an \"AI advisor.\" We believe in an AI operations layer that takes the predictable, repetitive, system-to-system work off your team so your licensed staff can spend their time on the work the regulation requires.",
    "aiHandles": [
      "KYC packet collection. Conversational intake, doc parsing, gap detection",
      "Document classification. Subs, IDs, W-forms, entity docs — auto-filed",
      "Disclosure & attestation cycles. Distribute, track, escalate, evidence",
      "Surveillance signal aggregation. Trade, comms, transfer pattern detection",
      "Reporting assembly. Performance, attribution, draft commentary",
      "Cross-system retrieval. Single-question answers across CRM/PA/custody",
      "Investor communications. Statements, confirmations, lifecycle nudges"
    ],
    "teamHandles": [
      "Suitability & advice. What the client should do — and why",
      "Investment decisions. Allocation, position sizing, exits",
      "Compliance sign-off. CCO approves attestations and policies",
      "Trade execution authority. PM directs, trader executes",
      "Client relationships. Tough conversations, lifecycle planning",
      "Audit & regulator response. Final answers, attested by an officer",
      "Anything irreversible. Trades, transfers, accepted KYC, signed reports"
    ],
    "fitPrinciple": {
      "title": "Anything regulated passes through a human.",
      "description": "Trades, transfers, KYC sign-off, compliance attestations, accepted disclosures. The AI drafts, organizes, and surfaces — your licensed advisors and CCO decide and sign."
    },
    "systemsTitle": "What we actually build",
    "systemsSub": "Six systems that map to the operational realities of running an audit-grade firm. None of them are chatbots in the marketing sense. All of them are operational infrastructure.",
    "systems": [
      {
        "number": "System / 01",
        "title": "KYC & Onboarding Engine",
        "description": "Conversational AI walks investors through KYC, AML, accreditation, and subscription — collecting ~150 compliance variables per investor and pushing structured data to ops.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Web portal"
      },
      {
        "number": "System / 02",
        "title": "Disclosure & Attestation Cycles",
        "description": "Quarterly and annual disclosure cycles run as orchestrated workflows — distributed, attested, evidenced, and audit-ready without spreadsheets.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "HRIS"
      },
      {
        "number": "System / 03",
        "title": "Client Reporting Assembly",
        "description": "Quarterly performance, attribution, fees, and commentary drafts assembled from portfolio accounting and custody — analysts review and polish instead of pulling and pasting.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Portfolio accounting"
      },
      {
        "number": "System / 04",
        "title": "Investor & Cap-Table Operations",
        "description": "Subscription tracking, SPV ledgers, waterfall calculations, and investor communications run as a system — every event has a state, every action has an audit trail.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Cap-table mgmt"
      },
      {
        "number": "System / 05",
        "title": "Cross-System Knowledge Assistant",
        "description": "Advisors and PMs ask questions of the firm's actual data — exposures, comps, prior memos — and get cited answers in seconds, not days.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Drive"
      },
      {
        "number": "System / 06",
        "title": "Surveillance & Anomaly Aggregator",
        "description": "Suspicious trades, communications, and transfers are surfaced to compliance with cited reasoning — pre-trade where possible, near real-time everywhere else.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "OMS"
      }
    ],
    "case": {
      "caseTitle": "In production.",
      "caseSub": "One example of what we've shipped in the financial services space.",
      "tag": "Financial Services · Case study",
      "title": "Fund Administration Software Replacement — AI KYC for 1,000+ SPVs",
      "description": "How a fund administration firm replaced fragmented, manual investor onboarding with a custom AI KYC platform — KYC automation across 200+ LLCs and 300+ entities, built to scale to 1,000+ SPVs. A fund administration software replacement that turned a multi-week onboarding cycle into an audit-grade workflow.",
      "linkHref": "/case-studies/deal-answer",
      "linkText": "Read the case study →",
      "stats": [
        {
          "value": "200+",
          "label": "LLCs onboarded",
          "isEmber": true
        },
        {
          "value": "~150",
          "label": "Compliance variables",
          "isEmber": false
        },
        {
          "value": "1,000+",
          "label": "SPVs supported",
          "isEmber": false
        }
      ]
    },
    "infraTitle": "Fits into the stack you already run",
    "infraSub": "We do not ask firms to migrate. We build AI compliance software and operational layers on top of the RIA software and fund administration software you already run — AI for Addepar, Orion, Black Diamond, Tamarac, SS&C, Allvue, Salesforce, Wealthbox, and Redtail. Your CRM stays the relationship system, your PA stays the portfolio system, and the AI lives in the seams between them.",
    "infra": [
      {
        "title": "CRM & client data",
        "items": [
          "Salesforce",
          "HubSpot",
          "Wealthbox",
          "Redtail",
          "Affinity",
          "Custom CRM"
        ]
      },
      {
        "title": "Portfolio & accounting",
        "items": [
          "Addepar",
          "Orion",
          "Black Diamond",
          "Tamarac",
          "SS&C",
          "Allvue"
        ]
      },
      {
        "title": "Compliance & docs",
        "items": [
          "ComplySci",
          "MyComplianceOffice",
          "DocuSign",
          "iManage",
          "NetDocuments",
          "Drive"
        ]
      },
      {
        "title": "Workflow & data",
        "items": [
          "Custodian APIs",
          "Plaid",
          "n8n",
          "Slack",
          "Vector DB",
          "Airtable"
        ]
      }
    ],
    "philosophyTitle": "How we think about AI inside a financial services firm",
    "philosophySub": "",
    "philosophy": [
      {
        "number": "01",
        "title": "AI is operational infrastructure.",
        "description": "Not a feature, not a chatbot, not a magic button on a marketing page. The work it does is the same work your staff has always done — moved into a system where it runs reliably."
      },
      {
        "number": "02",
        "title": "Accuracy is the floor.",
        "description": "Financial services is a regulated, audited business. If a system is not measurably more accurate than your current process, we do not ship it. We measure, calibrate, and disclose drift to compliance."
      },
      {
        "number": "03",
        "title": "Operational fit beats novelty.",
        "description": "The best AI system is the one that disappears into the firm's actual workflow. If staff have to change how they work to use it, it is the wrong system."
      },
      {
        "number": "04",
        "title": "Humans stay in the loop on advice and execution.",
        "description": "Suitability, allocation, trade execution, KYC sign-off, attestations — all go through a licensed human. The AI prepares, drafts, and surfaces."
      }
    ],
    "faqs": [
      {
        "q": "How long does AI implementation take for an RIA or fund administrator?",
        "a": "A first system — typically KYC/onboarding or reporting assembly — is in production inside 4 to 8 weeks. We start with a workflow audit, ship a single high-leverage system end-to-end, and only then expand."
      },
      {
        "q": "What is involved in implementing AI compliance software at a financial services firm?",
        "a": "A weekly working session with the CCO, COO, or head of ops, async access to advisors or analysts for workflow questions, and read-only credentials into the systems we are integrating with. No new platform to learn until the system is live."
      },
      {
        "q": "How is client and investor data protected with AI?",
        "a": "Data stays inside your existing systems. We do not store firm data in our infrastructure. Models we use are configured to not retain prompts, access is scoped per role and per entity, and audit trails are written to your CRM, PA, and compliance system."
      },
      {
        "q": "How accurate is AI in audit-grade financial services?",
        "a": "Every system has a human checkpoint at the regulated decision — submitting a KYC, sending a statement, attesting a disclosure, executing a trade. The AI surfaces and drafts; a licensed person accepts. Every AI write is timestamped, attributed, and reversible so SOC 2 and SEC examinations see a clean trail."
      },
      {
        "q": "Does AI replace your RIA software or fund administration software?",
        "a": "No. Your CRM, portfolio accounting, custody — all stay systems of record. We build on top of them. The operational layer is additive."
      },
      {
        "q": "How much does AI for financial services cost?",
        "a": "Fixed-fee for the initial audit and the first system. Retainer for ongoing operations, optimization, and additional systems. We do not bill hourly for AI work — outcomes, not seat time."
      },
      {
        "q": "What is the best KYC software for fund administrators?",
        "a": "There is no single best KYC software for fund administrators — most firms run KYC on top of a CRM, a document management system, and a custodian portal, with manual coordination between them. The bigger leverage is not switching tools but adding AI KYC automation that orchestrates the existing systems: conversational intake, document parsing, sanctions and PEP screening, and audit-grade evidence packets, all written back to your CRM and compliance system of record."
      },
      {
        "q": "How does AI work with Addepar, Orion, or other portfolio systems?",
        "a": "We build AI for Addepar, Orion, Black Diamond, Tamarac, SS&C, Allvue, and most modern portfolio accounting systems — using API access and structured data exports where the system supports it. The AI reads positions, attribution, and performance data to assemble client reports and answer cross-system queries. We do not replace the portfolio system. It stays the system of record."
      },
      {
        "q": "What does compliance automation actually automate?",
        "a": "Compliance automation handles the recurring, evidenced work that consumes a CCO's quarter — distributing disclosures and attestations, tracking responses, escalating non-compliance, archiving evidence per cycle, and running trade and communications surveillance against pattern signals. Every regulated decision — approving a disclosure, attesting a policy, closing a cycle, escalating to SIU — stays under the CCO. The AI surfaces, drafts, and routes. A licensed person signs."
      }
    ]
  },
  "ecommerce-d2c": {
    "slug": "ecommerce-d2c",
    "title": "AI for ecommerce automation — modern DTC brands.",
    "subtitle": "AI customer support agents, refund-save, returns automation, post-purchase comms, and lifecycle retention — custom-built for DTC operations and the stack your brand already runs.",
    "bgImage": "/images/pages/industries/ecommerce-d2c/hero-bg.svg",
    "realityTitle": "You are losing time and revenue in predictable places",
    "realitySub": "We have mapped operations at solo founders, scaled D2C brands, and multi-brand DTC operators. The specifics change. The friction points do not.",
    "realities": [
      {
        "number": "01",
        "title": "Ticket volume grows faster than headcount",
        "description": "Q4 hits, ad spend doubles, and tickets triple. Macros fall apart, response times slip, CSAT slides, and the brand's most public-facing surface — support — becomes its biggest liability. Hiring lags by a month and quality lags by three.",
        "meta": "Q4 ticket spikes · 2–4× baseline, predictable"
      },
      {
        "number": "02",
        "title": "Refunds are processed, not recovered",
        "description": "A customer asks for a refund, an agent processes it. No exchange offered, no save attempted, no upsell tried. The brand pays out and learns nothing. Refund volume becomes a fixed cost instead of a recoverable revenue line.",
        "meta": "Refund-save rate · < 5% at most brands"
      },
      {
        "number": "03",
        "title": "Returns operations bleed margin twice",
        "description": "Inbound returns are received, inspected, restocked or disposed — manually. The data never closes the loop with merch and product, so the same defective SKU keeps shipping. Margin leaks at the warehouse and again in the next manufacturing run.",
        "meta": "Return rate signal · weeks behind, undiagnosed"
      },
      {
        "number": "04",
        "title": "Post-purchase comms are a guess",
        "description": "Shipping notifications, delay alerts, delivery confirmations — running through three vendors, no consistent voice, no consistent timing. Customers email asking 'where is my order?' and the brand pays an agent to answer a question shipping already answered.",
        "meta": "WISMO tickets · 25–40% of inbound volume"
      },
      {
        "number": "05",
        "title": "Attribution is half-blind by Day 1",
        "description": "iOS, ad blockers, cookie attrition — the dashboard says one thing, the bank account says another. Decisions get made on attribution that everyone privately distrusts. New channels are starved, old channels are over-credited.",
        "meta": "Attribution gap · platform-reported vs. actual"
      },
      {
        "number": "06",
        "title": "Retention is run by a calendar, not by signal",
        "description": "Lifecycle emails go out on a fixed schedule regardless of what the customer actually did. The high-value customer gets the same nudge as the lapsed one. LTV stalls because the signals the brand needs are sitting unused in five systems.",
        "meta": "Lifecycle ROI ceiling · without per-customer signal"
      }
    ],
    "lifecycleTitle": "The operational lifecycle of a DTC brand",
    "lifecycleSub": "Before we talk about AI, we map the machine. Every brand we work with starts here — the four operational surfaces every customer and order touches, and the work that happens on each.",
    "lifecycleStages": [
      {
        "number": "01",
        "title": "Acquisition & site ops",
        "description": "From ad click to checkout. Where margin is set — and where most of the work is invisible.",
        "ops": [
          "Landing & paid traffic. LP variants, audience, creative",
          "Site search & discovery. Query understanding, merchandising",
          "Cart & checkout ops. Recovery, payment errors, fraud"
        ]
      },
      {
        "number": "02",
        "title": "Fulfillment & post-purchase",
        "description": "Order placed to package delivered. The longest stretch of customer experience the brand controls.",
        "ops": [
          "Order routing. Warehouse, 3PL, dropship logic",
          "Inventory sync. Across SKUs, channels, warehouses",
          "Shipping & tracking. Carrier choose, notify, recover"
        ]
      },
      {
        "number": "03",
        "title": "Support & service",
        "description": "Every customer-initiated touch. Where retention and revenue both live — and where most brands hemorrhage labor.",
        "ops": [
          "Ticket intake. Email, chat, social, phone",
          "Order lookup & WISMO. Status, tracking, ETA, recovery",
          "Refund & save. Triage, offer, exchange, retain"
        ]
      },
      {
        "number": "04",
        "title": "Lifecycle & retention",
        "description": "The work between the first order and the next one. Where LTV is built — or quietly evaporates.",
        "ops": [
          "Welcome & onboarding. First-purchase education, expectations",
          "Replenishment & subscription. Cadence, flex, churn save",
          "Reviews & UGC. Solicit, moderate, surface"
        ]
      }
    ],
    "fitTitle": "AI is infrastructure, not a replacement for your CX team",
    "fitSub": "We do not believe in an \"AI agent\" that replaces your team. We believe in an AI operations layer that takes the predictable, repetitive, system-to-system work off your CX so your humans can focus on brand, escalations, and the conversations that build LTV.",
    "aiHandles": [
      "Ticket triage & resolution. WISMO, refunds, exchanges — resolved at full speed",
      "Refund pushback & saves. Offer alternative, exchange, store credit on-brand",
      "Order lookup & status. Carrier + ERP cross-reference, ETA precision",
      "Post-purchase communications. Pre-ship, delay, delivered — consistent voice",
      "Returns triage. Reason capture, route, restock or refund logic",
      "Lifecycle nudges. Signal-driven, not calendar-driven",
      "Cross-system retrieval. Single-question answers across ERP, 3PL, CRM"
    ],
    "teamHandles": [
      "Brand voice & positioning. How we sound, what we promise",
      "Promotion strategy. Stacking rules, gross-margin thresholds",
      "Escalations. Damaged-in-transit, fraud, legal, VIP",
      "Product & merch decisions. What to make, kill, restock, evolve",
      "Vendor & 3PL relationships. SLAs, exceptions, contracts",
      "Crisis communications. Recalls, outages, public response",
      "Anything irreversible. Large refunds, public statements, recalls"
    ],
    "fitPrinciple": {
      "title": "Anything brand-defining or irreversible passes through a human.",
      "description": "Large refunds, recall comms, escalation responses, public statements. The AI resolves the routine, drafts the nuanced — your team approves anything that affects the brand."
    },
    "systemsTitle": "What we actually build",
    "systemsSub": "Six systems we have deployed in production at DTC brands. None of them are chatbots in the marketing sense. All of them are operational infrastructure that connects the tools you already use.",
    "systems": [
      {
        "number": "System / 01",
        "title": "AI Support Agent",
        "description": "Tickets across email, chat, and social are resolved end-to-end with brand voice — WISMO, refunds, exchanges, escalations — and tagged for analytics on the way out.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Gorgias / Zendesk"
      },
      {
        "number": "System / 02",
        "title": "Refund Save & Sales Recovery",
        "description": "Refund requests get a multi-layer save sequence — exchanges, store credit, partial refund offers — recovering revenue that would otherwise just walk out the door.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Helpdesk"
      },
      {
        "number": "System / 03",
        "title": "Returns Reason-Loop",
        "description": "Return reasons get clustered by SKU, defect type, and cohort — the signal feeds back to merch and product so the next manufacturing run fixes the pattern.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Returns portal"
      },
      {
        "number": "System / 04",
        "title": "Post-Purchase Comms Engine",
        "description": "Pre-ship, in-transit, delay, and delivered messages run on real signal from the carrier — consistent voice, fewer WISMO tickets, calmer customers.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "3PL"
      },
      {
        "number": "System / 05",
        "title": "Signal-Driven Lifecycle",
        "description": "Lifecycle nudges fire on what the customer actually did — replenishment timing, browse signal, repeat-purchase cadence — instead of a static calendar.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Klaviyo"
      },
      {
        "number": "System / 06",
        "title": "Cross-System Operator Console",
        "description": "Ops, support leads, and founders ask questions of the whole stack — \"how many SKUs are short for this campaign?\" — and get cited answers across ERP, 3PL, and ESP.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "ERP"
      }
    ],
    "case": {
      "caseTitle": "In production.",
      "caseSub": "One example of what we've shipped in the e-commerce space.",
      "tag": "E-Commerce · Case study",
      "title": "A Custom AI Customer Support Agent — 40K+ Tickets, $200K/mo Recovered",
      "description": "How a multi-brand DTC operator deployed a custom AI customer support agent that handled 40,000+ monthly tickets, cut support costs by 87%, and turned refund requests into $200K/mo of recovered revenue through automated refund-save workflows.",
      "linkHref": "/case-studies/4am-media",
      "linkText": "Read the case study →",
      "stats": [
        {
          "value": "$200K/mo",
          "label": "Recovered revenue",
          "isEmber": true
        },
        {
          "value": "87%",
          "label": "Support cost reduction",
          "isEmber": false
        },
        {
          "value": "40K+",
          "label": "Tickets / month",
          "isEmber": false
        }
      ]
    },
    "infraTitle": "Fits into the stack you already run",
    "infraSub": "We do not ask brands to migrate. We build ecommerce automation on top of the stack you already run — AI for Shopify, Gorgias, Zendesk, Klaviyo, Postscript, Recharge, and your 3PL. Shopify stays the source of truth, your helpdesk stays the rail, and the AI lives in the seams between them.",
    "infra": [
      {
        "title": "Commerce & inventory",
        "items": [
          "Shopify",
          "BigCommerce",
          "Magento",
          "WooCommerce",
          "Cin7",
          "NetSuite"
        ]
      },
      {
        "title": "Support & comms",
        "items": [
          "Gorgias",
          "Zendesk",
          "Re:amaze",
          "Postscript",
          "Klaviyo",
          "Attentive"
        ]
      },
      {
        "title": "Logistics & 3PL",
        "items": [
          "ShipBob",
          "ShipStation",
          "EasyPost",
          "Flexport",
          "Carrier APIs",
          "Custom WMS"
        ]
      },
      {
        "title": "Workflow & data",
        "items": [
          "Stripe",
          "Recharge",
          "Loop Returns",
          "n8n",
          "Slack",
          "Vector DB"
        ]
      }
    ],
    "philosophyTitle": "How we think about AI inside a DTC brand",
    "philosophySub": "",
    "philosophy": [
      {
        "number": "01",
        "title": "AI is operational infrastructure.",
        "description": "Not a feature, not a chatbot, not a magic button on a marketing page. The work it does is the same work your CX team has always done — moved into a system where it runs reliably."
      },
      {
        "number": "02",
        "title": "Accuracy is the floor.",
        "description": "If a system is not measurably more accurate than your current process, we do not ship it. We measure CSAT, save rate, and resolution accuracy continuously."
      },
      {
        "number": "03",
        "title": "Operational fit beats novelty.",
        "description": "The best AI system is the one that disappears into the brand's actual workflow. If your team has to change how they work to use it, it is the wrong system."
      },
      {
        "number": "04",
        "title": "Humans stay in the loop on brand and exceptions.",
        "description": "Voice, positioning, escalations, large refunds, crisis comms — all go through a person. The AI resolves the routine, drafts the nuanced, surfaces the rest."
      }
    ],
    "faqs": [
      {
        "q": "How long does AI implementation take for a DTC brand?",
        "a": "A first system — typically the support agent or refund-save engine — is in production inside 4 to 8 weeks. We start with a workflow audit, ship a single high-leverage system end-to-end, and only then expand."
      },
      {
        "q": "What is involved in implementing ecommerce automation?",
        "a": "A weekly working session with the founder, head of CX, or COO, async access to a CX lead for tone calibration, and read-only credentials into the systems we are integrating with. No new platform to learn until the system is live."
      },
      {
        "q": "How is DTC customer data protected with AI?",
        "a": "Data stays inside your existing systems. We do not store brand data in our infrastructure. Models we use are configured to not retain prompts, access is scoped per role, and audit trails are written to your helpdesk and ERP."
      },
      {
        "q": "How accurate is an AI customer support agent?",
        "a": "Every system has a confidence threshold and a human checkpoint. Low-confidence replies go to your CX team. High-value refunds always go through a human. Errors are logged, reviewed weekly, and fed back into the system."
      },
      {
        "q": "Does AI replace Shopify, Gorgias, or Zendesk?",
        "a": "No. Shopify, Gorgias, Zendesk, your 3PL — all stay systems of record. We build on top of them. The operational layer is additive."
      },
      {
        "q": "How much does ecommerce automation cost?",
        "a": "Fixed-fee for the initial audit and the first system. Retainer for ongoing operations, optimization, and additional systems. We do not bill hourly for AI work — outcomes, not seat time."
      },
      {
        "q": "What is an AI customer support agent and how does it work?",
        "a": "An AI customer support agent resolves DTC support tickets end-to-end across email, chat, and social — WISMO, refunds, exchanges, order lookups, and escalations — using the same systems your CX team already uses (helpdesk, Shopify, 3PL, ESP). It reads the ticket, classifies intent, pulls the relevant order data, drafts a reply in your brand voice, and either auto-sends low-risk replies or routes higher-risk ones to a human. At scale, a well-built agent handles tens of thousands of tickets a month with measurable cost reduction and consistent brand voice."
      },
      {
        "q": "How does refund automation actually save revenue?",
        "a": "Refund automation does not just process refunds — it runs a save sequence first. A refund request is classified by reason, then a layered offer is generated: exchange for a similar SKU, store credit at a premium, partial refund with a future discount, or full refund if no offer fits. Each offer is on-brand and within the gross-margin rules the brand sets. At our scale benchmark, this recovers 20-30% of refund-bound revenue that would otherwise just walk out the door."
      },
      {
        "q": "Can AI integrate with Shopify, Gorgias, Klaviyo, and our 3PL?",
        "a": "Yes. We build AI for Shopify, Gorgias, Zendesk, Re:amaze, Klaviyo, Postscript, Attentive, Recharge, Loop Returns, ShipBob, ShipStation, and most modern DTC stacks — using API access where the system supports it and direct database integration where it does not. Custom or legacy systems — internal portals, in-house attribution, custom returns logic — we integrate where your work already lives. We do not replace your commerce, helpdesk, or 3PL. They stay systems of record."
      }
    ]
  },
  "real-estate": {
    "slug": "real-estate",
    "title": "AI for real estate automation — brokerages and property managers.",
    "subtitle": "Operational AI infrastructure for lead response, transaction coordination, tenant operations, market intelligence, and vendor management — built around how your business actually runs.",
    "bgImage": "/images/pages/industries/real-estate/hero-bg.svg",
    "realityTitle": "You are losing time and revenue in predictable places",
    "realitySub": "We have mapped operations at brokerages, property managers, and institutional investment firms. The specifics change. The friction points do not.",
    "realities": [
      {
        "number": "01",
        "title": "Lead response time is measured in days, not seconds",
        "description": "A buyer or renter submits a form at 9pm. The agent sees it at 10am the next morning. By the time they call back, the prospect has already toured two other properties — and the lead's probability of converting has dropped by an order of magnitude.",
        "meta": "Conversion drop · 8× from 5-minute to 1-hour reply"
      },
      {
        "number": "02",
        "title": "Transactions live across fifteen tools and zero systems",
        "description": "Listing in MLS, contract in DocuSign, escrow in a separate portal, lender email thread, inspection PDF on someone's desktop. The TC reconciles all of it by hand. Every missed cc costs a closing day.",
        "meta": "TC reconciliation · 4–8 hrs / file / week"
      },
      {
        "number": "03",
        "title": "Tenant communication is purely reactive",
        "description": "Tenants call about maintenance, leases, rent — the property manager scrambles to catch up. No record of what was said, no pattern across the portfolio, no leverage when the same issue recurs.",
        "meta": "Inbound tenant volume · 60–80% of PM workday"
      },
      {
        "number": "04",
        "title": "Showings, tours, and scheduling are a coordination tax",
        "description": "Three agents, two listing types, one calendar, four buyers — and the showing gets confirmed by phone, rescheduled by text, then forgotten on the day. Hours of agent time evaporate into logistics that have no value.",
        "meta": "Scheduling overhead · 15–25% of agent week"
      },
      {
        "number": "05",
        "title": "Market analysis lives in a stale spreadsheet",
        "description": "Comps, absorption, rent rolls, cap rates — pulled monthly, formatted manually, presented in PowerPoint. By the time the client sees the analysis, the market has already moved. The work that compounds is being done from a snapshot.",
        "meta": "Analysis cycle · weekly at best, often monthly"
      },
      {
        "number": "06",
        "title": "Vendor management is a Rolodex and a prayer",
        "description": "Maintenance, contractors, inspectors — coordinated over text, billed over email, paid over check. Performance, response time, cost variance — none of it tracked. The same slow vendor keeps getting the work.",
        "meta": "Vendor performance · untracked across the portfolio"
      }
    ],
    "lifecycleTitle": "The operational lifecycle of a real estate firm",
    "lifecycleSub": "Before we talk about AI, we map the machine. Every firm we work with starts here — the four operational surfaces every lead, transaction, and property touches, and the work that happens on each.",
    "lifecycleStages": [
      {
        "number": "01",
        "title": "Lead & qualification",
        "description": "From inquiry to tour confirmed. The fastest place to win — or lose — the deal.",
        "ops": [
          "Lead capture. Website, portals, signs, referrals",
          "Instant qualification. Budget, timeline, location, financing",
          "Tour scheduling. Agent calendars, property availability"
        ]
      },
      {
        "number": "02",
        "title": "Transaction coordination",
        "description": "From offer accepted to closing. The longest, most error-prone stretch — where the TC carries the firm.",
        "ops": [
          "Contract management. Versions, signatures, contingencies",
          "Document collection. Disclosures, loan docs, inspections",
          "Deadline tracking. Inspection, financing, appraisal, close"
        ]
      },
      {
        "number": "03",
        "title": "Property & tenant ops",
        "description": "The ongoing work of running properties at scale — leasing, maintenance, communication, retention.",
        "ops": [
          "Leasing intake. Application, screening, signing",
          "Maintenance requests. Triage, dispatch, follow-up",
          "Tenant communication. Rent, notices, renewals, service"
        ]
      },
      {
        "number": "04",
        "title": "Market & portfolio intel",
        "description": "Everything that turns activity into insight — and lets the firm bid, list, and invest with current data.",
        "ops": [
          "Comparables. Live MLS + off-market intelligence",
          "Absorption & inventory. Movement by submarket, type",
          "Rent rolls & cap rates. Portfolio-wide performance"
        ]
      }
    ],
    "fitTitle": "AI is infrastructure, not a replacement for your agents and PMs",
    "fitSub": "We do not believe in an \"AI agent\" that does the showing. We believe in an AI operations layer that takes the predictable, repetitive, system-to-system work off your team so your people can spend their time on showings, negotiations, and relationships.",
    "aiHandles": [
      "Instant lead response. Qualify, schedule, confirm in seconds, 24/7",
      "Tour scheduling. Cross-calendar match, drive-time aware",
      "Transaction coordination. Deadlines, doc gaps, stakeholder chase",
      "Tenant request triage. Maintenance, lease, rent — routed and tracked",
      "Document handling. Contracts, disclosures, inspections, statements",
      "Market & comp retrieval. Live data, cited sources, current cycle",
      "Vendor performance tracking. Across cost, speed, repeat-fix rate"
    ],
    "teamHandles": [
      "Showings & touring. The agent in the room, the conversation in the car",
      "Negotiation. Offers, counters, repair credits, terms",
      "Investment decisions. Acquisition, disposition, hold-vs-sell",
      "Tenant relationship calls. Hardship, eviction conversations, lifecycle",
      "Legal & contract approval. Broker / attorney review of substantive terms",
      "Client trust. The judgment clients hire the firm for",
      "Anything irreversible. Signed contracts, sent wires, executed leases"
    ],
    "fitPrinciple": {
      "title": "Anything contractual or relational passes through a human.",
      "description": "Signed offers, executed leases, eviction conversations, investment commitments. The AI handles the routing, the chasing, and the reminders — your agents and PMs decide and sign."
    },
    "systemsTitle": "What we actually build",
    "systemsSub": "Six systems that map to the operational realities of running a real estate business. None of them are chatbots in the marketing sense. All of them are operational infrastructure.",
    "systems": [
      {
        "number": "System / 01",
        "title": "Instant Lead Response Engine",
        "description": "Web, portal, and sign-call leads are qualified, matched to inventory, and scheduled — in seconds, around the clock. The agent gets a confirmed tour, not another voicemail.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "MLS"
      },
      {
        "number": "System / 02",
        "title": "Transaction Coordinator Engine",
        "description": "Contracts, contingencies, and deadlines are tracked from offer to close — doc gaps surfaced before they delay the closing, stakeholder chase automated.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "DocuSign / Dotloop"
      },
      {
        "number": "System / 03",
        "title": "Maintenance Request Triage",
        "description": "Tenant requests get classified by urgency, matched to the right vendor, dispatched, and followed up — with cost and performance tracked across the portfolio.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "AppFolio / Buildium"
      },
      {
        "number": "System / 04",
        "title": "Tenant Communication Engine",
        "description": "Rent reminders, lease renewals, notices, and service updates run as orchestrated workflows — consistent voice, multi-channel, every action logged to the tenant file.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "AppFolio / Buildium"
      },
      {
        "number": "System / 05",
        "title": "Live Market Comps & Analytics",
        "description": "Comparables, absorption, rent rolls, and cap-rate analytics pull from live data — no more stale spreadsheets, no more weekly snapshots.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "MLS"
      },
      {
        "number": "System / 06",
        "title": "Vendor Performance Scorecard",
        "description": "Cost, response time, repeat-fix rate, and tenant satisfaction tracked per vendor across the portfolio — bad performers stop getting the work.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "PM system"
      }
    ],
    "case": {
      "caseTitle": "In production.",
      "caseSub": "One example of what we've shipped in the real estate & intake space.",
      "tag": "Real Estate & Intake · Case study",
      "title": "A Conversational AI Intake Agent That Qualifies and Routes Leads in Minutes",
      "description": "How a conversational AI intake agent qualifies inbound leads, assigns the right rep, and fires CRM intro emails before the prospect closes the chat window — the operational pattern brokerages and PM firms use for instant lead response.",
      "linkHref": "/case-studies/wildpack-beverage",
      "linkText": "Read the case study →",
      "stats": [
        {
          "value": "Minutes",
          "label": "Lead to rep routing",
          "isEmber": true
        },
        {
          "value": "24/7",
          "label": "Intake coverage",
          "isEmber": false
        },
        {
          "value": "CRM",
          "label": "Direct sync",
          "isEmber": false
        }
      ]
    },
    "infraTitle": "Fits into the stack you already run",
    "infraSub": "We do not ask firms to migrate. We build the operational layer on top of the systems you have already invested in — your MLS feed stays the listing source, your PM system stays the property system, and the AI lives in the seams between them.",
    "infra": [
      {
        "title": "MLS & listings",
        "items": [
          "MLS Grid",
          "Zillow",
          "Realtor.com",
          "Apartments.com",
          "Trulia",
          "Custom feed"
        ]
      },
      {
        "title": "Property mgmt",
        "items": [
          "AppFolio",
          "Buildium",
          "Yardi",
          "RentVine",
          "Propertyware",
          "Custom PM"
        ]
      },
      {
        "title": "Transaction & docs",
        "items": [
          "DocuSign",
          "Dotloop",
          "SkySlope",
          "ZipForm",
          "Brokermint",
          "Drive"
        ]
      },
      {
        "title": "Workflow & data",
        "items": [
          "Salesforce / Follow Up Boss",
          "Twilio",
          "n8n",
          "Slack",
          "Calendly",
          "Vector DB"
        ]
      }
    ],
    "philosophyTitle": "How we think about AI inside a real estate firm",
    "philosophySub": "",
    "philosophy": [
      {
        "number": "01",
        "title": "AI is operational infrastructure.",
        "description": "Not a feature, not a chatbot, not a magic button on a marketing page. The work it does is the same work your team has always done — moved into a system where it runs reliably."
      },
      {
        "number": "02",
        "title": "Accuracy is the floor.",
        "description": "If a system is not measurably more accurate than your current process, we do not ship it. We measure response time, deadline adherence, and tenant satisfaction continuously."
      },
      {
        "number": "03",
        "title": "Operational fit beats novelty.",
        "description": "The best AI system is the one that disappears into the firm's actual workflow. If your team has to change how they work to use it, it is the wrong system."
      },
      {
        "number": "04",
        "title": "Humans stay in the loop on relationships.",
        "description": "Showings, negotiations, hardship conversations, investment decisions, contract approvals — all go through a person. The AI handles the routing, the chasing, and the reminders."
      }
    ],
    "faqs": [
      {
        "q": "How long does an engagement actually take?",
        "a": "A first system — typically the lead-response engine or transaction coordinator — is in production inside 4 to 8 weeks. We start with a workflow audit, ship a single high-leverage system end-to-end, and only then expand."
      },
      {
        "q": "What does this look like for the firm during build?",
        "a": "A weekly working session with the broker, principal, or COO, async access to an agent or TC for workflow questions, and read-only credentials into the systems we are integrating with. No new platform to learn until the system is live."
      },
      {
        "q": "How is client and tenant data protected?",
        "a": "Data stays inside your existing systems. We do not store firm data in our infrastructure. Models we use are configured to not retain prompts, access is scoped per role and per property, and audit trails are written to your CRM and PM system."
      },
      {
        "q": "What happens when the AI is wrong?",
        "a": "Every system has a human checkpoint at the regulated or relational step — signing a contract, sending a notice, dispatching emergency maintenance. The AI prepares and drafts; an agent, TC, or PM accepts."
      },
      {
        "q": "Do we need to switch off our current CRM or PM system?",
        "a": "No. Your CRM, MLS access, PM system — all stay systems of record. We build on top of them. The operational layer is additive."
      },
      {
        "q": "How is this priced?",
        "a": "Fixed-fee for the initial audit and the first system. Retainer for ongoing operations, optimization, and additional systems. We do not bill hourly for AI work — outcomes, not seat time."
      }
    ]
  },
  "professional-services": {
    "slug": "professional-services",
    "title": "AI systems for modern professional services firms.",
    "subtitle": "Operational AI infrastructure for proposals, client intake, engagement operations, knowledge retrieval, and time-to-bill — built around how your firm actually delivers.",
    "bgImage": "/images/pages/industries/professional-services/hero-bg.svg",
    "realityTitle": "You are losing time and revenue in predictable places",
    "realitySub": "We have mapped operations at boutique advisories, mid-market consultancies, and global services firms. The specifics change. The friction points do not.",
    "realities": [
      {
        "number": "01",
        "title": "Proposals start from scratch every time",
        "description": "A new RFP arrives, a senior partner opens a blank Google Doc, and starts pulling from three old proposals they remember liking. By the time the draft is ready, two associates have lost half a week and the proposal still doesn't reflect the firm's best thinking.",
        "meta": "Proposal cycle · 20–60 hrs / engagement"
      },
      {
        "number": "02",
        "title": "Client intake takes a partner's week",
        "description": "Scoping calls, requirements gathering, conflict checks, engagement letters, KYC — every new client passes through ten manual steps before work can start. Partners spend their first month on every account doing logistics, not delivery.",
        "meta": "Pre-engagement admin · 1–2 partner weeks"
      },
      {
        "number": "03",
        "title": "Institutional knowledge lives in people, not systems",
        "description": "The associate who knew the right framework, the right comparables, the right phrasing for that one regulator — left for in-house. Their work product is somewhere on a shared drive but nobody knows the folder structure. The firm rebuilds the same playbook every two years.",
        "meta": "Attrition cost · partner-equivalent hours lost"
      },
      {
        "number": "04",
        "title": "Project management is a daily Slack reconstruction",
        "description": "Status across active engagements lives in heads, in threads, in handwritten notes. The Monday update is a partner pulling together a story from whatever they can find. Client questions get \"I'll get back to you\" — and they remember.",
        "meta": "Engagement status visibility · partner-dependent"
      },
      {
        "number": "05",
        "title": "Billing eats the team's last working day",
        "description": "Time entries get corralled at end-of-month, narratives get re-written, write-downs get debated. The bill is sent ten days after work happened, the client doesn't recognize half of it, and DSO climbs another two days.",
        "meta": "Realization slip · 5–15% on poorly-narrated time"
      },
      {
        "number": "06",
        "title": "Cross-engagement insight is impossible",
        "description": "The firm has done eighty engagements like this one — but nobody can search across them, surface the patterns, or reuse the artifacts. Every client benefits from one team's experience, never from the firm's.",
        "meta": "Cross-matter retrieval · partner memory only"
      }
    ],
    "lifecycleTitle": "The operational lifecycle of a professional services firm",
    "lifecycleSub": "Before we talk about AI, we map the machine. Every firm we work with starts here — the four operational surfaces every engagement touches, and the work that happens on each.",
    "lifecycleStages": [
      {
        "number": "01",
        "title": "Sales & intake",
        "description": "From RFP to engagement letter. Where the firm wins — or where its best people lose their billable week.",
        "ops": [
          "Inbound qualification. Web, referral, RFP, networking",
          "Proposal drafting. Scope, approach, fees, references",
          "Conflict checks. Across active and prior engagements"
        ]
      },
      {
        "number": "02",
        "title": "Engagement operations",
        "description": "The middle of the funnel — where engagements get delivered, slowly, mostly by reinvention.",
        "ops": [
          "Workplan & RACI. Tasks, owners, dates, dependencies",
          "Status reporting. Internal + client cadence",
          "Document production. Memos, decks, models, reports"
        ]
      },
      {
        "number": "03",
        "title": "Billing & realization",
        "description": "Where the work the firm has already done becomes the revenue the firm actually books.",
        "ops": [
          "Time capture. Real-time vs. end-of-week reconstruction",
          "Narrative quality. Client-readable, accurate, defensible",
          "Write-downs. Threshold rules, partner approvals"
        ]
      },
      {
        "number": "04",
        "title": "Knowledge & client lifecycle",
        "description": "Everything that turns one engagement into ten — and lets the firm build on prior work.",
        "ops": [
          "Internal knowledge base. Templates, models, comparables",
          "Cross-engagement retrieval. Search prior matter, output, outcome",
          "Client communication. Updates, deliverables, lifecycle"
        ]
      }
    ],
    "fitTitle": "AI is infrastructure, not a replacement for your associates and partners",
    "fitSub": "We do not believe in an \"AI consultant.\" We believe in an AI operations layer that takes the predictable, repetitive, system-to-system work off your team so your associates and partners can spend their time on advice and relationships.",
    "aiHandles": [
      "Proposal drafting. Pull from prior engagements, scope, references, fees",
      "Conflict & intake checks. Across active matters, prior clients, KYC",
      "Engagement workplan generation. RACI, dates, dependencies from proposal",
      "Document drafting. Memos, decks, models — first draft from prior work",
      "Time narrative drafting. Client-readable narrative from calendars + notes",
      "Cross-engagement retrieval. Search prior matter for patterns, comps, outputs",
      "Client communications. Status, deliverables, scheduled updates"
    ],
    "teamHandles": [
      "Client strategy. Theory of the engagement, recommendation",
      "Judgment calls. What advice to give, what to push back on",
      "Partner review & sign-off. Substantive review of every output",
      "Client relationships. Hard conversations, lifecycle, expansion",
      "Sensitive engagements. Litigation-adjacent, regulator-facing, M&A",
      "People management. Reviews, staffing, growth, culture",
      "Anything irreversible. Sent advice, filed reports, signed engagement letters"
    ],
    "fitPrinciple": {
      "title": "Anything substantive passes through a human.",
      "description": "Sent advice, partner-signed deliverables, executed engagement letters, issued invoices. The AI drafts, retrieves, and surfaces — your partners and billers decide and sign."
    },
    "systemsTitle": "What we actually build",
    "systemsSub": "Six systems we have deployed in production at services firms. None of them are chatbots in the marketing sense. All of them are operational infrastructure that connects the tools you already use.",
    "systems": [
      {
        "number": "System / 01",
        "title": "Proposal Drafting Engine",
        "description": "RFP comes in, the engine pulls from prior engagements, scopes the approach, drafts fees, surfaces relevant references — partners review a draft instead of starting from blank.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Drive"
      },
      {
        "number": "System / 02",
        "title": "Client Onboarding Engine",
        "description": "Conflict checks, KYC, engagement letter, kickoff packet — orchestrated as a workflow. Partners start delivering work in week one, not week three.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "CRM"
      },
      {
        "number": "System / 03",
        "title": "Workplan & Status Engine",
        "description": "Engagement plan from proposal, status from team activity, client-ready updates produced on a cadence — partners review and send.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "PM tool"
      },
      {
        "number": "System / 04",
        "title": "Firm Knowledge Assistant",
        "description": "Partners and associates retrieve frameworks, templates, prior outputs, and comparables in seconds — across the firm's full engagement history.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "DMS"
      },
      {
        "number": "System / 05",
        "title": "Time Narrative Engine",
        "description": "Time captured from calendars, docs, and messages — drafted into client-readable narratives. Billers and partners review, not reconstruct.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Time system"
      },
      {
        "number": "System / 06",
        "title": "Cross-Engagement Intelligence",
        "description": "Patterns across engagements — what worked, what didn't, where the firm is strongest, where there's repeat demand — surfaced to leadership, not buried in archives.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Engagement archive"
      }
    ],
    "case": {
      "caseTitle": "In production.",
      "caseSub": "One example of what we've shipped in the professional services space.",
      "tag": "Professional Services · Case study",
      "title": "Agentic Legal Ops That Scale Caseload Not Headcount",
      "description": "How a Florida personal injury defense firm running litigation across six disconnected systems transformed its case lifecycle from six legal assistants juggling manual work into a single agentic system recovering $330K/yr. The operational pattern other professional services firms use to compound leverage.",
      "linkHref": "/case-studies/gobel-flakes",
      "linkText": "Read the case study →",
      "stats": [
        {
          "value": "$330K/yr",
          "label": "Annual savings",
          "isEmber": true
        },
        {
          "value": "6 → 1",
          "label": "Support staff",
          "isEmber": false
        },
        {
          "value": "95%+",
          "label": "Deadline compliance",
          "isEmber": false
        }
      ]
    },
    "infraTitle": "Fits into the stack you already run",
    "infraSub": "We do not ask firms to migrate. We build the operational layer on top of the systems you have already invested in — your DMS stays the document of record, your CRM stays the relationship system, and the AI lives in the seams between them.",
    "infra": [
      {
        "title": "DMS & docs",
        "items": [
          "iManage",
          "NetDocuments",
          "SharePoint",
          "Drive",
          "OneDrive",
          "Box"
        ]
      },
      {
        "title": "CRM & sales",
        "items": [
          "Salesforce",
          "HubSpot",
          "Affinity",
          "InterAction",
          "Copper",
          "Custom CRM"
        ]
      },
      {
        "title": "Project & billing",
        "items": [
          "Kantata",
          "Mavenlink",
          "Productive",
          "BigTime",
          "Tempo",
          "Custom PM"
        ]
      },
      {
        "title": "Workflow & data",
        "items": [
          "Slack / Teams",
          "Email",
          "Outlook / Gmail",
          "n8n",
          "Notion",
          "Vector DB"
        ]
      }
    ],
    "philosophyTitle": "How we think about AI inside a services firm",
    "philosophySub": "",
    "philosophy": [
      {
        "number": "01",
        "title": "AI is operational infrastructure.",
        "description": "Not a feature, not a chatbot, not a magic button on a marketing page. The work it does is the same work your associates have always done — moved into a system where it runs reliably."
      },
      {
        "number": "02",
        "title": "Accuracy is the floor.",
        "description": "If a system is not measurably more accurate than your current process, we do not ship it. We measure realization, cycle time, and retrieval precision continuously."
      },
      {
        "number": "03",
        "title": "Operational fit beats novelty.",
        "description": "The best AI system is the one that disappears into the firm's actual workflow. If your team has to change how they work to use it, it is the wrong system."
      },
      {
        "number": "04",
        "title": "Humans stay in the loop on advice.",
        "description": "Recommendations, partner reviews, client decisions, fee calls — all go through a person. The AI drafts, retrieves, and surfaces — partners decide and sign."
      }
    ],
    "faqs": [
      {
        "q": "How long does an engagement actually take?",
        "a": "A first system — typically proposal drafting or the firm knowledge assistant — is in production inside 4 to 8 weeks. We start with a workflow audit, ship a single high-leverage system end-to-end, and only then expand."
      },
      {
        "q": "What does this look like for the firm during build?",
        "a": "A weekly working session with a partner or COO, async access to an associate or biller for workflow questions, and read-only credentials into the systems we are integrating with. No new platform to learn until the system is live."
      },
      {
        "q": "How is client and engagement data protected?",
        "a": "Data stays inside your existing systems. We do not store firm data in our infrastructure. Models we use are configured to not retain prompts, access is scoped per role and per engagement, and audit trails are written to your DMS and CRM."
      },
      {
        "q": "What happens when the AI is wrong?",
        "a": "Every system has a human checkpoint at the substantive step — sending a proposal, delivering a memo, issuing a bill. The AI drafts and retrieves; a partner or biller accepts. Errors are logged, reviewed, and fed back into the system."
      },
      {
        "q": "Do we need to switch off our current DMS or PM tool?",
        "a": "No. Your DMS, CRM, PM tool, billing system — all stay systems of record. We build on top of them. The operational layer is additive."
      },
      {
        "q": "How is this priced?",
        "a": "Fixed-fee for the initial audit and the first system. Retainer for ongoing operations, optimization, and additional systems. We do not bill hourly for AI work — outcomes, not seat time."
      }
    ]
  },
  "manufacturing": {
    "slug": "manufacturing",
    "title": "AI systems for modern industrial manufacturers.",
    "subtitle": "Operational AI infrastructure for quoting, supplier operations, market intelligence, field service, and engineering knowledge — built around how your business actually runs.",
    "bgImage": "/images/pages/industries/manufacturing/hero-bg.svg",
    "realityTitle": "You are losing time and revenue in predictable places",
    "realitySub": "We have mapped operations at industrial OEMs, contract manufacturers, and global suppliers. The specifics change. The friction points do not.",
    "realities": [
      {
        "number": "01",
        "title": "Sales intake is a five-day game of phone tag",
        "description": "A buyer requests a quote at 9pm. The CSR calls at 11am, leaves a voicemail, emails the rep, who emails the engineer, who emails the buyer back two days later asking for specs. The deal cools while the chain finishes its loop.",
        "meta": "Quote turnaround · 3–7 days, intake to first response"
      },
      {
        "number": "02",
        "title": "RFQ specs arrive in fifty different shapes",
        "description": "PDFs, spreadsheets, drawings, hand-marked photos, customer-portal exports — every customer has a different format and every internal team re-keys the same dimensions into ERP, MES, and the quote tool.",
        "meta": "RFQ re-keying · 1–3 hrs per inquiry"
      },
      {
        "number": "03",
        "title": "Market intelligence is a quarterly PowerPoint",
        "description": "Competitor moves, trade journals, regulatory shifts, supplier news — the manager assembles a slide deck once a quarter from whatever Google Alerts coughed up. By the time leadership reads it, the move has already happened.",
        "meta": "Market signal lag · weeks to months behind"
      },
      {
        "number": "04",
        "title": "Supplier ops live in three inboxes and a spreadsheet",
        "description": "Lead times, quality issues, OTD, claims — tracked in email threads with whoever responds first. Performance reviews happen annually. The chronically late supplier keeps getting purchase orders.",
        "meta": "Supplier performance · annual at best, anecdotal"
      },
      {
        "number": "05",
        "title": "Service technicians spend half the day on paper",
        "description": "Field reports, parts pulls, customer signatures, completion notes — captured on a clipboard, transcribed at the truck, lost between truck and office. Warranty claims and parts forecasting get the leftovers.",
        "meta": "Tech admin time · 30–45% of field shift"
      },
      {
        "number": "06",
        "title": "Parts catalogs and tribal knowledge walk out the door",
        "description": "The senior engineer who knew which valve fits which line, which alternate part the customer accepts, which assembly drawing is current — retires. Nothing is written down in a system the next hire can search.",
        "meta": "Institutional knowledge · concentrated, undocumented"
      }
    ],
    "lifecycleTitle": "The operational lifecycle of a manufacturer",
    "lifecycleSub": "Before we talk about AI, we map the machine. Every manufacturer we work with starts here — the four operational surfaces every order, unit, and customer touches, and the work that happens on each.",
    "lifecycleStages": [
      {
        "number": "01",
        "title": "Demand & quoting",
        "description": "From inquiry to bound quote. Where lead time wins business — or kills it.",
        "ops": [
          "Inquiry intake. Web, phone, distributor, portal",
          "Spec interpretation. PDF, drawing, photo, spreadsheet",
          "Configure & price. Catalog match, options, pricing rules"
        ]
      },
      {
        "number": "02",
        "title": "Supply & production",
        "description": "Where promises become parts. The supplier and production layer that defines OTD and margin.",
        "ops": [
          "Supplier sourcing. RFQ to vendors, compare, select",
          "PO + ASN tracking. Lead time, arrival, exception",
          "Quality & NCRs. Inbound inspection, root cause"
        ]
      },
      {
        "number": "03",
        "title": "Service & after-sales",
        "description": "What happens after the unit ships — and decides whether the customer is a one-time buyer or a fleet account.",
        "ops": [
          "Service intake. Customer, dispatch, technician match",
          "Field service ops. Job docs, parts, signatures, completion",
          "Warranty claims. Eligibility, parts, supplier recovery"
        ]
      },
      {
        "number": "04",
        "title": "Market & knowledge",
        "description": "Everything that turns activity into insight — competitors, regulations, customer trends, internal expertise.",
        "ops": [
          "Competitive intelligence. Sites, journals, filings, releases",
          "Regulatory tracking. Standards, codes, certifications",
          "Customer voice. Service, sales, distributor signals"
        ]
      }
    ],
    "fitTitle": "AI is infrastructure, not a replacement for your engineers and operators",
    "fitSub": "We do not believe in an \"AI engineer.\" We believe in an AI operations layer that takes the predictable, repetitive, system-to-system work off your team so your engineers and operators can spend their time on design, quality, and customer relationships.",
    "aiHandles": [
      "Inquiry intake & qualification. Conversational capture across channels, 24/7",
      "RFQ spec interpretation. Parse PDFs, drawings, spreadsheets into structured data",
      "Quote drafting. Configure, price, format, send — partner reviews",
      "Supplier performance tracking. OTD, quality, claims, by vendor, by category",
      "Market & competitive scouting. Monitor sources, summarize, deliver on a cadence",
      "Field documentation. Voice + photo capture, structured report drafting",
      "Parts & knowledge retrieval. Drawings, BOMs, SOPs, prior projects — cited"
    ],
    "teamHandles": [
      "Engineering judgment. Design decisions, tolerances, materials",
      "Pricing strategy. Margin calls, deal-specific terms",
      "Supplier selection. Strategic vendor relationships, contracts",
      "Quality decisions. Reject, accept, NCR disposition",
      "Customer relationships. Strategic accounts, escalations, contracts",
      "Compliance sign-off. Certifications, standards, audits",
      "Anything irreversible. Sent quotes, issued POs, accepted warranty claims"
    ],
    "fitPrinciple": {
      "title": "Anything substantive passes through a human.",
      "description": "Sent quotes, issued POs, accepted warranty claims, signed certifications. The AI parses, configures, retrieves, and surfaces — your engineers, buyers, and quality leads decide and sign."
    },
    "systemsTitle": "What we actually build",
    "systemsSub": "Six systems we have deployed in production at manufacturers. None of them are chatbots in the marketing sense. All of them are operational infrastructure that connects the tools you already use.",
    "systems": [
      {
        "number": "System / 01",
        "title": "Inquiry & Quote Engine",
        "description": "Inbound inquiries are qualified, specs are parsed from any format, and a draft quote is on the partner's desk within the hour — not the week.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Web"
      },
      {
        "number": "System / 02",
        "title": "Supplier Performance Scorecard",
        "description": "OTD, quality, NCR, and claim performance tracked per supplier across the portfolio — bad performers get the call, good ones get more business.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "ERP"
      },
      {
        "number": "System / 03",
        "title": "Market Scouting Agent",
        "description": "Trade journals, competitor sites, regulatory feeds, and community discussions monitored continuously — delivered as a newsletter, an intranet chatbot, or both.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Web"
      },
      {
        "number": "System / 04",
        "title": "Field Service Documentation",
        "description": "Voice + photo capture from the technician on the truck becomes a structured job report — warranty claims, parts pulls, and customer signatures all linked to the unit.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "Mobile app"
      },
      {
        "number": "System / 05",
        "title": "Parts & Engineering Knowledge Assistant",
        "description": "Sales reps, technicians, and customers retrieve the right part, the right drawing, the right alternate — in seconds, with citations to the source drawing.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "PLM"
      },
      {
        "number": "System / 06",
        "title": "Voice-of-Customer Aggregator",
        "description": "Signals from service, sales, distributors, and complaints get clustered into product and operational insights — feeding engineering, marketing, and ops, not just a quarterly slide.",
        "outcomeLabel": "Outcome",
        "outcomeValue": "CRM"
      }
    ],
    "case": {
      "caseTitle": "In production.",
      "caseSub": "One example of what we've shipped in the industrial manufacturing space.",
      "tag": "Industrial Manufacturing · Case study",
      "title": "Agentic Competitive Intelligence at Industrial Scale",
      "description": "How a publicly-traded global equipment manufacturer transformed competitor intelligence from a 100-hour-per-month manual research process tracking 50–100 rivals into an agentic system monitoring 200 competitors across 10,000+ sources per cycle.",
      "linkHref": "/case-studies/palfinger",
      "linkText": "Read the case study →",
      "stats": [
        {
          "value": "100 hrs/mo",
          "label": "Recovered",
          "isEmber": true
        },
        {
          "value": "200",
          "label": "Competitors monitored",
          "isEmber": false
        },
        {
          "value": "10K+",
          "label": "Sources/cycle",
          "isEmber": false
        }
      ]
    },
    "infraTitle": "Fits into the stack you already run",
    "infraSub": "We do not ask manufacturers to migrate. We build the operational layer on top of the systems you have already invested in — your ERP stays the system of record, your PLM stays the engineering source of truth, and the AI lives in the seams between them.",
    "infra": [
      {
        "title": "ERP & MRP",
        "items": [
          "SAP",
          "Oracle",
          "NetSuite",
          "Microsoft Dynamics",
          "Infor",
          "Epicor"
        ]
      },
      {
        "title": "PLM & engineering",
        "items": [
          "Siemens Teamcenter",
          "PTC Windchill",
          "Aras",
          "Autodesk Vault",
          "SolidWorks PDM",
          "Custom PLM"
        ]
      },
      {
        "title": "Service & field",
        "items": [
          "ServiceMax",
          "Salesforce Field Service",
          "IFS",
          "Microsoft FSM",
          "MaintainX",
          "Custom mobile"
        ]
      },
      {
        "title": "Workflow & data",
        "items": [
          "EDI",
          "Distributor portals",
          "Email",
          "n8n",
          "Slack / Teams",
          "Vector DB"
        ]
      }
    ],
    "philosophyTitle": "How we think about AI inside a manufacturer",
    "philosophySub": "",
    "philosophy": [
      {
        "number": "01",
        "title": "AI is operational infrastructure.",
        "description": "Not a feature, not a chatbot, not a magic button on a marketing page. The work it does is the same work your team has always done — moved into a system where it runs reliably."
      },
      {
        "number": "02",
        "title": "Accuracy is the floor.",
        "description": "Manufacturing is a quality business. If a system is not measurably more accurate than your current process, we do not ship it. We measure tolerance fit, OTD, and quote accuracy continuously."
      },
      {
        "number": "03",
        "title": "Operational fit beats novelty.",
        "description": "The best AI system is the one that disappears into the plant's actual workflow. If your team has to change how they work to use it, it is the wrong system."
      },
      {
        "number": "04",
        "title": "Humans stay in the loop on engineering and supply.",
        "description": "Design decisions, tolerance disposition, supplier selection, customer escalations — all go through a person. The AI parses, configures, retrieves, and surfaces."
      }
    ],
    "faqs": [
      {
        "q": "How long does an engagement actually take?",
        "a": "A first system — typically the quoting engine or market scouting agent — is in production inside 4 to 8 weeks. We start with a workflow audit, ship a single high-leverage system end-to-end, and only then expand."
      },
      {
        "q": "What does this look like for the manufacturer during build?",
        "a": "A weekly working session with operations or engineering leadership, async access to a CSR, technician, or buyer for workflow questions, and read-only credentials into the systems we are integrating with. No new platform to learn until the system is live."
      },
      {
        "q": "How is engineering and customer data protected?",
        "a": "Data stays inside your existing systems. We do not store manufacturer data in our infrastructure. Models we use are configured to not retain prompts, access is scoped per role and per region, and audit trails are written to your ERP and PLM."
      },
      {
        "q": "What happens when the AI is wrong?",
        "a": "Every system has a human checkpoint at the substantive step — sending a quote, releasing a PO, signing off on a service report, accepting a warranty claim. The AI prepares and drafts; an engineer, buyer, or service lead accepts."
      },
      {
        "q": "Do we need to switch off our current ERP or PLM?",
        "a": "No. Your ERP, PLM, service system, and quoting tools — all stay systems of record. We build on top of them. The operational layer is additive."
      },
      {
        "q": "How is this priced?",
        "a": "Fixed-fee for the initial audit and the first system. Retainer for ongoing operations, optimization, and additional systems. We do not bill hourly for AI work — outcomes, not seat time."
      }
    ]
  }
};

const otherIndustriesList = [
  { slug: 'legal', name: 'Legal & Law Firms', description: 'Custom AI for intake, case management, and document automation — built alongside attorneys, for attorneys.' },
  { slug: 'healthcare', name: 'Healthcare', description: 'AI for clinical documentation, claims processing, and patient operations — without disrupting the care team.' },
  { slug: 'insurance', name: 'Insurance', description: 'AI for claims, policy servicing, and document intelligence — reads what humans read, faster.' },
  { slug: 'financial-services', name: 'Financial Services', description: 'AI for compliance, KYC, fund administration, and advisory operations — designed for audit-grade environments.' },
  { slug: 'ecommerce-d2c', name: 'E-Commerce', description: 'AI for support, retention, and revenue recovery — turning ticket volume into a revenue engine.' },
  { slug: 'real-estate', name: 'Real Estate', description: 'AI for transaction operations, lead qualification, and property management workflows — built for scaled teams.' },
  { slug: 'professional-services', name: 'Professional Services', description: 'AI for client delivery, intake, and back-office operations — packaging firm expertise into systems that scale.' },
  { slug: 'manufacturing', name: 'Manufacturing', description: 'AI for market intelligence, supplier ops, and document-heavy workflows — built for industrial OEMs.' },
];

const heroFootLabels: Record<string, string> = {
  'legal': 'Legal Operations for the AI Era',
  'healthcare': 'Healthcare Operations for the AI Era',
  'insurance': 'Insurance Operations for the AI Era',
  'financial-services': 'Financial Services Operations for the AI Era',
  'ecommerce-d2c': 'E-commerce Operations for the AI Era',
  'real-estate': 'Real Estate Operations for the AI Era',
  'professional-services': 'Professional Services Operations for the AI Era',
  'manufacturing': 'Manufacturing Operations for the AI Era',
};

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = industriesData[slug]
  if (!data) return {}

  const titleName = data.slug.charAt(0).toUpperCase() + data.slug.slice(1).replace('-', ' ')

  return {
    title: `AI for ${titleName} | Peys`,
    description: data.subtitle,
    openGraph: {
      title: `AI for ${titleName} | Peys`,
      description: data.subtitle,
    }
  }
}

export async function generateStaticParams() {
  return [
    { slug: 'legal' },
    { slug: 'healthcare' },
    { slug: 'insurance' },
    { slug: 'financial-services' },
    { slug: 'ecommerce-d2c' },
    { slug: 'real-estate' },
    { slug: 'professional-services' },
    { slug: 'manufacturing' }
  ]
}

export default async function IndustryPillarPage({ params }: Props) {
  const { slug } = await params
  const data = industriesData[slug]

  if (!data) {
    notFound()
  }

  const currentIndex = otherIndustriesList.findIndex(item => item.slug === slug)
  const otherIndustries = [
    otherIndustriesList[(currentIndex + 1) % 8],
    otherIndustriesList[(currentIndex + 2) % 8],
    otherIndustriesList[(currentIndex + 3) % 8],
  ]

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      {/* ── 1. Hero ── */}
      <section className="ind-hero">
        <div className="ind-hero-bg" style={{ backgroundImage: `url("${data.bgImage}")` }} aria-hidden="true"></div>
        <div className="ind-hero-overlay" aria-hidden="true"></div>
        <div className="ind-hero-grid-bg" aria-hidden="true"></div>
        <div className="wide ind-hero-content">
          <h1 className="ind-hero-title">{data.title}</h1>
          <div className="ind-hero-bottom">
            <p className="ind-hero-sub">{data.subtitle}</p>
            <div className="ind-hero-actions">
              <Link className="btn btn-on-dark btn-lg" href="/contact">
                Map your AI opportunity
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </Link>
              <a className="btn btn-secondary-on-dark btn-lg" href="#lifecycle">See where AI fits</a>
            </div>
          </div>
        </div>
        <div className="wide ind-hero-foot">
          <span>{heroFootLabels[data.slug]}</span>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* ── 2. Reality ── */}
      <section className="ind-reality">
        <div className="wide">
          <div className="ind-head">
            <h2>{data.realityTitle}</h2>
            <p>{data.realitySub}</p>
          </div>
          <div className="ind-reality-grid">
            {data.realities.map((item, idx) => (
              <article key={idx} className="ind-reality-card">
                <div className="ind-reality-top">
                  <h3>{item.title}</h3>
                  <span>{item.number}</span>
                </div>
                <p>{item.description}</p>
                <span className="ind-reality-meta">{item.meta}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Lifecycle ── */}
      <section className="ind-lifecycle" id="lifecycle">
        <div className="wide">
          <div className="ind-head">
            <h2>{data.lifecycleTitle}</h2>
            <p>{data.lifecycleSub}</p>
          </div>
          <div className="ind-lifecycle-grid">
            {data.lifecycleStages.map((stage, idx) => (
              <article key={idx} className="ind-stage">
                <div className="ind-stage-top">
                  <span className="ind-stage-n">{stage.number}</span>
                  <span className="ind-stage-dot"></span>
                </div>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
                <ul className="ind-stage-ops">
                  {stage.ops.map((op, opIdx) => {
                    const parts = op.split('.')
                    const boldPart = parts[0]
                    const restPart = parts.slice(1).join('.')
                    return (
                      <li key={opIdx}>
                        <strong>{boldPart}.</strong>
                        {restPart}
                      </li>
                    )
                  })}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Fit ── */}
      <section className="ind-fit">
        <div className="wide">
          <div className="ind-head">
            <h2>{data.fitTitle}</h2>
            <p>{data.fitSub}</p>
          </div>
          <div className="ind-fit-grid">
            <article className="ind-fit-ai">
              <div className="ind-fit-ai-disc" aria-hidden="true"></div>
              <span className="ind-fit-tag">AI handles</span>
              <h3>Repetitive work that slows your team down.</h3>
              <ul>
                {data.aiHandles.map((item, idx) => {
                  const parts = item.split('.')
                  const boldPart = parts[0]
                  const restPart = parts.slice(1).join('.')
                  return (
                    <li key={idx}>
                      <span className="ind-fit-ai-dot"></span>
                      <strong>{boldPart}.</strong>
                      {restPart}
                    </li>
                  )
                })}
              </ul>
            </article>
            <article className="ind-fit-team">
              <span className="ind-fit-tag-dark">Your team handles</span>
              <h3>The judgment, strategy, and relationships.</h3>
              <ul>
                {data.teamHandles.map((item, idx) => {
                  const parts = item.split('.')
                  const boldPart = parts[0]
                  const restPart = parts.slice(1).join('.')
                  return (
                    <li key={idx}>
                      <svg width="16" height="16" viewBox="0 0 18 18" fill="none" className="shrink-0 mt-1" aria-hidden="true">
                        <path d="M3 9.5l4 4 8-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                      <span>
                        <strong>{boldPart}.</strong>
                        {restPart}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </article>
          </div>

          {data.fitPrinciple && (
            <div className="ind-fit-principle">
              <h4>{data.fitPrinciple.title}</h4>
              <p>{data.fitPrinciple.description}</p>
            </div>
          )}
        </div>
      </section>

      {/* ── 5. Systems Deployed ── */}
      <section className="ind-systems">
        <div className="wide">
          <div className="ind-head">
            <h2>{data.systemsTitle}</h2>
            <p>{data.systemsSub}</p>
          </div>
          <div className="ind-systems-grid">
            {data.systems.map((sys, idx) => (
              <article key={idx} className="ind-system">
                <div className="ind-system-top">
                  <span className="ind-system-n">{sys.number}</span>
                  <span className="ind-system-dot"></span>
                </div>
                <div>
                  <h3>{sys.title}</h3>
                  <p>{sys.description}</p>
                </div>
                <div className="ind-system-outcome">
                  <span>{sys.outcomeLabel}</span>
                  <p>{sys.outcomeValue}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Case Study ── */}
      {data.case && data.case.title && (
        <section className="ind-case">
          <div className="wide">
            <div className="ind-head">
              <h2>{data.case.caseTitle}</h2>
              <p>{data.case.caseSub}</p>
            </div>
            <article className="ind-case-card">
              <div className="ind-case-disc" aria-hidden="true"></div>
              <div className="ind-case-dots" aria-hidden="true"></div>
              <div className="ind-case-left">
                <span className="ind-case-tag">{data.case.tag}</span>
                <h3>{data.case.title}</h3>
                <p>{data.case.description}</p>
                <Link href={data.case.linkHref} className="link">
                  {data.case.linkText}
                </Link>
              </div>
              <div className="ind-case-right">
                {data.case.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="ind-case-stat"
                    style={
                      idx > 0
                        ? {
                            paddingTop: '24px',
                            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
                          }
                        : {}
                    }
                  >
                    <div className={`ind-case-stat-v ${stat.isEmber ? 'is-ember' : ''}`}>
                      {stat.value}
                    </div>
                    <div className="ind-case-stat-l">{stat.label}</div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>
      )}

      {/* ── 7. Stack Integrations ── */}
      <section className="ind-infra">
        <div className="wide">
          <div className="ind-head">
            <h2>{data.infraTitle}</h2>
            <p>{data.infraSub}</p>
          </div>
          <div className="ind-infra-grid">
            {data.infra.map((inf, idx) => (
              <article key={idx} className="ind-infra-card">
                <h3>{inf.title}</h3>
                <ul>
                  {inf.items.map((item, itemIdx) => (
                    <li key={itemIdx}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. Operational Philosophy ── */}
      <section className="ind-philosophy">
        <div className="wide">
          <div className="ind-head">
            <h2>{data.philosophyTitle}</h2>
            {data.philosophySub && <p>{data.philosophySub}</p>}
          </div>
          <div className="ind-philosophy-grid">
            {data.philosophy.map((tenet, idx) => (
              <article key={idx} className="ind-tenet">
                <span className="ind-tenet-n">{tenet.number}</span>
                <h3>{tenet.title}</h3>
                <p>{tenet.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. Other Verticals ── */}
      <section className="ind-other">
        <div className="wide">
          <div className="ind-head">
            <h2>
              Same approach.<br />
              <span>Different language.</span>
            </h2>
            <p>How we apply this in other parts of the operation.</p>
          </div>
          <div className="ind-other-grid">
            {otherIndustries.map((ind, idx) => (
              <Link key={idx} href={`/industries/${ind.slug}`} className="ind-other-card">
                <h3>{ind.name}</h3>
                <p>{ind.description}</p>
                <span className="link">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. FAQ ── */}
      <section className="faq-v3 faq-bg-paper-0">
        <div className="wide">
          <div className="faq-grid">
            <div className="faq-side">
              <h2 className="faq-title">
                Frequently<br />
                <span>asked questions.</span>
              </h2>
              <p className="faq-sub">
                Everything you need to know about the build, the data, and our engagement terms.
              </p>
            </div>
            <div className="faq-list">
              {data.faqs.map((faq, idx) => (
                <details key={idx} className="faq-item">
                  <summary className="faq-item-summary">
                    <span className="faq-item-q">{faq.q}</span>
                    <span className="faq-item-plus">+</span>
                  </summary>
                  <div className="faq-item-body">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 11. Closing CTA ── */}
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
