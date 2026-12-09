import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import { QuickCallbackStrip } from '@/components/sections/quick-callback-strip'
import { ClipboardCheck, Heart, Shield, RefreshCw, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: {
    absolute: 'Post Hospital Nursing Care Perth | ★5.0 · RN Discharge',
  },
  description: 'Post-hospital nursing care at home in Perth from AHPRA Registered Nurses. Hospital-to-home transitions, sterile wound care, medication checks, Support at Home ($0 clinical co-pay), NDIS & private nursing. Call 1300 919 663.',
  keywords: [
    'post hospital nursing care perth',
    'post hospital care perth',
    'hospital discharge nursing perth',
    'registered nurse home visit perth',
  ],
  alternates: { canonical: 'https://carencure.com.au/post-hospital-care' },
}


const faqs = [
  {
    question: 'How soon can post-hospital care start?',
    answer: 'We accept referrals from hospital discharge planners, social workers, and families across Perth, scheduling initial in-home clinical assessments within 24 to 48 hours of return home.',
  },
  {
    question: 'Do you manage medication changes after hospital discharge?',
    answer: 'Yes. Our registered nurses perform medication reconciliation against your hospital discharge summary and existing home medications, helping prevent duplicate dosing or missed prescriptions.',
  },
  {
    question: 'Can you communicate with my GP or surgeon?',
    answer: 'Yes. With your consent, we share clinical updates and observations directly with your treating GP or surgical team, ensuring joined-up continuity of care.',
  },
]

export default function PostHospitalCare() {
  return (
    <>
      <ServicePageSchema
        serviceName="Post Hospital Care Perth | Discharge Nursing Support | Care N Cure"
        description="Smooth hospital-to-home transitions with dedicated nurse coordinators. Discharge planning, medication checks & follow-up care across Perth. Call 1300 919 663."
        url="/post-hospital-care"
        procedureType="Post-Hospital Care"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Services', item: 'https://carencure.com.au/services' },
          { name: 'Post-Hospital Care', item: 'https://carencure.com.au/post-hospital-care' },
        ]}
      />


      <PageHeader
        title="Post-Hospital Recovery Care"
        subtitle="Transition safely from hospital back to the comfort of your Perth home."
        breadcrumbItems={[
          { name: 'Services', href: '/#services' },
          { name: 'Post-Hospital Care', href: '/post-hospital-care' },
        ]}
        label="Clinical Transition Care"
      />

      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="section-label mb-2">Safe Discharges</p>
                <h2 className="text-navy text-3xl font-bold">Supporting safe recovery through qualified clinical oversight</h2>
                <div className="section-divider" />
                <div className="bg-teal-50/70 p-5 rounded-2xl border border-teal-200/70 mt-6 mb-4">
                  <p className="text-navy font-semibold text-base leading-relaxed">
                    Care N Cure accepts referrals from hospital discharge planners, doctors, GPs and allied-health professionals across Perth, subject to client suitability, consent and service availability.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/80 mb-6">
                  <p className="text-xs text-amber-900 leading-relaxed">
                    <strong>Medical Notice:</strong> We are not an emergency service. For urgent or life-threatening concerns, call <strong>000</strong>.
                  </p>
                </div>
                <p className="text-body text-base leading-relaxed mt-4">
                  The first days after leaving hospital require close attention. Having a dedicated Registered Nurse to manage sterile wound dressings, verify medication regimens, and monitor recovery parameters at home provides reassurance and clinical continuity during this critical transition.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="text-navy text-2xl font-bold">Our Post-Hospital Clinical Support</h3>
                <p className="text-body">
                  Whether recovering from major orthopaedic surgery, cardiac procedures, or general medical admissions, we provide a dedicated, consistent Registered Nurse to support your recovery.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                  <div className="card-base p-5 flex gap-4">
                    <ClipboardCheck className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Medication Reconciliation</h4>
                      <p className="text-body text-sm">Reviewing hospital discharge medications against your existing home medications to prevent dangerous interactions.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <Heart className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Vital Signs Monitoring</h4>
                      <p className="text-body text-sm">Tracking temperature, blood pressure, heart rate, blood sugar, and oxygen levels to catch complications early.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <Shield className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Surgical Wound Management</h4>
                      <p className="text-body text-sm">Professional dressing changes, drain management, and active monitoring for any signs of wound infection.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <RefreshCw className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">GP & Specialist Handovers</h4>
                      <p className="text-body text-sm">Documenting recovery progress and coordinating with your general practitioner and surgeons.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface p-6 rounded-2xl border border-border">
                <h3 className="text-navy text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-accent" />
                  What to expect on your first visit
                </h3>
                <ul className="space-y-3 text-body text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Full clinical assessment:</strong> Thorough physical assessment and vitals check.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Environment safety review:</strong> Assessing mobility hazards to prevent falls at home.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Discharge plan review:</strong> Ensuring all instructions from the hospital are carefully implemented.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Ongoing plan:</strong> Scheduling regular nurse visits matched to your surgical guidelines.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Sidebar Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <ContactForm
                  title="Enquire About Post-Hospital Care"
                  subtitle="Fill in your details below and a registered nurse will call you back to discuss your recovery plan."
                  defaultService="Post-Hospital Recovery Care"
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
              { label: 'Private Nursing', href: '/private-nursing' },
              { label: 'Wound Care Services', href: '/wound-care' },
              { label: 'Medication Management', href: '/medication-management' },
              { label: 'Clinical Nursing Care', href: '/registered-nurses-clinical-care-services' },
              { label: 'Home Care Packages', href: '/homecare-packages' },
              { label: 'Support at Home Clinical Care', href: '/support-at-home/clinical-nursing' },
              { label: 'Hospital Discharge Referrals', href: '/hospital-discharge-care-perth' },
              { label: 'All Perth Service Suburbs', href: '/locations' },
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

      <TrustCredibilityStrip />

      <QuickCallbackStrip
        defaultNeed="Post-Hospital Recovery"
        heading="Plan Post-Hospital Nursing Care Before Discharge"
        subheading="Speak directly with a Registered Nurse coordinator for 24–48h Perth home recovery via Support at Home, NDIS, or private care."
      />

      <CTASection
        title="Discharged soon? Plan ahead today."
        description="Secure your nurse before discharge. We speak directly with hospital discharge teams to ensure everything is ready when you arrive home."
        secondaryLink={{ text: 'Contact Us Now', href: '/contact' }}
      />
    </>
  )
}
