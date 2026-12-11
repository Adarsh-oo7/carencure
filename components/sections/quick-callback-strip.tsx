'use client'

import { useRef, useState } from 'react'
import { Phone, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react'
import { trackPhoneClick } from '@/lib/analytics'
import { requireAcceptedEnquiry } from '@/lib/confirmed-enquiry'

interface QuickCallbackStripProps {
  defaultNeed?: string
  defaultSuburb?: string
  heading?: string
  subheading?: string
  contactOnly?: boolean
}

export function QuickCallbackStrip({
  defaultNeed = 'In-Home Nursing / Assessment',
  contactOnly = false,
  defaultSuburb = '',
  heading = 'Request a Free 15-Minute Registered Nurse Callback',
  subheading = 'Leave your number — an AHPRA Registered Nurse Coordinator (not a call centre) will call back to confirm rates, availability & a 24–48h start.',
}: QuickCallbackStripProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [need, setNeed] = useState(defaultNeed)
  const [suburb, setSuburb] = useState(defaultSuburb)
  const [error, setError] = useState('')
  const sending = useRef(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending.current || !e.currentTarget.reportValidity()) return
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone number.')
      return
    }
    sending.current = true
    setError('')
    setLoading(true)

    try {
      const response = await fetch('https://formsubmit.co/ajax/a9d6b96eba2c033545f0f8f196ac6e70', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: 'Nursing callback request',
          _template: 'table',
          _captcha: 'false',
          _cc: 'hello@carencure.com.au',
          'Full Name': name || 'Not provided',
          'Phone Number': phone,
          'Suburb / Area': suburb || 'Perth Metro',
          ...(!contactOnly ? { 'Care Need': need } : {}),
          Source: 'Quick Callback Strip',
          'Submitted At': new Date().toLocaleString('en-AU', { timeZone: 'Australia/Perth' }),
        }),
      })
      await requireAcceptedEnquiry(response)
      setSubmitted(true)
    } catch {
      setError('We couldn’t confirm your request.')
    } finally {
      sending.current = false
      setLoading(false)
    }
  }

  return (
    <section
      id="quick-callback"
      className="bg-navy-dark text-white py-6 sm:py-7 border-b border-teal-accent/25"
      aria-label="Fast Registered Nurse Callback Request"
    >
      <div className="section-container">
        {submitted ? (
          <div className="bg-teal-900/50 border border-teal-accent/50 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left">
              <CheckCircle2 className="w-7 h-7 text-teal-accent shrink-0" />
              <div>
                <p className="text-white font-bold text-base m-0">
                  Callback request submitted
                </p>
                <p className="text-teal-100/90 text-xs sm:text-sm m-0 mt-0.5">
                  For a general follow-up, call{' '}
                  <a href="tel:1300919663" className="text-teal-accent font-bold underline">
                    1300 919 663
                  </a>. For an emergency, call 000.
                </p>
              </div>
            </div>
            <a
              href={`https://wa.me/61481748516?text=${encodeURIComponent(
                'Hi Care N Cure, I would like to follow up on a callback request.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl whitespace-nowrap shrink-0"
            >
              <span>Message on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="lg:max-w-sm">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-accent mb-1">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Speak with a nurse about a home visit</span>
              </div>
              <h2 className="text-white font-extrabold text-lg sm:text-xl leading-snug m-0">
                {heading}
              </h2>
              <p className="text-white/80 text-xs leading-relaxed mt-1 mb-0">{subheading}</p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 items-center"
            >
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                aria-label="Your Name"
                className="w-full h-11 px-3.5 rounded-xl bg-white text-navy placeholder:text-slate-400 text-sm font-medium border border-white/20 focus:outline-none focus:ring-2 focus:ring-teal-accent"
              />
              <input
                type="tel"
                name="phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone / Mobile *"
                aria-label="Phone or Mobile Number"
                className="w-full h-11 px-3.5 rounded-xl bg-white text-navy placeholder:text-slate-400 text-sm font-medium border border-white/20 focus:outline-none focus:ring-2 focus:ring-teal-accent"
              />
              {contactOnly ? (
                <input type="text" name="suburb" value={suburb} onChange={(e) => setSuburb(e.target.value)} maxLength={60} placeholder="Perth suburb" aria-label="Suburb" className="w-full h-11 px-3.5 rounded-xl bg-white text-navy placeholder:text-slate-400 text-sm font-medium" />
              ) : <select
                name="need"
                value={need}
                onChange={(e) => setNeed(e.target.value)}
                aria-label="Type of nursing care needed"
                className="w-full h-11 px-3 rounded-xl bg-white text-navy text-sm font-medium border border-white/20 focus:outline-none focus:ring-2 focus:ring-teal-accent"
              >
                <option value="In-Home Nursing / Assessment">Home Nurse / Clinical Visit</option>
                <option value="Aged Care / Support at Home">Aged Care / Support at Home</option>
                <option value="Wound Care / Stitch Removal">Wound Care / Dressings</option>
                <option value="Post-Hospital Discharge Care">Post-Hospital Discharge</option>
                <option value="NDIS Nursing Care">NDIS Nursing Care</option>
                <option value="Medication / Catheter Care">Medication / Catheter Care</option>
              </select>}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 px-4 rounded-xl bg-teal-accent hover:bg-teal-dark text-navy font-extrabold text-sm flex items-center justify-center gap-1.5 shadow-md transition-colors cursor-pointer whitespace-nowrap disabled:opacity-70"
                id="quick-callback-submit"
              >
                <span>{loading ? 'Sending...' : 'Free RN Callback'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              {error && <p role="alert" className="text-sm text-white sm:col-span-2 xl:col-span-4">{error} Please try again or <a className="underline" href="tel:1300919663">call 1300 919 663</a>.</p>}
            </form>

            <a
              href="tel:1300919663"
              onClick={() => trackPhoneClick('callback_strip_call')}
              className="hidden 2xl:inline-flex items-center gap-2 text-xs font-bold text-teal-accent hover:text-white whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>1300 919 663</span>
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
