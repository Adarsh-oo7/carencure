import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import { QuickCallbackStrip } from '@/components/sections/quick-callback-strip'
import { Pill, ShieldCheck, Heart, FileSpreadsheet, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: {
    absolute: 'Medication Management at Home Perth | ★5.0 · RN Care',
  },
  description:
    'Medication management at home in Perth by AHPRA Registered Nurses from $110/hr ($0 travel within 50km) or 0% co-pay under Support at Home clinical care & NDIS. Call 1300 919 663.',
  keywords: [
    'medication management at home perth',
    'medication nurse perth',
    'in home injections perth',
    'support at home medication management perth',
  ],
  alternates: { canonical: 'https://carencure.com.au/medication-management' },
}


const faqs = [
  {
    question: 'Can your registered nurses administer injections?',
    answer: 'Yes. As Registered Nurses, we are fully licensed to administer all subcutaneous and intramuscular injections including insulin, anticoagulants (blood thinners like Clexane), vitamin B12, osteoporosis injections, and palliative medications.',
  },
  {
    question: 'What is medication reconciliation?',
    answer: 'It is a formal process where we cross-reference your newly issued hospital discharge medication sheet against your previous home medications. This is vital to spot duplicate prescriptions, discontinued drugs, or incorrect doses which frequently occur during hospital handovers.',
  },
  {
    question: 'Do you help set up Webster-packs?',
    answer: 'Yes. We work closely with your local Perth pharmacy and your GP to coordinate the packaging of medications into multi-dose Webster-packs, making daily administration simple and error-free.',
  },
]

export default function MedicationManagement() {
  return (
    <>
      <ServicePageSchema
        serviceName="Medication Management Perth | Home Medication Monitoring | Care N Cure"
        description="Ensure medication safety at home with RN oversight. Medication reconciliation, compliance monitoring & early change detection. Serving all Perth suburbs."
        url="/medication-management"
        procedureType="Medication Management"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Services', item: 'https://carencure.com.au/services' },
          { name: 'Medication Management', item: 'https://carencure.com.au/medication-management' },
        ]}
      />


      <PageHeader
        title="Medication Management"
        subtitle="Safe, accurate medication administration and clinical oversight in your own home."
        breadcrumbItems={[
          { name: 'Services', href: '/#services' },
          { name: 'Medication Management', href: '/medication-management' },
        ]}
        label="Clinical Medication Care"
      />

      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="section-label mb-2">Clinical Oversight</p>
                <h2 className="text-navy text-3xl font-bold">Preventing medication errors through strict professional controls</h2>
                <div className="section-divider" />
                <p className="text-body text-lg leading-relaxed mt-4">
                  Managing complex medication regimens after a hospital stay or when living with a chronic disease can be overwhelming. Double-dosing, missed doses, and dangerous drug-drug interactions are common causes of emergency hospital admissions.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="text-navy text-2xl font-bold">Our Medication Safety Services</h3>
                <p className="text-body">
                  Our Registered Nurses ensure that all medications are managed, recorded, and administered in strict accordance with your doctor&apos;s prescribing instructions.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                  <div className="card-base p-5 flex gap-4">
                    <Pill className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Injections & Clinical Admin</h4>
                      <p className="text-body text-sm">Professional administration of subcutaneous and intramuscular injections, including precise blood glucose/insulin tracking.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <ShieldCheck className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Medication Reconciliation</h4>
                      <p className="text-body text-sm">Complete audit of discharge drugs, identifying discrepancies, obsolete prescriptions, and updating GP records.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <FileSpreadsheet className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Webster-Pack Coordination</h4>
                      <p className="text-body text-sm">Liaising with your GP and local pharmacist to arrange blister packing and home delivery for simple daily compliance.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <Heart className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Side Effect Monitoring</h4>
                      <p className="text-body text-sm">Active assessment for drug adverse reactions, allergies, blood pressure drops, dizziness, and cognitive shifts.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface p-6 rounded-2xl border border-border">
                <h3 className="text-navy text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-accent" />
                  Our Medication Safeguards
                </h3>
                <ul className="space-y-3 text-body text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Accurate charts:</strong> We log every single dose on a professional clinical Medication Administration Record (MAR).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>GP liaison:</strong> Proactive consultation with your doctor to request reviews if symptoms or secondary indicators change.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Education:</strong> Educating the client and their family on why each drug is prescribed and what to monitor.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Sidebar Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <ContactForm
                  title="Enquire About Medication Care"
                  subtitle="Fill out the form below. A registered nurse will call you back to discuss your medication support needs."
                  defaultService="Medication Management"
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
              { label: 'Support at Home Clinical Care', href: '/support-at-home/clinical-nursing' },
              { label: 'Wound Care at Home', href: '/wound-care' },
              { label: 'Post-Hospital Care', href: '/post-hospital-care' },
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
        defaultNeed="Medication / Catheter Care"
        heading="Need Medication Management or Injections at Home?"
        subheading="Speak directly with an AHPRA Registered Nurse about Support at Home (0% clinical co-pay), NDIS or private medication oversight in Perth."
      />

      <CTASection
        title="Concerned about complex new medication schedules?"
        description="Let our registered nurses take the stress away. We perform detailed assessments and monitor compliance safely at home."
        secondaryLink={{ text: 'Enquire Online Today', href: '/contact' }}
      />
    </>
  )
}
