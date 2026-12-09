import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import { QuickCallbackStrip } from '@/components/sections/quick-callback-strip'
import { Bandage, ShieldAlert, Award, Stethoscope, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: {
    absolute: 'In-Home Wound Care Perth | Skip the Wound Clinic',
  },
  description:
    'Benefits of private wound care at home vs Perth wound clinics: zero painful travel, lower infection risk & same AHPRA RN every visit. Stitches removal & ulcers from $110/hr ($0 travel). Call 1300 919 663.',
  keywords: [
    'wound care nurse perth',
    'wound dressing near me',
    'removal of stitches perth',
    'wound dressing at home perth',
    'in home wound care perth',
    'wound care perth',
    'wound care nurse at home perth',
    'wound dressing nurse perth',
    'mobile wound dressing perth',
    'stitch removal at home perth',
    'staple removal at home perth',
    'wound management perth',
    'diabetic wound care perth',
    'sterile wound care perth',
    'post surgical wound care perth',
  ],
  alternates: { canonical: 'https://carencure.com.au/wound-care' },
  openGraph: {
    title: 'Wound Care Nurse Perth | In-Home Wound Dressing & Stitch Removal | Care N Cure',
    description:
      'AHPRA Registered Nurses for sterile wound dressing changes, removal of stitches & staples, diabetic ulcer care & pressure injury management at home across Perth. $0 travel within 50km.',
    url: 'https://carencure.com.au/wound-care',
    type: 'website',
    siteName: 'Care N Cure Nursing Care Services',
    locale: 'en_AU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wound Care Nurse Perth | In-Home Wound Dressing | Care N Cure',
    description: 'AHPRA Registered Nurses for sterile wound dressing, stitch removal & wound management at home across Perth from $110/hr.',
  },
}


const faqs = [
  {
    question: 'Can you remove surgical stitches or staples at home in Perth?',
    answer: 'Yes. Our AHPRA-registered nurses carry sterile single-use suture cutters, staple removers, and antiseptic prep. With your surgeon or GP discharge order, we assess incision healing, gently remove sutures or staples at your bedside, and apply protective dressings without requiring a stressful clinic trip.',
  },
  {
    question: 'What are the benefits of in-home wound care vs an outpatient wound clinic?',
    answer: 'In-home wound care minimizes painful travel, avoids crowded hospital waiting rooms where infection risks are elevated, and allows assessment in your own clean home environment. Furthermore, having a dedicated Registered Nurse evaluate your wound sequentially ensures subtle healing changes or early infections are caught promptly.',
  },
  {
    question: 'How often does a wound dressing need changing?',
    answer: 'This depends entirely on the wound type, the level of exudate (discharge), and the surgeon or nurse specialist&apos;s recommendations. It can range from daily changes to once or twice a week. We establish a clear plan during our first visit.',
  },
  {
    question: 'How do you prevent wound infections?',
    answer: 'We strictly practice aseptic technique (sterile conditions) during every dressing change. Our registered nurses assess for early systemic and local infection signs, such as increased redness, swelling, warmth, pain, or fever, and escalate to your GP/surgeon immediately if required.',
  },
  {
    question: 'Can you care for complex diabetic ulcers or surgical drains?',
    answer: 'Yes. Our founder Jinu and nurse coordinators are highly experienced clinical nurses with hospital backgrounds. We are fully trained in complex wound therapies including compression therapy, diabetic foot ulcer management, skin tear repair, and surgical drain monitoring.',
  },
]

export default function WoundCare() {
  return (
    <>
      <ServicePageSchema
        serviceName="In-Home Wound Care Perth | Wound Dressing & Stitches Removal"
        description="AHPRA Registered Nurses providing sterile home wound care across Perth. Surgical dressings, stitch & staple removal, diabetic ulcers & pressure injury care. Call 1300 919 663."
        url="/wound-care"
        procedureType="Wound Care"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Services', item: 'https://carencure.com.au/services' },
          { name: 'Wound Care', item: 'https://carencure.com.au/wound-care' },
        ]}
      />


      <PageHeader
        title="Wound Care & Dressing at Home"
        subtitle="Sterile, professional wound management, staple removal, and ulcer therapy in the comfort of your home."
        breadcrumbItems={[
          { name: 'Services', href: '/#services' },
          { name: 'Wound Care', href: '/wound-care' },
        ]}
        label="Clinical Wound Care"
      />

      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="section-label mb-2">Sterile Technique</p>
                <h2 className="text-navy text-3xl font-bold">Expert dressing management under aseptic clinical technique</h2>
                <div className="section-divider" />
                <p className="text-body text-lg leading-relaxed mt-4">
                  Proper dressing management is essential for surgical recovery and chronic wound care. Our Registered Nurses follow strict aseptic techniques and clinically-appropriate dressings to support clean, safe healing and identify signs of complications early.
                </p>
              </div>

              {/* H2: Removal of Stitches & Surgical Staples at Home */}
              <div className="bg-teal-subtle/40 p-6 rounded-2xl border border-teal-border space-y-3">
                <h3 className="text-navy text-xl font-bold flex items-center gap-2">
                  <Bandage className="w-5 h-5 text-teal-accent" />
                  Removal of Stitches & Surgical Staples at Home
                </h3>
                <p className="text-body text-sm leading-relaxed">
                  Traveling to a clinic with fresh surgical wounds can be uncomfortable, painful, and risky for post-operative patients. Care N Cure provides bedside <strong>removal of stitches (sutures) and surgical clips/staples</strong> across Perth. Our Registered Nurses thoroughly inspect the wound closure line, test wound tensile strength, apply sterile antiseptic prep, and gently remove closures as ordered by your surgeon.
                </p>
              </div>

              {/* H2: Benefits of In-Home Wound Care vs Outpatient Clinics */}
              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">Benefits of In-Home Wound Care vs Outpatient Clinics</h3>
                <p className="text-body text-sm leading-relaxed">
                  Families searching for private wound care clinics often find that mobile in-home nursing provides distinct clinical and personal benefits:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-surface rounded-xl border border-border">
                    <h4 className="font-bold text-navy text-sm mb-1">Lower Infection Exposure</h4>
                    <p className="text-xs text-body">Avoid exposure to hospital-acquired resistant bacteria in crowded outpatient waiting rooms.</p>
                  </div>
                  <div className="p-4 bg-surface rounded-xl border border-border">
                    <h4 className="font-bold text-navy text-sm mb-1">Zero Painful Travel</h4>
                    <p className="text-xs text-body">No uncomfortable car transfers, wheelchair loading, or parking hassles while recovering.</p>
                  </div>
                  <div className="p-4 bg-surface rounded-xl border border-border">
                    <h4 className="font-bold text-navy text-sm mb-1">Clinical Continuity</h4>
                    <p className="text-xs text-body">The same dedicated Registered Nurse tracks wound healing and photographs progress at each visit.</p>
                  </div>
                  <div className="p-4 bg-surface rounded-xl border border-border">
                    <h4 className="font-bold text-navy text-sm mb-1">Doctor Collaboration</h4>
                    <p className="text-xs text-body">Direct progress updates and clinical photographic reports provided to your GP or surgeon.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-navy text-2xl font-bold">Our Wound Management Expertise</h3>
                <p className="text-body">
                  We handle everything from simple post-operative sutures and skin tears to complex, slow-healing chronic ulcers, ensuring optimal moisture and protection for the tissues.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                  <div className="card-base p-5 flex gap-4">
                    <Bandage className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Post-Surgical Dressing</h4>
                      <p className="text-body text-sm">Safe removal of staples/sutures, drain management, and replacing waterproof or absorbent surgical dressings.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <ShieldAlert className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Infection Vigilance</h4>
                      <p className="text-body text-sm">Active clinical tracking for cellulitis, exudate changes, local inflammation, and body temperature spikes.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <Award className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Chronic Ulcer Care</h4>
                      <p className="text-body text-sm">Aesthetic dressing and compression management for venous stasis ulcers, pressure injuries, and diabetic wounds.</p>
                    </div>
                  </div>

                  <div className="card-base p-5 flex gap-4">
                    <Stethoscope className="w-8 h-8 text-teal-accent flex-shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold mb-1">Skin Tear Management</h4>
                      <p className="text-body text-sm">Gentle cleansing, approximating skin flaps, and applying non-adherent protective dressings on fragile elderly skin.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface p-6 rounded-2xl border border-border">
                <h3 className="text-navy text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-teal-accent" />
                  How we support safe wound healing
                </h3>
                <ul className="space-y-3 text-body text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Accurate documentation:</strong> We take sequential measurements and photograph progress to keep doctors fully updated.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Premium wound products:</strong> Using advanced dressings (hydrocolloids, alginates, foams) rather than generic cotton pads.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-accent font-bold">•</span>
                    <span><strong>Nutritional oversight:</strong> Advising on protein and fluid targets required for healthy tissue synthesis.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Sidebar Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <ContactForm
                  title="Enquire About Wound Care"
                  subtitle="Please fill out the form below. A registered nurse will contact you to discuss your wound care needs."
                  defaultService="Wound Care at Home"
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
              { label: 'Support at Home Clinical Care', href: '/support-at-home/clinical-nursing' },
              { label: 'Private Nursing Perth', href: '/private-nursing' },
              { label: 'Post-Surgical Recovery', href: '/post-hospital-care' },
              { label: 'Medication Management', href: '/medication-management' },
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
        defaultNeed="Wound Care / Stitch Removal"
        heading="Book In-Home Wound Care Without the Clinic Queue"
        subheading="Speak directly with an AHPRA Registered Nurse about surgical dressings, stitch/staple removal, or chronic ulcers — from $110/hr ($0 travel within 50km)."
      />

      <CTASection
        title="Need a wound dressing change? Avoid long hospital queues."
        description="Our registered nurses carry out home visits across all Perth suburbs, saving you painful trips and hours of waiting in medical clinics."
        secondaryLink={{ text: 'Call Us Now', href: '/contact' }}
      />
    </>
  )
}
