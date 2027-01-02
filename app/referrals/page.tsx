import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema, FAQPageSchema } from '@/components/schema'
import { Stethoscope, Building2, Heart, ClipboardList, Phone, Mail, ArrowRight, Printer } from 'lucide-react'

import { ReferralForm } from '@/components/forms/referral-form'

export const metadata: Metadata = {
  title: {
    absolute: 'GP & Hospital Discharge Nursing Referrals Perth | Care N Cure',
  },
  description:
    'Clinician referral pathway for hospital discharge planners, Perth GPs, and allied health teams. Refer patients for post-surgical wound care & RN home visits. Ask about referral and home assessment availability.',
  keywords: [
    'gp nursing referral perth',
    'hospital discharge nursing referral perth',
    'allied health referral home nursing wa',
    'refer patient in home nursing perth',
  ],
  alternates: { canonical: 'https://carencure.com.au/referrals' },
  openGraph: {
    title: 'GP & Hospital Discharge Nursing Referrals Perth | Care N Cure',
    description:
      'Streamlined clinician referral pathway for Perth hospital discharge teams, GPs & allied health professionals. Ask about referral and home assessment availability.',
    url: 'https://carencure.com.au/referrals',
  },
}


const faqs = [
  {
    question: 'How quickly will Care N Cure respond to a referral?',
    answer:
      'We aim to arrange an initial assessment within 24–48 hours, subject to clinical suitability and availability. Same-day assessments may be available. The initial clinical assessment is free; we review the referral and confirm consent, clinical care requirements, pricing and scheduling before booking nursing visits. For urgent post-discharge enquiries, call 1300 919 663; in a medical emergency, call 000.',
  },
  {
    question: 'What information do you need to process a referral?',
    answer:
      "We need the patient's name, contact number, suburb, reason for referral, and any relevant clinical information (diagnosis, medications, wound type, etc.). A discharge summary or GP letter is helpful but not required to initiate contact.",
  },
  {
    question: 'Can families self-refer without a GP?',
    answer:
      'Yes. Families can contact us directly — no GP referral is required for private nursing services. We conduct our own initial nursing assessment and communicate back to the treating team as appropriate.',
  },
  {
    question: 'Do you accept NDIS, DVA, and Home Care Package referrals?',
    answer:
      'Yes. We accept referrals for private-pay clients, NDIS participants, DVA recipients, and clients with active Home Care Packages (HCP Levels 1–4). Please indicate the funding type in your referral so we can prepare the relevant paperwork.',
  },
]

const referralTypes = [
  {
    id: 'referral-hospital',
    icon: Building2,
    title: 'Hospital Discharge Teams',
    description:
      'We accept referrals from hospital discharge planners, social workers, and clinical teams across Perth. With client consent, we review discharge summaries and coordinate in-home nursing assessment plans as patients return home.',
  },
  {
    id: 'referral-gp',
    icon: Stethoscope,
    title: 'GPs & Specialists',
    description:
      'We accept GP and specialist referrals for post-procedure recovery, wound dressing, medication support and clinical monitoring. With client consent, we coordinate clinical notes and care instructions with the treating team.',
  },
  {
    id: 'referral-family',
    icon: Heart,
    title: 'Family Members',
    description:
      'No GP referral is needed for a private enquiry. Call or email us directly about a loved one. We offer a free initial clinical assessment, subject to availability, and agree any subsequent visit fees in writing. Some procedures require clinician instructions.',
  },
  {
    id: 'referral-allied',
    icon: ClipboardList,
    title: 'Allied Health Professionals',
    description:
      'Physiotherapists, occupational therapists, and social workers can refer clients requiring nursing oversight alongside their existing allied health care. We integrate into your team seamlessly.',
  },
]

export default function ReferralsPage() {
  return (
    <>
      <ServicePageSchema
        serviceName="Healthcare Referrals | Partner With Care N Cure | Perth Nurses"
        description="Refer your patients to Perth's dedicated nurse coordinators. Seamless care transitions, clinical oversight & GP communication. Partner with Care N Cure."
        url="/referrals"
        procedureType="Clinical Referral Coordination"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Referrals', item: 'https://carencure.com.au/referrals' },
        ]}
      />

      <PageHeader
        title="Refer a Patient"
        subtitle="Fast, clinician-to-clinician referrals for in-home nursing care across Perth, WA."
        breadcrumbItems={[{ name: 'Referrals', href: '/referrals' }]}
        label="Healthcare Referrals"
      />

      {/* Intro */}
      <section className="section-py bg-surface">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="section-label mb-2">Referral Process</p>
                <h2 className="text-navy text-3xl font-bold">
                  A nursing practice that speaks your clinical language
                </h2>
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
                  Care N Cure was founded by Jinu, an experienced registered nurse with over a decade of hospital and community nursing experience in Western Australia. We understand what a safe discharge looks like, and we work collaboratively with referring professionals to ensure continuity of care.
                </p>
                <p className="text-body leading-relaxed mt-3">
                  Whether you are a hospital discharge coordinator, a GP, an allied health professional, or a family member seeking care, our intake process is straightforward. We document our clinical observations and communicate back to the treating team.
                </p>
              </div>

              {/* Who Can Refer */}
              <div>
                <h3 className="text-navy text-2xl font-bold mb-6">Who can refer?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {referralTypes.map(({ id, icon: Icon, title, description }) => (
                    <div key={id} id={id} className="card-base p-5 flex gap-4">
                      <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-teal-accent" />
                      </div>
                      <div>
                        <h4 className="text-navy font-bold mb-1">{title}</h4>
                        <p className="text-body text-sm leading-relaxed">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* How to Refer */}
              <div className="bg-surface p-6 rounded-2xl border border-border">
                <h3 className="text-navy text-xl font-bold mb-4">How to make a referral</h3>
                <ol className="space-y-4">
                  {[
                    {
                      step: '1',
                      title: 'Call or email us',
                      detail:
                        "Contact us directly on 1300 919 663 or hello@carencure.com.au with the patient's name, contact details, suburb, and reason for referral.",
                    },
                    {
                      step: '2',
                      title: 'Send clinical information',
                      detail:
                        'Discharge summaries, hospital care plans, or GP letters can be emailed to hello@carencure.com.au or reviewed directly with our nurse during the home visit. Please verify patient or guardian consent before submitting health records.',
                    },
                    {
                      step: '3',
                      title: 'Intake triage & visit scheduling',
                      detail:
                        'Our Registered Nurse Coordinator reviews referrals, confirms consent and care requirements, and discusses the next available assessment with the patient or family.',
                    },
                    {
                      step: '4',
                      title: 'Care begins — you receive a clinical update',
                      detail:
                        'After each visit we document our findings and communicate back to the referring clinician where appropriate. You stay informed.',
                    },
                  ].map(({ step, title, detail }) => (
                    <li key={step} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-teal-accent/10 text-teal-accent font-bold flex items-center justify-center flex-shrink-0 text-sm">
                        {step}
                      </div>
                      <div>
                        <p className="text-navy font-semibold text-sm">{title}</p>
                        <p className="text-body text-sm leading-relaxed">{detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Contact & Online Referral Form Sidebar */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-6">
                <div className="card-base p-6">
                  <h3 className="text-navy font-bold text-xl mb-2">Submit Patient Referral</h3>
                  <div className="mb-5 p-3 rounded-xl bg-teal-50 border border-teal-200/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Printer className="w-5 h-5 text-teal-accent flex-shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-navy">Need a paper slip or PDF?</p>
                        <p className="text-[11px] text-slate-600">Printable A4 referral form for hospital wards & GP clinics.</p>
                      </div>
                    </div>
                    <Link
                      href="/referrals/print"
                      className="px-3 py-1.5 bg-navy hover:bg-navy-dark text-white text-xs font-semibold rounded-lg flex-shrink-0 transition-colors inline-flex items-center gap-1 shadow-sm"
                    >
                      Print Slip <ArrowRight className="w-3 h-3 text-teal-accent" />
                    </Link>
                  </div>
                  
                  <ReferralForm />

                  <div className="mt-6 pt-5 border-t border-border flex flex-col gap-3">
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Or contact our intake desk directly:</p>
                    <a
                      href="tel:1300919663"
                      id="referral-phone-cta"
                      className="flex items-center gap-3 p-3 rounded-xl border border-teal-accent/30 bg-teal-accent/5 hover:bg-teal-accent/10 transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-teal-accent/10 flex items-center justify-center">
                        <Phone className="w-4 h-4 text-teal-accent" />
                      </div>
                      <div>
                        <p className="text-[11px] text-body font-medium">Phone Intake</p>
                        <p className="text-navy font-bold text-sm">1300 919 663</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-teal-accent ml-auto group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a
                      href="mailto:hello@carencure.com.au"
                      id="referral-email-cta"
                      className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-teal-accent/30 hover:bg-surface transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center">
                        <Mail className="w-4 h-4 text-teal-accent" />
                      </div>
                      <div>
                        <p className="text-[11px] text-body font-medium">Email Secure Summary</p>
                        <p className="text-navy font-bold text-sm">hello@carencure.com.au</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-teal-accent ml-auto group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>

                <div className="bg-surface p-5 rounded-2xl border border-border text-sm text-body space-y-2">
                  <p className="font-semibold text-navy text-base">Service Areas</p>
                  <p>We accept referrals for patients in all Perth metro suburbs and surrounding areas, including Nedlands, Subiaco, Fremantle, South Perth, Applecross, Mount Lawley, Gosnells, Armadale, Rockingham, and Cottesloe.</p>
                  <Link href="/locations" className="text-teal-accent font-semibold text-sm hover:underline">
                    View all service areas →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-py bg-white border-t border-border">
        <div className="section-container max-w-3xl">
          <div className="text-center mb-8">
            <h2 className="text-navy font-bold">Referral FAQs</h2>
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

      <CTASection
        title="Ready to refer? We'll take it from here."
        description="Call 1300 919 663 or submit above. A registered nurse coordinator will review your referral and discuss the next available assessment."
        secondaryLink={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  )
}
