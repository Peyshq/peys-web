'use client'

import { useState } from 'react'

const processPhases = [
  {
    n: '01',
    title: 'Discovery & Blueprint',
    duration: '2–6 weeks',
    text: 'We plug an AI Solutions Architect and an AI Engineer into your operation, map where AI can actually create value, and hand you a prioritized plan you can act on — with or without us.',
    items: ['Workflow mapping', 'Three-scenario ROI modeling', 'Technical architecture']
  },
  {
    n: '02',
    title: 'Build & Deploy',
    duration: '4–8 weeks per module',
    text: 'We start with the highest-ROI opportunity from the Blueprint. Spec-driven development, agentic coding, test-driven evals. Each cycle ships measurable impact before the next begins.',
    items: ['Spec-driven development', 'Agentic coding harness', 'Regression-tested evals']
  },
  {
    n: '03',
    title: 'Adopt & Maintain',
    duration: 'Continuous',
    text: 'We design every system to feel like a weight off, not a workflow change. Your team leans on the system on day one and never looks back. We maintain and improve as the landscape evolves.',
    items: ['Hands-on team training', 'Quarterly maintenance', 'Usage-driven tuning']
  },
  {
    n: '04',
    title: 'Compound',
    duration: 'Module by module',
    text: 'New workflows surface as old ones get automated. Each module reuses the foundations from the last — every cycle ships faster than the one before. AI stops being a project and becomes the way the business is built.',
    items: ['Reusable foundations', 'Faster cycles', 'AI-Native operation']
  }
]

export function Process() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="process-section" id="process">
      <div className="wide">
        <div className="approach-head">
          <h2 className="approach-title">
            From AI novice,<br />
            to <span className="muted">AI-Native.</span>
          </h2>
          <p className="approach-sub">
            Our battle-tested process for designing, building, and deploying production-ready systems that scale. Four phases, each builds upon the last.
          </p>
        </div>

        <div className="process-list">
          {processPhases.map((phase, idx) => (
            <article
              key={phase.n}
              className={`process-row ${openIndex === idx ? 'is-open' : ''}`}
              onClick={() => setOpenIndex(idx)}
            >
              <header className="process-row-header">
                <div className="process-row-n">{phase.n}</div>
                <h3 className="process-row-h">{phase.title}</h3>
                <span className="process-row-short">{phase.duration}</span>
                <div className="process-row-plus">+</div>
              </header>
              
              <div 
                className="process-row-body"
                style={{ 
                  maxHeight: openIndex === idx ? '600px' : '0px',
                  opacity: openIndex === idx ? 1 : 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.4s ease-out, opacity 0.2s ease-out'
                }}
              >
                <div className="process-row-body-inner">
                  <p className="process-row-text">{phase.text}</p>
                  <ul className="process-row-items">
                    {phase.items.map((item, itemIdx) => (
                      <li key={itemIdx}>
                        <span className="process-row-item-dot"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
