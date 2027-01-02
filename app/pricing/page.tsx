import type { Metadata } from 'next'
import Link from 'next/link'
import { buildSocialMeta } from '@/lib/seo'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import { CheckCircle2, ShieldCheck, Phone, HelpCircle, DollarSign, Award, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: {
    absolute: 'Home Nursing & Hire a Nurse Cost Perth ($80*) | Care N Cure',
  },
  description: 'Private home nurse & hire-a-nurse-for-a-day cost in Perth: RN visits from $80*, upfront quotes, Support at Home 0% co-pay & NDIS billing. Call 1300 919 663.',
  keywords: [
    'private nursing rates perth',
    'private nurse cost perth',
    'how much does a private nurse cost perth',
    'hire a nurse for a day cost',
    'can you hire a nurse for home care',
    'home nursing cost perth',
    'registered nurse hourly rate perth',
    'aged care costs perth',
    'ndis nursing rates perth',
    'home care package fees perth',
  ],
  alternates: { canonical: 'https://carencure.com.au/pricing' },
  ...buildSocialMeta({
    title: 'Home Nursing & Hire a Nurse Cost Perth ($80*) | Care N Cure',
    description:
      'Private home nurse & hire-a-nurse-for-a-day cost in Perth: RN visits from $80*, upfront quotes, Support at Home 0% co-pay & NDIS billing. Call 1300 919 663.',
    path: '/pricing',
  }),
}

const faqs = [
  {
    question: "How much does a private nurse visit cost in Perth?",
    answer: "Registered Nursing visits start from $80* depending on visit duration, clinical complexity, timing, and suburb. Standard weekday hourly care and complex procedures (such as sterile wound care, catheter changes, or intravenous management) are quoted transparently upfront, and after-hours, weekend, and public holiday rates apply.",
  },
  {
    question: "How much does it cost to hire a private nurse for a day in Perth?",
    answer: "Ask for a written quote for the visit duration and care required. With Registered Nursing visits starting from $80*, multi-hour and full-day weekday blocks with an AHPRA Registered Nurse are tailored to clinical complexity and duration, with a written itemised quote provided before any shift begins.",
  },
  {
    question: "Can you hire a nurse for home care without a GP referral?",
    answer: "You can enquire directly about privately paid nursing without a GP referral. Some clinical procedures require a medical order or treatment plan. Call 1300 919 663 to confirm suitability, location and visit availability.",
  },
  {
    question: "Can I use NDIS or Home Care Package (HCP) funding?",
    answer: "Eligible nursing supports may be arranged through a self-managed or plan-managed NDIS plan, or through a registered Support at Home provider. Confirm approval, budget and billing in writing; private visits have separate charges.",
  },
  {
    question: "Is there a minimum commitment or lock-in contract?",
    answer: "There are no lock-in contracts or exit fees. Single, short-term or ongoing visits are available by arrangement; confirm scheduling and cancellation terms in your written agreement.",
  },
  {
    question: "Can I claim private nursing on private health insurance?",
    answer: "Depending on your private health insurance policy and level of extras cover, nursing services prescribed by a doctor or hospital specialist may be eligible for partial or full rebates. We recommend checking with your insurer.",
  },
]

export default function PricingPage() {
  return (
    <>
      <ServicePageSchema
        serviceName="Private Nursing Rates & Care Pricing Perth | Care N Cure"
        description="Transparent private nursing rates in Perth. Fee structure for registered nurse home visits, NDIS price guide alignment, Home Care Packages, and private health rebates."
        url="/pricing"
        procedureType="Clinical Nursing Pricing & Rates"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Pricing', item: 'https://carencure.com.au/pricing' },
        ]}
      />

      <PageHeader
        title="Transparent Private Nursing Rates & Pricing"
        subtitle="Clear, predictable fee structures for in-home registered nursing care across Perth, WA."
        breadcrumbItems={[
          { name: 'Pricing', href: '/pricing' },
        ]}
        label="Fees & Funding Compatibility"
      />

      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="section-label mb-2">Clear & Honest Pricing</p>
                <h2 className="text-navy text-3xl md:text-4xl font-bold leading-tight">
                  In-Home Registered Nurse Rates & Funding Options in Perth
                </h2>
                <div className="section-divider my-4" />
                <div className="bg-teal-subtle/40 p-6 rounded-2xl border border-teal-border space-y-3">
                  <p className="text-navy font-semibold text-lg leading-relaxed">
                    At Care N Cure, we believe families deserve complete clarity when hiring a <strong>private nurse in Perth</strong>. Our clinical fees reflect high-level care delivered exclusively by AHPRA-Registered Nurses—with itemised written quotes and no long-term lock-in contracts. Private fees and any eligible funded arrangements are confirmed separately before care begins.
                  </p>
                  <div className="pt-2 border-t border-teal-border/60 flex items-center gap-2 text-teal-accent font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Registered Nursing Visits Starting $80* — Serving Greater Perth &amp; Surrounding WA Regions!</span>
                  </div>
                </div>
              </div>

              {/* Pricing Cards Tiers */}
              <div className="space-y-6">
                <h2 className="text-navy text-2xl font-bold">Standard Fee Structure</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  <div className="bg-surface p-6 rounded-2xl border border-border space-y-4 shadow-sm flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-teal-accent font-bold text-xs uppercase tracking-wide">
                        <Clock className="w-4 h-4" /> Weekday Clinical Care
                      </div>
                      <div className="text-navy">
                        <span className="text-3xl font-extrabold">From $80*</span>
                        <span className="text-slate-500 text-xs"> / visit</span>
                      </div>
                      <p className="text-body text-xs leading-relaxed">
                        Registered Nursing visits starting $80* (up to $160/hr depending on visit length &amp; complexity) for <Link href="/wound-care" className="text-teal-text font-semibold hover:underline">sterile wound management</Link>, medication administration, catheter changes, and clinical health checks (8am – 6pm, Mon – Fri).
                      </p>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-2 border-t border-border pt-3">
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" /> Qualified AHPRA Registered Nurse</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" /> Dedicated Nurse Coordinator</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" /> Written Quote Confirmed Upfront*</li>
                    </ul>
                  </div>

                  <div className="bg-surface p-6 rounded-2xl border border-border space-y-4 shadow-sm flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-teal-accent font-bold text-xs uppercase tracking-wide">
                        <Clock className="w-4 h-4" /> Evening & After-Hours
                      </div>
                      <div className="text-navy">
                        <span className="text-3xl font-extrabold">$160 – $195</span>
                        <span className="text-slate-500 text-xs"> / hour</span>
                      </div>
                      <p className="text-body text-xs leading-relaxed">
                        Evening clinical visits (6pm – 10pm) for post-operative recovery, evening injections, pain monitoring, and complex wound care requiring time-critical oversight.
                      </p>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-2 border-t border-border pt-3">
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" /> Evening clinical nursing cover</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" /> Medication & pain oversight</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" /> 1-Hour Minimum Booking</li>
                    </ul>
                  </div>

                  <div className="bg-surface p-6 rounded-2xl border border-border space-y-4 shadow-sm flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-teal-accent font-bold text-xs uppercase tracking-wide">
                        <Clock className="w-4 h-4" /> Weekend & Public Holidays
                      </div>
                      <div className="text-navy">
                        <span className="text-3xl font-extrabold">$160 – $220</span>
                        <span className="text-slate-500 text-xs"> / hour</span>
                      </div>
                      <p className="text-body text-xs leading-relaxed">
                        Saturday, Sunday, and Public Holiday appointments for urgent post-discharge care, chronic condition monitoring, and continuous family respite support.
                      </p>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-2 border-t border-border pt-3">
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" /> Rapid hospital discharge intake</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" /> Direct clinician contact</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" /> Zero hidden booking fees</li>
                    </ul>
                  </div>

                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  *Starting rate of $80 applies to eligible scheduled weekday Registered Nursing visits; final pricing depends on visit duration, clinical complexity, timing, and suburb, and is confirmed in writing before care starts.
                </p>
              </div>

              {/* Perth Rate Comparison Table */}
              <div className="space-y-4 pt-2">
                <h2 className="text-navy text-2xl font-bold">What Is Included in Your Written Quote?</h2>
                <p className="text-body text-sm leading-relaxed">
                  Compare the same visit duration, clinical requirements, travel terms and funding arrangements when discussing quotes with any provider.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-border">
                  <table className="w-full min-w-[540px] text-left text-sm">
                    <thead className="bg-navy text-white">
                      <tr>
                        <th className="p-3.5 font-bold">Feature / Cost Item</th>
                        <th className="p-3.5 font-bold text-teal-accent">Care N Cure</th>
                        <th className="p-3.5 font-bold text-slate-300">What to check</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-white">
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Weekday Registered Nursing Visit (8am–6pm)</td>
                        <td className="p-3.5 font-bold text-navy bg-teal-50/40">Starting $80* (up to $160 / hr)</td>
                        <td className="p-3.5 text-slate-600">Ask for an itemised quote</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Travel &amp; Visit Terms</td>
                        <td className="p-3.5 font-bold text-navy bg-teal-50/40">Confirmed upfront in your written quote (Greater Perth &amp; WA)</td>
                        <td className="p-3.5 text-slate-600">Ask what travel and other charges apply</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Support at Home Clinical Contribution</td>
                        <td className="p-3.5 font-bold text-navy bg-teal-50/40">Approved clinical support only via registered provider</td>
                        <td className="p-3.5 text-slate-600">Confirm the approved service with your registered provider</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Clinician Consistency &amp; Intake Speed</td>
                        <td className="p-3.5 font-bold text-navy bg-teal-50/40">Dedicated nurse coordinator · visits by arrangement</td>
                        <td className="p-3.5 text-slate-600">Check staffing, continuity and visit availability</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="p-4 sm:p-5 rounded-2xl bg-navy text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-teal-accent text-[11px] font-bold uppercase tracking-wider">No lock-in contracts · Written Itemised Quote</p>
                    <p className="font-bold text-sm sm:text-base">Discuss your quote and funding options</p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <a
                      href="tel:1300919663"
                      className="inline-flex items-center gap-1.5 bg-teal-accent hover:bg-teal-dark text-navy font-extrabold text-xs px-4 py-2.5 rounded-xl transition-colors"
                      id="pricing-inline-call"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call 1300 919 663
                    </a>
                    <a
                      href="https://wa.me/61481748516?text=Hi%20Care%20N%20Cure%2C%20I%20would%20like%20a%20transparent%20nursing%20care%20quote."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition-colors"
                      id="pricing-inline-wa"
                    >
                      WhatsApp Quote
                    </a>
                  </div>
                </div>
              </div>

              {/* Funding Options */}
              <div className="space-y-4 pt-4">
                <h2 className="text-navy text-2xl font-bold">Funding Categories & Payment Methods</h2>
                <div className="space-y-3">
                  <div className="p-4 bg-surface rounded-xl border border-border">
                    <h3 className="text-navy font-bold text-base">1. Self-Funded Private Care</h3>
                    <p className="text-body text-sm mt-1">Direct fee-for-service with itemized invoices. No government queue required; visits scheduled subject to clinician availability.</p>
                  </div>
                  <div className="p-4 bg-surface rounded-xl border border-border">
                    <h3 className="text-navy font-bold text-base">2. Plan-Managed &amp; Self-Managed NDIS</h3>
                    <p className="text-body text-sm mt-1">Ask your plan manager or confirm self-managed funding eligibility and applicable price limits in your written agreement. Explore <Link href="/ndis-nursing/plan-managed" className="text-teal-text font-semibold hover:underline">Plan-Managed NDIS Nursing</Link>.</p>
                  </div>
                  <div className="p-4 bg-surface rounded-xl border border-border">
                    <h3 className="text-navy font-bold text-base">3. Support at Home &amp; Home Care Packages (0% Clinical Co-Pay)</h3>
                    <p className="text-body text-sm mt-1">Approved clinical nursing and, from 1 October 2026, approved personal care have no participant contribution when covered by the participant’s Support at Home plan and available funding. Your registered provider must arrange eligible care in writing; private visits are billed separately. See <Link href="/support-at-home/plan-managed" className="text-teal-text font-semibold hover:underline">Support at Home nursing options</Link>.</p>
                  </div>
                  <div className="p-4 bg-surface rounded-xl border border-border">
                    <h3 className="text-navy font-bold text-base">4. Scheduled 7-Day Visits &amp; Extended Care Blocks</h3>
                    <p className="text-body text-sm mt-1">Single clinical visits, multi-hour daytime blocks, and pre-scheduled weekend or evening shifts across Perth — with a written quote prior to commencement. <Link href="/after-hours-nursing-perth" className="text-teal-text font-semibold hover:underline">Explore after-hours and overnight nursing arrangements</Link>.</p>
                  </div>
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-6 pt-6">
                <h2 className="text-navy text-2xl font-bold">Frequently Asked Questions About Rates</h2>
                <div className="space-y-4">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="bg-surface p-6 rounded-xl border border-border space-y-2">
                      <h3 className="text-navy font-bold text-lg">{faq.question}</h3>
                      <p className="text-body text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 bg-surface p-6 rounded-2xl border border-border shadow-sm space-y-6">
                <div className="space-y-2">
                  <h3 className="text-navy text-xl font-bold">Request a Custom Care Quote</h3>
                  <p className="text-body text-sm">
                    Contact us for a detailed fee assessment tailored to your clinical requirements.
                  </p>
                </div>
                <ContactForm defaultService="Pricing Quote" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustCredibilityStrip />

      <CTASection />
    </>
  )
}
