import Link from 'next/link'
import { Phone, Check, X, ShieldCheck } from 'lucide-react'

export function WhySection() {
  return (
    <section className="section-py bg-white" aria-labelledby="why-heading">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-3">Choosing Home Care in Perth</p>
          <h2 id="why-heading" className="text-navy mb-4 font-bold text-2xl md:text-3xl">
            What To Ask When Choosing Home Nursing in Perth
          </h2>
          <div className="section-divider mx-auto" />
          <p className="text-body max-w-2xl mx-auto text-base md:text-lg">
            Discuss continuity, visit availability, clinical qualifications, and written pricing when arranging care for a family member.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {/* Traditional Home Care */}
          <div className="card-base p-7 sm:p-8 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 bg-slate-200 text-slate-700">
                Questions To Ask
              </div>
              <h3 className="text-slate-700 font-bold text-xl mb-6 flex items-center gap-2">
                Compare Important Care Details
              </h3>
              <ul className="space-y-4">
                {[
                  'Who coordinates your care and how is planned leave covered?',
                  'What is the next available assessment and visit schedule?',
                  'Which procedures require a registered nurse or clinician instructions?',
                  'How do you contact the nursing team?',
                  'Are fees, travel and visit terms confirmed in writing?',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600 text-sm sm:text-base">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs mt-0.5">
                      ?
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-200/80 text-xs text-slate-500 font-medium">
              Ask every provider these practical questions
            </div>
          </div>

          {/* Our Nurse-Led Model */}
          <div className="card-base p-7 sm:p-8 bg-navy text-white border-2 border-teal-accent/30 shadow-xl rounded-2xl flex flex-col justify-between relative overflow-hidden">
            {/* Visual glow indicator */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-accent/15 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 bg-teal-accent text-navy">
                Care N Cure Model
              </div>
              <h3 className="text-white font-bold text-2xl mb-6">
                The Dedicated Nurse Who Knows You
              </h3>
              <ul className="space-y-4">
                {[
                  'Dedicated registered nurse coordinator with familiar backup cover',
                  'Free initial clinical assessment; 24/7 phone and nursing support',
                  'Clinical-grade expertise — sterile dressings, injections, vitals & meds',
                  'Direct mobile & WhatsApp line directly to your nurse coordinator',
                  'Upfront written quotes across Greater Perth & surrounding WA regions',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/95 text-sm sm:text-base">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-teal-accent/25 text-teal-accent flex items-center justify-center font-bold text-xs mt-0.5">
                      ✓
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-5 border-t border-navy-light flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-teal-accent font-bold tracking-wider uppercase">
                2232B Albany Hwy, Gosnells HQ
              </span>
              <a
                href="tel:1300919663"
                className="inline-flex items-center gap-2 bg-teal-accent hover:bg-teal-dark text-navy font-bold text-xs px-3.5 py-2 rounded-lg transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call 1300 919 663
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
