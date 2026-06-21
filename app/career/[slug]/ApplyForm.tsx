'use client'

import { useState } from 'react'

export function ApplyForm({ roleTitle }: { roleTitle: string }) {
  const [links, setLinks] = useState<string[]>([''])
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleAddLink = () => {
    setLinks([...links, ''])
  }

  const handleLinkChange = (index: number, value: string) => {
    const updated = [...links]
    updated[index] = value
    setLinks(updated)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    // Check honeypot
    if (formData.get('botcheck')) {
      setLoading(false)
      return
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        setSubmitted(true)
      } else {
        alert('Something went wrong. Please try again.')
      }
    } catch (err) {
      console.error(err)
      alert('Error submitting form. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="apply-success">
        <div className="apply-success-dot"></div>
        <h3>Application received.</h3>
        <p>We'll review it and be in touch soon.</p>
      </div>
    )
  }

  return (
    <form className="apply-form" onSubmit={handleSubmit} noValidate>
      <input type="hidden" name="access_key" value="a55c2771-1fc4-4613-bf4f-98001941966d" />
      <input type="hidden" name="subject" value={`New Job Application - ${roleTitle}`} />
      <input type="hidden" name="from_name" value="Peys Careers" />
      <input type="checkbox" name="botcheck" className="apply-honeypot" tabIndex={-1} autoComplete="off" />

      <div className="apply-row">
        <label className="apply-field">
          <span className="apply-label">
            First name <span className="apply-req">*</span>
          </span>
          <input autoComplete="given-name" name="first_name" placeholder="John" required type="text" />
        </label>
        <label className="apply-field">
          <span className="apply-label">
            Last name <span className="apply-req">*</span>
          </span>
          <input autoComplete="family-name" name="last_name" placeholder="Smith" required type="text" />
        </label>
      </div>

      <div className="apply-row">
        <label className="apply-field">
          <span className="apply-label">
            Email <span className="apply-req">*</span>
          </span>
          <input autoComplete="email" name="email" placeholder="jane@company.com" required type="email" />
        </label>
        <label className="apply-field">
          <span className="apply-label">
            Phone <span className="apply-req">*</span>
          </span>
          <input autoComplete="tel" name="phone" placeholder="+1 (555) 000-0000" required type="tel" />
        </label>
      </div>

      <label className="apply-field">
        <span className="apply-label">
          Resume <span className="apply-req">*</span>
        </span>
        <input accept=".pdf,.doc,.docx" className="apply-file" name="resume" required type="file" />
        <span className="apply-file-hint">PDF, DOC, or DOCX</span>
      </label>

      <div className="apply-field" id="url-group">
        <span className="apply-label">
          Links <span className="apply-optional">(optional)</span>
        </span>
        <span className="apply-hint">Personal website, portfolio, GitHub repo, etc.</span>
        <div className="url-list" id="url-list">
          {links.map((link, idx) => (
            <input
              key={idx}
              className="apply-url-input"
              name="url[]"
              placeholder="https://"
              type="url"
              value={link}
              onChange={(e) => handleLinkChange(idx, e.target.value)}
            />
          ))}
        </div>
        <button className="apply-add-url" id="add-url-btn" type="button" onClick={handleAddLink}>
          + Add another link
        </button>
      </div>

      <label className="apply-field">
        <span className="apply-label">
          Social media <span className="apply-optional">(optional)</span>
        </span>
        <input name="social_media" placeholder="X, LinkedIn handle or URL" type="text" />
      </label>

      <label className="apply-field">
        <span className="apply-label">
          Additional information <span className="apply-optional">(optional)</span>
        </span>
        <textarea
          name="additional_info"
          placeholder="Anything else you'd like us to know — background, context, questions."
          rows={6}
        />
      </label>

      <button className="btn btn-primary btn-lg apply-submit" type="submit" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit application →'}
      </button>
    </form>
  )
}
