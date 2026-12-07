import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { HeartHandshake, ShieldCheck, Home, Car, CheckCircle, ArrowRight } from 'lucide-react'
import { getFundedPagesByHub } from '@/lib/funded-pages'
import { AGED_CARE_REGISTRATION } from '@/lib/registration'

export const metadata: Metadata = {
  title: {
    absolute: 'Support at Home Perth | $0 Clinical Co-Pay & Bridging RN WA | Care N Cure',
  },
  description:
    'Clinical nursing under Support at Home attracts 0% participant contribution. Care N Cure delivers RN care as an associated provider (e.g. Trilogy Care) & offers $110–$160/hr private bridging (vs $180–$225/hr WA median) while waiting. Call 1300 919 663.',
  keywords: [
    'support at home perth',
    'support at home nursing wa',
    'government-funded home care services',
    'best home care package providers perth',
    'switch home care package provider perth',
    'support at home clinical care contribution',
    'support at home waitlist bridging perth',
    'trilogy care nursing partner perth',
  ],
  alternates: { canonical: 'https://carencure.com.au/support-at-home' },
}


const faqs = [
  {
    question: "Is Support at Home the same as a Home Care Package?",
    answer: "Support at Home is the newer government program that has replaced Home Care Packages for new participants. If you already have an existing Home Care Package, your current arrangement continues — we manage both.",
  },
  {
    question: "Do I need an assessment to access Support at Home funding?",
    answer: "Yes, through My Aged Care. We can guide you through this process at no cost, or support you if you're already assessed and looking for a new provider.",
  },
  {
    question: "Is Care N Cure a registered Support at Home provider?",
    answer: `No. We deliver nursing and nurse-led care as an associated provider (subcontractor) through your registered Support at Home provider — for example ${AGED_CARE_REGISTRATION.partnerExample} — or privately. Your registered provider holds your agreement and budget; we provide a dedicated Registered Nurse.`,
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
    answer: "Once your funding is confirmed, we can typically begin within 24–48 hours.",
  },
  {
    question: "How do I switch Home Care Package / Support at Home providers to use Care N Cure nursing?",
    answer: `Switching providers in Perth carries zero exit fees under Australian Government rules. You can call 1300 919 663 and we will guide your family through choosing a low-admin self-managed or partner provider (such as ${AGED_CARE_REGISTRATION.partnerExample}) so your quarterly clinical nursing allocation delivers maximum RN hours with 0% clinical co-payment.`,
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
        title="Support at Home"
        subtitle="Respectful, high-quality daily support to help you live independently and safely in your own home."
        breadcrumbItems={[
          { name: 'Services', href: '/#services' },
          { name: 'Support at Home', href: '/support-at-home' },
        ]}
        label="In-Home Daily Support"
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
                  This is where Care N Cure helps: through your registered provider, we add a dedicated Registered Nurse who checks in, monitors changes in health, and flags concerns before they become hospital visits. We are not a registered Support at Home provider ourselves — we work as an associated provider for registered providers such as {AGED_CARE_REGISTRATION.partnerExample}, or privately. We provide clinical guidance and home care visits throughout the metropolitan area, including <Link href="/locations/canning-vale" className="text-teal-text hover:underline font-semibold">Canning Vale</Link> and <Link href="/locations/gosnells" className="text-teal-text hover:underline font-semibold">Gosnells</Link>.
                </p>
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

              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">Perth Nursing Rates &amp; Support at Home Comparison</h3>
                <p className="text-body text-sm leading-relaxed">
                  Under Support at Home, clinical supports such as Registered Nursing attract <strong>0% participant co-payment</strong>. If you are still waiting for your My Aged Care budget or combining funded hours with private visits, Care N Cure keeps private RN pricing transparent and well below typical Perth corporate home-care RN rates:
                </p>
                <div className="overflow-x-auto rounded-2xl border border-border">
                  <table className="w-full min-w-[540px] text-left text-sm">
                    <thead>
                      <tr className="bg-navy text-white">
                        <th className="p-3.5 font-bold">Funding / Service Option</th>
                        <th className="p-3.5 font-bold text-teal-accent">Care N Cure</th>
                        <th className="p-3.5 font-bold text-slate-300">Typical Perth Metro Providers</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-white">
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Support at Home Clinical Nursing Co-Payment</td>
                        <td className="p-3.5 text-navy bg-teal-50/40 font-medium">$0 client contribution (0% clinical rate)</td>
                        <td className="p-3.5 text-slate-600">0% clinical rate, often with admin/coordination markups</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Private Bridging Weekday RN Rate</td>
                        <td className="p-3.5 text-navy bg-teal-50/40 font-medium">$110 – $160 / hr (no lock-in)</td>
                        <td className="p-3.5 text-slate-600">$180 – $225 / hr typical WA provider range</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Metro Travel Surcharge</td>
                        <td className="p-3.5 text-navy bg-teal-50/40 font-medium">$0 within 50km of Gosnells HQ</td>
                        <td className="p-3.5 text-slate-600">Per-km or travel-time charges common</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-navy">Start Timeframe (Urgent / Waitlist)</td>
                        <td className="p-3.5 text-navy bg-teal-50/40 font-medium">24 – 48 hours; keep same RN once funded</td>
                        <td className="p-3.5 text-slate-600">2 – 3+ week intake waitlists; rotating rosters</td>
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
        <div className="section-container max-w-4xl">
          <h2 className="text-navy font-bold text-xl mb-6">Related Nursing Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Companion Care', href: '/companion-care' },
              { label: 'Mobility Support', href: '/mobility-support' },
              { label: 'Private Nursing', href: '/private-nursing' },
              { label: 'Home Care Packages', href: '/homecare-packages' },
              { label: 'Free Support at Home Family Guide', href: '/support-at-home-guide' },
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
      </section>

      <CTASection
        title="Start with a free in-home consultation."
        description="Speak directly with our founder Jinu to review your daily routine and design a comfortable support schedule."
        secondaryLink={{ text: 'Contact Us Now', href: '/contact' }}
      />
    </>
  )
}
