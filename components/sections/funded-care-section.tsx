import Link from 'next/link'
import {
  ShieldCheck,
  HeartHandshake,
  Home,
  Users,
  Award,
  BriefcaseMedical,
  Car,
  CheckCircle2,
  Phone,
  ArrowRight,
} from 'lucide-react'
import {
  GOVERNMENT_FUNDED_PROGRAMS,
  NURSING_HOME_CARE_CAPABILITIES,
  FUNDED_CARE_DISCLAIMER,
} from '@/lib/funded-programs-data'
import { FundedLevelsSlider } from '@/components/sections/funded-levels-slider'

const PROGRAM_ICONS = [
  ShieldCheck,
  Home,
  Users,
  HeartHandshake,
  Award,
  BriefcaseMedical,
  Car,
]

export function FundedCareSection() {
  return (
    <section className="section-py bg-slate-50 border-y border-border" aria-labelledby="funded-care-heading">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
          <p className="section-label mb-3">Care and Funding Information</p>
          <h2 id="funded-care-heading" className="text-navy font-extrabold text-2xl sm:text-3xl lg:text-4xl mb-4 leading-tight">
            NDIS, Support at Home &amp; Aged Care Pathways in Perth
          </h2>
          <div className="section-divider mx-auto" />
          <p className="text-body text-base sm:text-lg leading-relaxed">
            <strong>CARE N CURE Nursing Care Services</strong> provides nurse-led support at home in Perth. Learn what to check with your NDIS plan manager or registered aged-care provider before arranging nursing. We do not manage government funding.
          </p>
          <p className="text-body text-sm sm:text-base leading-relaxed mt-3">
            We support older Australians, people living with disabilities, veterans and individuals requiring ongoing nursing care to maintain their health, independence, dignity and quality of life in the comfort of their own homes.
          </p>
        </div>

        {/* 7 Government-Funded & Approved Programs Grid */}
        <div className="mb-10 sm:mb-12">
          <h3 className="text-navy font-bold text-xl sm:text-2xl text-center mb-6">
            Care and Funding Options to Explore
          </h3>
          <div className="mb-5 text-center font-semibold text-teal-text underline"><Link href="/funded-care#ndis">NDIS plan management and nursing</Link> · <Link href="/funded-care#hcp">Support at Home</Link> · <Link href="/aged-care-at-home-perth">Aged care nursing in Perth</Link></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {GOVERNMENT_FUNDED_PROGRAMS.map((program, idx) => {
              const Icon = PROGRAM_ICONS[idx % PROGRAM_ICONS.length]
              return (
                <Link
                  key={program.id}
                  id={program.id}
                  href={program.href}
                  className={`bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-border hover:border-teal-accent hover:shadow-md transition-all duration-200 flex flex-col justify-between group ${
                    idx === GOVERNMENT_FUNDED_PROGRAMS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-3.5">
                      <div className="w-11 h-11 rounded-xl bg-teal-subtle flex items-center justify-center text-teal-text shrink-0 group-hover:bg-teal-accent group-hover:text-navy transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-teal-50 text-teal-text border border-teal-border">
                        {program.shortLabel}
                      </span>
                    </div>
                    <h4 className="text-navy font-bold text-base sm:text-lg leading-snug mb-1.5 group-hover:text-teal-text transition-colors">
                      {program.title}
                    </h4>
                    <p className="text-body text-xs sm:text-sm leading-relaxed">{program.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-text mt-4 pt-3 border-t border-slate-100">
                    <span>Explore eligibility &amp; care pathway</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Interactive Horizontal Slider: Support at Home Levels (1–8), NDIS & Approved Pathways */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-5">
            <p className="section-label mb-1">Slide Across Classifications &amp; Funding Tiers</p>
            <h3 className="text-navy font-bold text-xl sm:text-2xl">
              Support at Home Levels (1–8) &amp; NDIS Care Pathways
            </h3>
          </div>
          <FundedLevelsSlider />
        </div>

        {/* Continuous Clinical Services Marquee Slider */}
        <div className="mb-10 bg-white rounded-2xl border border-border p-4 sm:p-5 overflow-hidden group-marquee shadow-xs" aria-label="Sliding overview of all nursing and home care services">
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-text text-center mb-3">
            Everything Our Perth Registered Nurses Deliver at Home (Hover to Pause · Click Any Service)
          </p>
          <div className="flex overflow-hidden">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-3 pr-3 animate-marquee" aria-hidden={dup === 1}>
                {NURSING_HOME_CARE_CAPABILITIES.map((item) => (
                  <Link
                    key={`${dup}-${item.label}`}
                    href={item.href || '/services'}
                    tabIndex={dup === 1 ? -1 : undefined}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface border border-border hover:border-teal-accent hover:bg-teal-subtle/40 text-xs font-semibold text-navy whitespace-nowrap transition-colors shrink-0"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-text shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Capabilities + Our Commitment Two-Column Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-xs">
            <h3 className="text-navy font-bold text-xl sm:text-2xl mb-2">
              Our Nursing &amp; Home Care Services
            </h3>
            <p className="text-body text-xs sm:text-sm mb-5">Our services may include:</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm">
              {NURSING_HOME_CARE_CAPABILITIES.map((item) => (
                <li key={item.label} className="flex items-start gap-2 text-body">
                  <CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0 mt-0.5" />
                  {item.href ? (
                    <Link href={item.href} className="font-medium text-navy hover:text-teal-text hover:underline transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-navy">{item.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-navy text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-md relative overflow-hidden">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-teal-accent/20 border border-teal-accent/40 text-teal-accent text-xs font-bold uppercase tracking-wider">
                Our Commitment
              </span>
              <h3 className="text-white font-bold text-xl sm:text-2xl leading-snug">
                Compassionate, Person-Centred Registered Nursing at Home
              </h3>
              <p className="text-white/90 text-sm leading-relaxed">
                At <strong>CARE N CURE Nursing Care Services</strong>, we are committed to delivering compassionate, person-centred and high-quality clinical care through experienced Registered Nurses. We work alongside clients, families, care coordinators and healthcare professionals to support safe, individualised care at home.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/15">
              <p className="text-[11px] sm:text-xs text-teal-100/80 italic leading-relaxed">
                *{FUNDED_CARE_DISCLAIMER}
              </p>
            </div>
          </div>
        </div>

        {/* Action Strip */}
        <div className="bg-teal-700 rounded-2xl px-6 py-7 sm:px-8 sm:py-8 text-center shadow-sm">
          <p className="text-white text-base sm:text-lg font-medium mb-5 max-w-2xl mx-auto">
            Have a question about home nursing in Perth? Speak with a registered nurse about your care needs, or read our funding guide.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3">
            <a
              href="tel:1300919663"
              className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-dark text-white font-bold text-[14px] sm:text-base px-4 sm:px-6 py-3 rounded-xl transition-colors w-full sm:w-auto min-h-[48px] whitespace-nowrap"
              id="funded-care-call-cta"
            >
              <Phone className="w-4 h-4 text-teal-accent shrink-0" />
              <span>Call 1300 919 663</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-teal-700 font-semibold text-[14px] sm:text-base px-4 sm:px-6 py-3 rounded-xl hover:bg-teal-50 transition-colors w-full sm:w-auto min-h-[48px] whitespace-nowrap"
              id="funded-care-chat-cta"
            >
              <span>Enquire About Home Nursing</span>
            </Link>
            <Link
              href="/funded-care"
              className="inline-flex items-center justify-center gap-2 bg-teal-600/60 hover:bg-teal-600 text-white border border-white/25 font-semibold text-[14px] sm:text-base px-4 sm:px-5 py-3 rounded-xl transition-colors w-full sm:w-auto min-h-[48px] whitespace-nowrap"
              id="funded-care-guide-cta"
            >
              <span>Read the Funding Guide</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
