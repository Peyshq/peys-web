'use client'

import Link from 'next/link'

export function Hero() {
  return (
    <section className="hero-v3" id="top">
      {/* Adoption Curve Chart Background */}
      <div className="chart-canvas" aria-hidden="true">
        <div className="chart-grid"></div>
        <div className="chart-svg-wrap">
          <svg viewBox="-32 40 1433 645" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <marker
                id="hero-arrowhead"
                markerWidth="8"
                markerHeight="8"
                refX="6.5"
                refY="4"
                orient="auto"
                markerUnits="strokeWidth"
              >
                <path className="hero-arrowhead-path" d="M0,0 L8,4 L0,8 Z" fill="#fbfaf8"></path>
              </marker>
            </defs>
            
            {/* The 36 bar rects representing the adoption curve */}
            <rect className="hero-bar hero-bar-keep-mobile" x="40" y="673" width="30" height="2" style={{ animationDelay: '0.3s' }}></rect>
            <rect className="hero-bar" x="76" y="673" width="30" height="2" style={{ animationDelay: '0.33s' }}></rect>
            <rect className="hero-bar" x="112" y="673" width="30" height="2" style={{ animationDelay: '0.36s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="148" y="673" width="30" height="2" style={{ animationDelay: '0.39s' }}></rect>
            <rect className="hero-bar" x="184" y="673" width="30" height="2" style={{ animationDelay: '0.42s' }}></rect>
            <rect className="hero-bar" x="220" y="673" width="30" height="2" style={{ animationDelay: '0.45s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="256" y="673" width="30" height="2" style={{ animationDelay: '0.48s' }}></rect>
            <rect className="hero-bar" x="292" y="673" width="30" height="2" style={{ animationDelay: '0.51s' }}></rect>
            <rect className="hero-bar" x="328" y="673" width="30" height="2" style={{ animationDelay: '0.54s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="364" y="673" width="30" height="2" style={{ animationDelay: '0.57s' }}></rect>
            <rect className="hero-bar" x="400" y="673" width="30" height="2" style={{ animationDelay: '0.6s' }}></rect>
            <rect className="hero-bar" x="436" y="673" width="30" height="2" style={{ animationDelay: '0.63s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="472" y="673" width="30" height="2" style={{ animationDelay: '0.66s' }}></rect>
            <rect className="hero-bar" x="508" y="673" width="30" height="2" style={{ animationDelay: '0.69s' }}></rect>
            <rect className="hero-bar" x="544" y="672" width="30" height="3" style={{ animationDelay: '0.72s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="580" y="672" width="30" height="3" style={{ animationDelay: '0.75s' }}></rect>
            <rect className="hero-bar" x="616" y="672" width="30" height="3" style={{ animationDelay: '0.78s' }}></rect>
            <rect className="hero-bar" x="652" y="671" width="30" height="4" style={{ animationDelay: '0.81s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="688" y="670" width="30" height="5" style={{ animationDelay: '0.84s' }}></rect>
            <rect className="hero-bar" x="724" y="669" width="30" height="6" style={{ animationDelay: '0.87s' }}></rect>
            <rect className="hero-bar" x="760" y="668" width="30" height="7" style={{ animationDelay: '0.9s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="796" y="666" width="30" height="9" style={{ animationDelay: '0.93s' }}></rect>
            <rect className="hero-bar" x="832" y="663" width="30" height="12" style={{ animationDelay: '0.96s' }}></rect>
            <rect className="hero-bar" x="868" y="659" width="30" height="16" style={{ animationDelay: '0.99s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="904" y="653" width="30" height="22" style={{ animationDelay: '1.02s' }}></rect>
            <rect className="hero-bar" x="940" y="647" width="30" height="28" style={{ animationDelay: '1.05s' }}></rect>
            <rect className="hero-bar" x="976" y="639" width="30" height="36" style={{ animationDelay: '1.08s' }}></rect>
            
            {/* The Accent Bar: "we are here" */}
            <rect className="hero-bar hero-bar-accent hero-bar-keep-mobile" x="1012" y="625" width="30" height="50" style={{ animationDelay: '1.11s' }}></rect>
            
            <rect className="hero-bar" x="1048" y="607" width="30" height="68" style={{ animationDelay: '1.14s' }}></rect>
            <rect className="hero-bar" x="1084" y="583" width="30" height="92" style={{ animationDelay: '1.17s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="1120" y="547" width="30" height="128" style={{ animationDelay: '1.2s' }}></rect>
            <rect className="hero-bar" x="1156" y="500" width="30" height="175" style={{ animationDelay: '1.23s' }}></rect>
            <rect className="hero-bar" x="1192" y="445" width="30" height="230" style={{ animationDelay: '1.26s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="1228" y="375" width="30" height="300" style={{ animationDelay: '1.29s' }}></rect>
            <rect className="hero-bar" x="1264" y="265" width="30" height="410" style={{ animationDelay: '1.32s' }}></rect>
            <rect className="hero-bar hero-bar-keep-mobile" x="1300" y="140" width="30" height="535" style={{ animationDelay: '1.35s' }}></rect>
            
            {/* Annotation text and arrow */}
            <text className="hero-anno-label" x="857.5" y="549">we are here.</text>
            <line className="hero-anno-arrow" x1="987.5" y1="567" x2="1027" y2="619" markerEnd="url(#hero-arrowhead)"></line>
          </svg>
        </div>
        <div className="chart-fade"></div>
        <div className="chart-anno-mobile" aria-hidden="true">
          <span>we are here.</span>
          <svg width="48" height="28" viewBox="0 0 48 28" fill="none">
            <path d="M2 4 Q 26 4, 44 24" stroke="#fbfaf8" strokeWidth="1.6" strokeLinecap="round" fill="none"></path>
            <path d="M40 18 L46 25 L37 26 Z" fill="#fbfaf8"></path>
          </svg>
        </div>
      </div>

      {/* Hero Content */}
      <div className="hero-v3-content">
        <h1 className="hero-v3-title">
          Your AI partner<br />for the <em>AI era</em>.
        </h1>
        <div className="hero-v3-bottom">
          <p className="hero-v3-sub">
            At Peys we partner with mid-market and enterprise companies to design, build, and deploy custom AI systems. Our team of AI consultants and engineers can help you navigate the noisy AI landscape with clarity &amp; confidence.
          </p>
          <div className="hero-v3-actions">
            <Link className="btn btn-on-dark btn-lg" href="/contact">
              Get in touch
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </Link>
            <a className="btn btn-secondary-on-dark btn-lg" href="#work">
              See the work
            </a>
          </div>
        </div>
      </div>

      {/* Label bar at bottom */}
      <div className="wide hero-chart-label-bar">
        <span className="hero-chart-label-right">THE AI ADOPTION CURVE</span>
        <span className="hero-chart-label-left">SCROLL TO EXPLORE</span>
      </div>
    </section>
  )
}
