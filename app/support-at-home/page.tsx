import type { Metadata } from 'next'
import Link from 'next/link'
import { buildSocialMeta } from '@/lib/seo'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import { HeartHandshake, ShieldCheck, Home, Car, CheckCircle, ArrowRight } from 'lucide-react'
import { getFundedPagesByHub } from '@/lib/funded-pages'

export const metadata: Metadata = {
  title: {
    absolute: 'Support at Home Nursing in Perth | Care N Cure',
  },
  description:
    'Ask about nursing at home in Perth, private visits and how a registered Support at Home provider can arrange approved clinical care. Call 1300 919 663.',
  keywords: [
    'support at home perth',
    'support at home nursing perth',
    'support at home clinical care perth',
    'support at home registered nurse',
    'support at home nursing services',
    'support at home provider perth',
    'support at home harrisdale',
    'support at home gosnells',
    'support at home southern river',
  ],
  alternates: { canonical: 'https://carencure.com.au/support-at-home' },
  ...buildSocialMeta({
    title: 'Support at Home Nursing in Perth | Care N Cure',
    description:
      'Ask about nursing at home in Perth, private visits and how a registered Support at Home provider can arrange approved clinical care. Call 1300 919 663.',
    path: '/support-at-home',
  }),
}


const faqs = [
  {
    question: "Is Support at Home the same as a Home Care Package?",
    answer: "Support at Home is the newer government program that has replaced Home Care Packages for new participants. If you previously had a Home Care Package, ask your registered provider about your transitioned budget and services.",
  },
  {
    question: "Do I need an assessment to access Support at Home funding?",
    answer: "Yes, through My Aged Care. We can guide you through this process at no cost, or support you if you're already assessed and looking for a new provider.",
  },
  {
    question: "Is Care N Cure a registered Support at Home provider?",
    answer: 'No. Care N Cure is not registered for Support at Home and does not manage the programme budget. Your registered provider would need to approve the service and agree to a written arrangement before any funded nursing could be delivered. You can also enquire about private visits.',
  },
  {
    question: "What makes Care N Cure's Support at Home nursing different?",
    answer: "Every client gets a dedicated Registered Nurse rather than a rotating roster. Clinical supports such as nursing also have no client contribution under Support at Home.",
  },
  {
    question: "Can I use Support at Home funding alongside private nursing?",
    answer: "Yes — many families combine funded support at home with privately-paid nursing visits for extra clinical needs. We help you work out the right mix.",
  },
  {
    question: "How quickly can Support at Home begin?",
    answer: "Ask your registered provider to confirm any approved nursing arrangement. Visit timing depends on the suburb, care needs and nurse availability.",
  },
  {
    question: "Does Support at Home include the My Aged Care End-of-Life Pathway and respite?",
    answer: "Yes — Support at Home includes clinical nursing, restorative care, carer respite, and the End-of-Life Pathway for eligible participants. Because Care N Cure is not a registered Support at Home provider, ask your registered provider to approve and arrange Care N Cure clinical or palliative nursing in writing, or enquire about private visits starting $80*.",
  },
  {
    question: "Can Care N Cure arrange overnight or after-hours aged care respite at home?",
    answer: "Phone enquiries and nursing support are available 24/7 on 1300 919 663. Scheduled daytime, after-hours, and overnight bedside nursing or respite visits across Greater Perth are available by arrangement subject to clinician availability and upfront written quotes.",
  },
  {
    question: "How do I switch Home Care Package / Support at Home providers to use Care N Cure nursing?",
    answer: 'Speak with your current registered provider first about nursing options and your service agreement. If you are considering a change, My Aged Care explains how to choose or switch providers.',
  },
]

export default function SupportAtHome() {
  return (
    <>
      <ServicePageSchema
        serviceName="Support at Home Perth | Home Care Assistance | Care N Cure"
        description="Nurse-led companion and domestic care under clinical oversight. Personal care, social support & daily living assistance in Perth. AHPRA-registered nurses."
        url="/support-at-home"
        procedureType="Home Support"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Services', item: 'https://carencure.com.au/services' },
          { name: 'Support at Home', item: 'https://carencure.com.au/support-at-home' },
        ]}
      />


      <PageHeader
        title="Support at Home Nursing & Clinical Care Perth"
        subtitle="Explore home nursing in Perth, the role of a registered Support at Home provider, and private visits while you arrange care."
        breadcrumbItems={[
          { name: 'Services', href: '/#services' },
          { name: 'Support at Home', href: '/support-at-home' },
        ]}
        label="Support at Home Nursing Services"
      />

      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="section-label mb-2">Daily Assistance</p>
                <h2 className="text-navy text-3xl font-bold">Helping you live comfortably and independently</h2>
                <div className="section-divider" />
                <p className="text-body text-lg leading-relaxed mt-4">
                  Remaining in your own home as you age should not mean struggling with daily tasks or feeling isolated. If you need a professional <strong>nurse for home</strong> care or general daily support, our services are designed to assist you with the practical aspects of daily life while ensuring your health is monitored by qualified nursing professionals.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">What Does &ldquo;Support at Home&rdquo; Actually Mean?</h3>
                <p className="text-body leading-relaxed">
                  Support at Home is the Australian Government's home care program (replacing the old <Link href="/homecare-packages" className="text-teal-text hover:underline font-semibold">Home Care Packages</Link> system) for older Australians who want to stay independent at home rather than move into residential aged care. It funds a mix of personal care, domestic assistance, social support, and — where Care N Cure is involved — nurse-led clinical oversight on top of the everyday support.
                </p>
                <p className="text-body leading-relaxed">
                  Care N Cure is not a registered Support at Home provider. Your registered provider remains responsible for your care agreement and funding. Ask them whether they can engage an external nursing team under an approved written arrangement, or ask us about private visits. View local coverage for <Link href="/locations/canning-vale" className="text-teal-text hover:underline font-semibold">Canning Vale</Link> and <Link href="/locations/gosnells" className="text-teal-text hover:underline font-semibold">Gosnells</Link>.
                </p>
                <Link href="/funded-care#hcp" className="inline-block font-semibold text-teal-text underline">See how to arrange Support at Home funding and nursing</Link>
                <div className="bg-surface p-6 rounded-2xl border border-border">
                  <p className="text-navy font-bold mb-2">Support at Home typically covers:</p>
                  <ul className="space-y-3 text-body text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-teal-accent font-bold">•</span>
                      <span>Personal care (showering, dressing, grooming)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-accent font-bold">•</span>
                      <span>Domestic assistance (cleaning, laundry, meal prep)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-accent font-bold">•</span>
                      <span><Link href="/companion-care" className="text-teal-text hover:underline font-semibold">Social support and companionship</Link></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-accent font-bold">•</span>
                      <span>Transport to appointments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-accent font-bold">•</span>
                      <span>Nursing oversight and clinical check-ins (with Care N Cure&apos;s <Link href="/medication-management" className="text-teal-text hover:underline font-semibold">medication & health monitoring</Link> services)</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-navy text-2xl font-bold">Our Home Support Services</h3>
                <p className="text-body">
                  We match you with consistent, caring support workers, and our Registered Nurse coordinators supervise your care plan to ensure your peace of mind.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                  <div className="card-base p-5 flex gap-4">
                    <HeartHandshake className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Personal Care</h4>
                      <p className="text-body text-sm">Compassionate assistance with showering, dressing, grooming, and personal hygiene with absolute dignity.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <Home className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Domestic Assistance</h4>
                      <p className="text-body text-sm">Light housekeeping, changing bed linens, laundry, and cooking nutritious, delicious meals.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <Car className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Transport & Outings</h4>
                      <p className="text-body text-sm">Safe travel to general practitioner appointments, local pharmacies, supermarkets, and social gatherings.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <ShieldCheck className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Respite Support</h4>
                      <p className="text-body text-sm">Giving primary family members and carers a regular break, knowing their loved one is in safe hands.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comprehensive Clinical, Respite & End-of-Life Pathway Scope */}
              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">
                  Support at Home Clinical Nursing, Respite &amp; End-of-Life Pathway Support
                </h3>
                <p className="text-body text-sm leading-relaxed">
                  Whether arranged through your registered Support at Home provider (where clinical care attracts <strong>0% client contribution</strong>) or accessed privately while awaiting approvals, Care N Cure Registered Nurses deliver thorough clinical and aged-care support across Greater Perth:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-surface p-5 rounded-2xl border border-border space-y-2.5">
                    <h4 className="text-navy font-bold text-base">Clinical Nursing &amp; Symptom Oversight</h4>
                    <ul className="space-y-2 text-body text-xs leading-relaxed">
                      <li>• Wound care, pressure injury care, skin integrity checks &amp; repositioning</li>
                      <li>• Urinary catheter monitoring, flushing &amp; aseptic replacement where clinically appropriate</li>
                      <li>• Pain assessment, clinical deterioration monitoring &amp; prompt escalation to your GP or palliative team</li>
                      <li>• Authorised medication administration (oral, subcutaneous, transdermal &amp; PRN orders) with prescribing-clinician liaison</li>
                      <li>• Support to reduce avoidable emergency department trips when safe and consistent with the person&apos;s wishes</li>
                    </ul>
                  </div>
                  <div className="bg-surface p-5 rounded-2xl border border-border space-y-2.5">
                    <h4 className="text-navy font-bold text-base">Personal Care, Respite &amp; End-of-Life Pathway</h4>
                    <ul className="space-y-2 text-body text-xs leading-relaxed">
                      <li>• Dignified showering, dressing, grooming, continence support &amp; bed bathing</li>
                      <li>• Safe mobility, transfers, repositioning &amp; manual handling at home</li>
                      <li>• Flexible daytime, after-hours &amp; overnight respite care by arrangement so family carers can rest</li>
                      <li>• Coordination awareness for hospital beds, pressure-relieving mattresses, lifters, commodes &amp; mobility aids</li>
                      <li>• Family education, caregiver-fatigue support &amp; clinical care compatible with My Aged Care End-of-Life Pathway goals (via registered provider approval or private care)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">Private Fees and Support at Home Contributions</h3>
                <p className="text-body text-sm leading-relaxed">
                  Under Support at Home, clinical supports such as Registered Nursing attract <strong>0% participant co-payment</strong>. That applies to approved clinical services arranged through your registered provider, not to private visits. Ask for a written quote and availability before booking.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-border">
                  <table className="w-full min-w-[540px] text-left text-sm">
                    <thead>
                      <tr className="bg-navy text-white">
                        <th className="p-3.5 font-bold">Funding / Service Option</th>
                        <th className="p-3.5 font-bold text-teal-accent">Care N Cure</th>
                        <th className="p-3.5 font-bold text-slate-300">What to check</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-white">
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Support at Home Clinical Nursing Co-Payment</td>
                        <td className="p-3.5 text-navy bg-teal-50/40 font-medium">Only if approved and arranged by your registered provider</td>
                        <td className="p-3.5 text-slate-600">Ask your registered provider what your plan covers</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Private Bridging Weekday RN Rate</td>
                        <td className="p-3.5 text-navy bg-teal-50/40 font-medium">Ask about weekday rates and minimum visit charges</td>
                        <td className="p-3.5 text-slate-600">Request a written quote</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Metro Travel Surcharge</td>
                        <td className="p-3.5 text-navy bg-teal-50/40 font-medium">Check your suburb and quote</td>
                        <td className="p-3.5 text-slate-600">Confirm whether travel is included</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Start Timeframe (Urgent / Waitlist)</td>
                        <td className="p-3.5 text-navy bg-teal-50/40 font-medium">Depends on availability and your care needs</td>
                        <td className="p-3.5 text-slate-600">Ask for the next available visit</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">Support at Home Guides</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {getFundedPagesByHub('sah').map((p) => (
                    <Link
                      key={p.slug}
                      href={`/support-at-home/${p.slug}`}
                      className="card-base p-4 flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal-accent transition-colors"
                    >
                      <ArrowRight className="w-4 h-4 text-teal-accent shrink-0" />
                      {p.metaTitle.split(' | ')[0]}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-surface p-6 rounded-2xl border border-border">
                <h3 className="text-navy text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-accent" />
                  What makes our support at home different?
                </h3>
                <ul className="space-y-3 text-body text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Nurse-managed care:</strong> Every support plan is designed and regularly reviewed by a Registered Nurse, not just an administrator.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Familiar faces:</strong> We prioritize roster consistency, ensuring you see the same familiar staff members every week.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Clinical backing:</strong> If your health needs change, our nursing team can step in immediately to adjust care or coordinate with your doctor.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Sidebar Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <ContactForm
                  title="Enquire About Home Support"
                  subtitle="Provide your contact details below. A coordinator will call you back to discuss how we can support you at home."
                  defaultService="Support at home"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="section-py bg-surface border-t border-border">
        <div className="section-container max-w-3xl">
          <div className="text-center mb-8">
            <h2 className="text-navy font-bold">Frequently Asked Questions</h2>
            <div className="section-divider mx-auto" />
          </div>
          <div className="card-base p-6 divide-y divide-border">
            {faqs.map((faq, index) => (
              <div key={index} className="py-4 first:pt-0 last:pb-0">
                <h4 className="text-navy font-bold mb-2">{faq.question}</h4>
                <p className="text-body text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-py bg-white border-t border-border">
        <div className="section-container max-w-4xl space-y-10">
          <div>
            <h2 className="text-navy font-bold text-xl mb-4">Related Nursing Services &amp; Support at Home Links</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Wound Care at Home Perth', href: '/wound-care' },
                { label: 'Medication Management', href: '/medication-management' },
                { label: 'Post-Hospital Care Perth', href: '/post-hospital-care' },
                { label: 'Private Nursing Perth', href: '/private-nursing' },
                { label: 'Support at Home Clinical Care', href: '/support-at-home/clinical-nursing' },
                { label: 'Plan & Partner-Managed Care', href: '/support-at-home/plan-managed' },
                { label: 'Associated Provider Nursing', href: '/support-at-home/self-managed' },
                { label: 'Support at Home 2027 Guide', href: '/support-at-home-guide' },
                { label: 'Hospital Discharge Nursing', href: '/hospital-discharge-care-perth' },
              ].map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="card-base p-4 text-sm font-semibold text-navy hover:text-teal-accent flex items-center gap-2 transition-colors"
                >
                  <span className="text-teal-accent">→</span>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-navy font-bold text-lg mb-3">
              Priority Support at Home Corridor (Gosnells HQ &amp; South-East Perth)
            </h3>
            <p className="text-body text-sm mb-4">
              Browse local home nursing pages, then confirm your postcode and visit availability with our team:
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Support at Home Gosnells', href: '/locations/gosnells' },
                { label: 'Support at Home Harrisdale', href: '/locations/harrisdale' },
                { label: 'Home Nursing Canning Vale', href: '/locations/canning-vale' },
                { label: 'Registered Nurse Piara Waters', href: '/locations/piara-waters' },
                { label: 'Support at Home Southern River', href: '/locations/southern-river' },
                { label: 'Aged Care Nursing Armadale', href: '/locations/armadale' },
                { label: 'Home Nursing Byford', href: '/locations/byford' },
                { label: 'All 52+ Perth Locations', href: '/locations' },
              ].map((loc) => (
                <Link
                  key={loc.href}
                  href={loc.href}
                  className="px-3.5 py-2 rounded-full bg-surface border border-border text-xs font-semibold text-navy hover:border-teal-accent hover:text-teal-text transition-colors"
                >
                  {loc.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TrustCredibilityStrip />

      <CTASection
        title="Start with a free in-home consultation."
        description="Speak directly with our founder Jinu to review your daily routine and design a comfortable support schedule."
        secondaryLink={{ text: 'Contact Us Now', href: '/contact' }}
      />
    </>
  )
}
