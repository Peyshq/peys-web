'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const companySizeOptions = ['1-10', '11-50', '51-200', '201-500', '501-1,000', '1,000+']

const companyRevenueOptions = [
  'Less than $1M',
  '$1M-$10M',
  '$10M-$50M',
  '$50M-$100M',
  '$100M-$500M',
  '$500M-$1B',
  '$1B+'
]

const titleOptions = [
  'CEO/President',
  'CIO/CTO/CDO',
  'CFO/COO',
  'VP/SVP/EVP',
  'Director',
  'Manager',
  'Other'
]

const budgetOptions = [
  '$0-$50K',
  '$50K-$100K',
  '$100K-$250K',
  '$250K-$500K',
  '$500K-$1M',
  '$1M+'
]

const helpOptions = [
  'AI Leadership Workshop',
  'Custom AI Blueprint',
  'AI Engineering',
  'AI Partnership',
  'General inquiry',
  'Other'
]

export default function ContactPage() {
  const [success, setSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Dropdown States
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [companySize, setCompanySize] = useState('')
  const [companyRevenue, setCompanyRevenue] = useState('')
  const [yourTitle, setYourTitle] = useState('')
  const [budget, setBudget] = useState('')
  const [helpChecked, setHelpChecked] = useState<string[]>([])

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('[data-dropdown]') && !target.closest('[data-multiselect]')) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const handleHelpChange = (val: string) => {
    setHelpChecked((prev) =>
      prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]
    )
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitted(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    // Honeypot check
    if (formData.get('botcheck')) {
      return
    }

    // Standard HTML5 validation checks for other inputs
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    // Custom validation
    let firstInvalidId = ''
    if (!companySize) firstInvalidId = 'company_size'
    else if (!companyRevenue) firstInvalidId = 'company_revenue'
    else if (!yourTitle) firstInvalidId = 'title'
    else if (helpChecked.length === 0) firstInvalidId = 'help'
    else if (!budget) firstInvalidId = 'budget'

    if (firstInvalidId) {
      const el = document.getElementById(firstInvalidId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      return
    }

    setIsSubmitting(true)
    try {
      const postData = new FormData()
      postData.append('access_key', 'a55c2771-1fc4-4613-bf4f-98001941966d')
      postData.append('subject', 'New contact from Peys website')
      postData.append('from_name', 'Peys Website')
      postData.append('first_name', formData.get('first_name') as string)
      postData.append('last_name', formData.get('last_name') as string)
      postData.append('email', formData.get('email') as string)
      postData.append('company', formData.get('company') as string)
      postData.append('company_website', formData.get('company_website') as string)
      postData.append('company_size', companySize)
      postData.append('company_revenue', companyRevenue)
      postData.append('title', yourTitle)
      postData.append('phone', formData.get('phone') as string)
      helpChecked.forEach((item) => postData.append('help[]', item))
      postData.append('budget', budget)
      postData.append('message', formData.get('message') as string)
      postData.append('referral_source', formData.get('referral_source') as string)

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: postData
      })
      if (response.ok) {
        setSuccess(true)
      }
    } catch (err) {
      console.error('Error submitting form:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const helpPlaceholderText =
    helpChecked.length > 0 ? helpChecked.join(', ') : 'Select all that apply'

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col justify-between">
      <title>Get in touch | Peys</title>
      <Navbar darkHero={false} />

      <section className="contact-v4">
        <div className="wide">
          {/* Header */}
          <div className="contact-header">
            <h1 className="contact-title">Get in touch.</h1>
            <p className="contact-lead">
              Ready to become AI-Native? We're here to help you navigate the noisy AI landscape with
              clarity &amp; confidence.
            </p>
          </div>

          {/* 3-card options */}
          <div className="contact-options">
            <div className="contact-option">
              <div className="contact-option-icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M2 4a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H6l-4 4V4z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <div className="contact-option-text">
                <div className="contact-option-head">General inquiry</div>
                <p className="contact-option-body">
                  Fill out our contact form below and we'll respond within one business day.
                </p>
              </div>
              <a href="#contact-form" className="contact-option-link">
                Complete the form
              </a>
            </div>

            <div className="contact-option">
              <div className="contact-option-icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 20 20" fill="none">
                  <rect x="2" y="3" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.5"></rect>
                  <path d="M6 2v2M14 2v2M2 8h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                  <circle cx="14" cy="14" r="3" stroke="currentColor" strokeWidth="1.5"></circle>
                  <path d="M14 12.5V14l1 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </div>
              <div className="contact-option-text">
                <div className="contact-option-head">Book a call</div>
                <p className="contact-option-body">
                  Email us to schedule a 30-minute intro call at a time that works for you.
                </p>
              </div>
              <a
                href="mailto:support@peys.me?subject=Book%20a%20Call%20%E2%80%94%20Peys"
                className="contact-option-link"
              >
                Email to book
              </a>
            </div>

            <div className="contact-option">
              <div className="contact-option-icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 2C5.58 2 2 5.58 2 10s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  ></path>
                  <path
                    d="M10 6v4l3 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <div className="contact-option-text">
                <div className="contact-option-head">Partnership &amp; press</div>
                <p className="contact-option-body">
                  For partnership opportunities, media inquiries, or analyst relations.
                </p>
              </div>
              <a href="mailto:support@peys.me" className="contact-option-link">
                support@peys.me
              </a>
            </div>
          </div>

          {/* Form + sidebar */}
          <div className="contact-grid" id="contact-form">
            {/* Success state */}
            {success ? (
              <div className="contact-success">
                <div className="contact-success-dot"></div>
                <h3>Got it. Talk soon.</h3>
                <p>We'll reach out within one business day.</p>
              </div>
            ) : (
              /* Form (wider left) */
              <div className="contact-form-wrap">
                <h2 className="contact-form-title">Tell us about your project</h2>
                <p className="contact-form-sub">
                  Fill out the form below and we'll get back to you within one business day.
                </p>

                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <input type="checkbox" name="botcheck" className="contact-honeypot" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />

                  <div className="field-row">
                    <label className="field">
                      <span className="field-label">
                        First name <span className="field-req">*</span>
                      </span>
                      <input type="text" name="first_name" required autoComplete="given-name" placeholder="John" />
                    </label>
                    <label className="field">
                      <span className="field-label">
                        Last name <span className="field-req">*</span>
                      </span>
                      <input type="text" name="last_name" required autoComplete="family-name" placeholder="Smith" />
                    </label>
                  </div>

                  <div className="field-row">
                    <label className="field">
                      <span className="field-label">
                        Work email <span className="field-req">*</span>
                      </span>
                      <input type="email" name="email" required autoComplete="email" placeholder="john@company.com" />
                    </label>
                    <label className="field">
                      <span className="field-label">
                        Company name <span className="field-req">*</span>
                      </span>
                      <input type="text" name="company" required autoComplete="organization" placeholder="Acme Corporation" />
                    </label>
                  </div>

                  <label className="field">
                    <span className="field-label">
                      Company website <span className="field-req">*</span>
                    </span>
                    <input type="text" name="company_website" required placeholder="peys.io" />
                  </label>

                  <div className="field-row">
                    {/* Company size dropdown */}
                    <div className="field" id="company_size" data-dropdown>
                      <span className="field-label">
                        Company size <span className="field-req">*</span>
                      </span>
                      <div className="dropdown">
                        <button
                          type="button"
                          className={`dropdown-toggle ${companySize ? 'has-value' : ''} ${
                            isSubmitted && !companySize ? 'is-invalid' : ''
                          }`}
                          aria-expanded={openDropdown === 'companySize'}
                          onClick={(e) => {
                            e.stopPropagation()
                            setOpenDropdown(openDropdown === 'companySize' ? null : 'companySize')
                          }}
                        >
                          <span className={`dropdown-value ${companySize ? 'has-value' : ''}`} data-placeholder="Select company size">
                            {companySize || 'Select company size'}
                          </span>
                          <svg className="dropdown-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="M3.5 5.5L7 9l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </button>
                        <div className="dropdown-menu" hidden={openDropdown !== 'companySize'}>
                          {companySizeOptions.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              className={`dropdown-option ${companySize === opt ? 'is-selected' : ''}`}
                              onClick={() => {
                                setCompanySize(opt)
                                setOpenDropdown(null)
                              }}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Company revenue dropdown */}
                    <div className="field" id="company_revenue" data-dropdown>
                      <span className="field-label">
                        Company revenue <span className="field-req">*</span>
                      </span>
                      <div className="dropdown">
                        <button
                          type="button"
                          className={`dropdown-toggle ${companyRevenue ? 'has-value' : ''} ${
                            isSubmitted && !companyRevenue ? 'is-invalid' : ''
                          }`}
                          aria-expanded={openDropdown === 'companyRevenue'}
                          onClick={(e) => {
                            e.stopPropagation()
                            setOpenDropdown(openDropdown === 'companyRevenue' ? null : 'companyRevenue')
                          }}
                        >
                          <span className={`dropdown-value ${companyRevenue ? 'has-value' : ''}`} data-placeholder="Select revenue range">
                            {companyRevenue || 'Select revenue range'}
                          </span>
                          <svg className="dropdown-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="M3.5 5.5L7 9l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </button>
                        <div className="dropdown-menu" hidden={openDropdown !== 'companyRevenue'}>
                          {companyRevenueOptions.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              className={`dropdown-option ${companyRevenue === opt ? 'is-selected' : ''}`}
                              onClick={() => {
                                setCompanyRevenue(opt)
                                setOpenDropdown(null)
                              }}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Title dropdown */}
                  <div className="field" id="title" data-dropdown>
                    <span className="field-label">
                      Your title <span className="field-req">*</span>
                    </span>
                    <div className="dropdown">
                      <button
                        type="button"
                        className={`dropdown-toggle ${yourTitle ? 'has-value' : ''} ${
                          isSubmitted && !yourTitle ? 'is-invalid' : ''
                        }`}
                        aria-expanded={openDropdown === 'yourTitle'}
                        onClick={(e) => {
                          e.stopPropagation()
                          setOpenDropdown(openDropdown === 'yourTitle' ? null : 'yourTitle')
                        }}
                      >
                        <span className={`dropdown-value ${yourTitle ? 'has-value' : ''}`} data-placeholder="Select your role">
                          {yourTitle || 'Select your role'}
                        </span>
                        <svg className="dropdown-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M3.5 5.5L7 9l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </button>
                      <div className="dropdown-menu" hidden={openDropdown !== 'yourTitle'}>
                        {titleOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={`dropdown-option ${yourTitle === opt ? 'is-selected' : ''}`}
                            onClick={() => {
                              setYourTitle(opt)
                              setOpenDropdown(null)
                            }}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <label className="field">
                    <span className="field-label">
                      Phone <span className="field-optional">(optional)</span>
                    </span>
                    <input type="tel" name="phone" autoComplete="tel" placeholder="+1 (555) 000-0000" />
                  </label>

                  {/* Multiselect */}
                  <div className="field" id="help" data-multiselect>
                    <span className="field-label">
                      How can we help? <span className="field-req">*</span>
                    </span>
                    <div className="multiselect">
                      <button
                        type="button"
                        className={`multiselect-toggle ${helpChecked.length > 0 ? 'has-value' : ''} ${
                          isSubmitted && helpChecked.length === 0 ? 'is-invalid' : ''
                        }`}
                        aria-expanded={openDropdown === 'multiselect'}
                        onClick={(e) => {
                          e.stopPropagation()
                          setOpenDropdown(openDropdown === 'multiselect' ? null : 'multiselect')
                        }}
                      >
                        <span className={`multiselect-placeholder ${helpChecked.length > 0 ? 'has-value' : ''}`}>
                          {helpPlaceholderText}
                        </span>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M3.5 5.5L7 9l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </button>
                      <div className="multiselect-menu" hidden={openDropdown !== 'multiselect'}>
                        {helpOptions.map((opt) => (
                          <label key={opt} className="multiselect-option" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="checkbox"
                              name="help[]"
                              value={opt}
                              checked={helpChecked.includes(opt)}
                              onChange={() => handleHelpChange(opt)}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Budget dropdown */}
                  <div className="field" id="budget" data-dropdown>
                    <span className="field-label">
                      Budget <span className="field-req">*</span>
                    </span>
                    <div className="dropdown">
                      <button
                        type="button"
                        className={`dropdown-toggle ${budget ? 'has-value' : ''} ${
                          isSubmitted && !budget ? 'is-invalid' : ''
                        }`}
                        aria-expanded={openDropdown === 'budget'}
                        onClick={(e) => {
                          e.stopPropagation()
                          setOpenDropdown(openDropdown === 'budget' ? null : 'budget')
                        }}
                      >
                        <span className={`dropdown-value ${budget ? 'has-value' : ''}`} data-placeholder="Select budget range">
                          {budget || 'Select budget range'}
                        </span>
                        <svg className="dropdown-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M3.5 5.5L7 9l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </button>
                      <div className="dropdown-menu" hidden={openDropdown !== 'budget'}>
                        {budgetOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={`dropdown-option ${budget === opt ? 'is-selected' : ''}`}
                            onClick={() => {
                              setBudget(opt)
                              setOpenDropdown(null)
                            }}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <label className="field">
                    <span className="field-label">
                      Message <span className="field-req">*</span>
                    </span>
                    <textarea name="message" rows={6} required placeholder="Tell us about your AI goals, challenges, and what you're hoping to achieve..."></textarea>
                  </label>

                  <label className="field">
                    <span className="field-label">
                      How did you hear about us? <span className="field-optional">(optional)</span>
                    </span>
                    <input type="text" name="referral_source" placeholder="Google, referral, event, etc." />
                  </label>

                  <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send message'}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </button>
                </form>
              </div>
            )}

            {/* Sidebar (right) */}
            <aside className="contact-sidebar">
              <h3 className="sidebar-title">What to expect</h3>
              <ul className="expect-list">
                <li className="expect-item">
                  <div className="expect-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8l3 3.5L13 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </div>
                  <div>
                    <div className="expect-head">Confirmation email</div>
                    <div className="expect-body">You'll receive an immediate confirmation with next steps.</div>
                  </div>
                </li>
                <li className="expect-item">
                  <div className="expect-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"></circle>
                      <path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </div>
                  <div>
                    <div className="expect-head">Response within 24 hours</div>
                    <div className="expect-body">A team member will reach out within one business day.</div>
                  </div>
                </li>
                <li className="expect-item">
                  <div className="expect-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 2a4 4 0 100 8A4 4 0 008 2z" stroke="currentColor" strokeWidth="1.5"></path>
                      <path d="M4 10c-2 1-3 2.5-3 4h14c0-1.5-1-3-3-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                    </svg>
                  </div>
                  <div>
                    <div className="expect-head">Discovery call</div>
                    <div className="expect-body">30-minute conversation about your goals and challenges.</div>
                  </div>
                </li>
                <li className="expect-item">
                  <div className="expect-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 2v2M8 12v2M2 8h2M12 8h2M4.1 4.1l1.4 1.4M10.5 10.5l1.4 1.4M4.1 11.9l1.4-1.4M10.5 5.5l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                    </svg>
                  </div>
                  <div>
                    <div className="expect-head">No obligation</div>
                    <div className="expect-body">Exploratory conversations carry no commitment.</div>
                  </div>
                </li>
              </ul>

              <div className="sidebar-divider"></div>

              <div className="sidebar-contact">
                <h4 className="sidebar-contact-title">Direct contact</h4>
                <div className="sidebar-contact-row">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 3h10a1 1 0 011 1v6a1 1 0 01-1 1H2a1 1 0 01-1-1V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.3"></path>
                    <path d="M1 4l6 4 6-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"></path>
                  </svg>
                  <a href="mailto:support@peys.me" className="link">
                    support@peys.me
                  </a>
                </div>
                <div className="sidebar-contact-row">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M7 1C4.24 1 2 3.24 2 6c0 3.5 5 8 5 8s5-4.5 5-8c0-2.76-2.24-5-5-5z" stroke="currentColor" strokeWidth="1.3"></path>
                    <circle cx="7" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.3"></circle>
                  </svg>
                  <span>San Francisco · Austin · Remote</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-v3 faq-bg-paper-1">
        <div className="wide">
          <div className="faq-grid">
            <div className="faq-side">
              <h2 className="faq-title">
                Questions,
                <br />
                <span>answered.</span>
              </h2>
              <p className="faq-sub">
                The stuff we hear most on the first call. Don't see yours?{' '}
                <a className="link" href="/contact">
                  Book a 30-minute conversation.
                </a>
              </p>
            </div>
            <div className="faq-list">
              <details className="faq-item" open>
                <summary className="faq-item-summary">
                  <span className="faq-item-q">How quickly will we see results?</span>
                  <span className="faq-item-plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-item-body">
                  First production system in 4–8 weeks from signed SOW. We start with the highest-ROI
                  workflow surfaced in the Blueprint and ship that before touching anything else, so you
                  see measurable impact before the second module begins.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-item-summary">
                  <span className="faq-item-q">What does an engagement cost?</span>
                  <span className="faq-item-plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-item-body">
                  Cost varies based on the size and complexity of your operation. Discovery &amp;
                  Blueprint operates as a standalone deliverable — you can take the plan and go. Build
                  engagements are scoped per module against modeled ROI; we share the math up front.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-item-summary">
                  <span className="faq-item-q">Do you work inside our existing tools and data?</span>
                  <span className="faq-item-plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-item-body">
                  Yes. Every system is deployed inside your stack — your tools, your data, your auth,
                  your controls. We do not run on a sandbox or require migration. Compliance and audit
                  teams sign off before we ship.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-item-summary">
                  <span className="faq-item-q">What happens after deployment?</span>
                  <span className="faq-item-plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-item-body">
                  We maintain and improve the system as your data, tools, and the AI landscape evolve.
                  Quarterly review cadence on metrics with continuous tuning in between. You always own
                  the IP and can take it in-house at any time.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-item-summary">
                  <span className="faq-item-q">Who owns the code and the models?</span>
                  <span className="faq-item-plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-item-body">
                  You do, from day one. Repos sit in your org, deployments run in your cloud, and
                  models are either yours or licensed in your name. No vendor lock-in, ever.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-item-summary">
                  <span className="faq-item-q">How do you measure success?</span>
                  <span className="faq-item-plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-item-body">
                  In dollars, not vibes. Every engagement is anchored to a number — recovered revenue,
                  cost saved, hours reclaimed — modeled three ways. We share the math up front and
                  report against it quarterly.
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
