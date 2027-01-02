import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { CtaUncertaintyReducer } from '@/components/sections/cta-uncertainty-reducer'
import { Heart, ShieldCheck, Clock, CheckCircle2, Phone, MessageCircle, HeartHandshake, Users } from 'lucide-react'

const PAGE_TITLE = 'Respite Care Perth | In-Home Nurse-Led Support | Care N Cure'
const PAGE_DESC =
  'Arrange in-home respite care in Perth for family carer breaks, dementia support and planned overnight nursing. Ask about availability and fees: 1300 919 663.'

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESC,
  keywords: [
    'in home respite care perth',
    'respite care at home perth',
    'dementia respite care perth',
    'private in home respite care perth cost',
    'overnight respite care at home perth',
    'flexible respite care elderly perth',
    'emergency in home respite perth wa',
  ],
  alternates: { canonical: 'https://carencure.com.au/respite-care-perth' },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: 'https://carencure.com.au/respite-care-perth',
    type: 'website',
    siteName: 'Care N Cure Nursing Care Services',
    locale: 'en_AU',
  },
}

const faqs = [
  {
    question: 'How quickly can in-home respite care start in Perth?',
    answer:
      'For urgent carer fatigue, illness, or post-hospital family relief, Care N Cure can typically complete a home intake assessment and start scheduled in-home respite care subject to appointment availability across metropolitan Perth.',
  },
  {
    question: 'What does private in-home respite care cost in Perth?',
    answer:
      'Clinical nurse-led weekday respite visits start from $80* (up to $160 per hour depending on visit length and care complexity). After-hours and weekend rates apply outside standard weekday daytime hours. Written itemised quotes are confirmed upfront with flexible visit arrangements.',
  },
  {
    question: 'Can we use Support at Home, Home Care Packages, or NDIS for in-home respite?',
    answer: `Ask your registered Support at Home provider or NDIS plan manager to check which respite and clinical nursing supports, if any, are approved. Private respite nursing is a separate enquiry.`,
  },
  {
    question: 'Why choose nurse-led in-home respite instead of moving Mum or Dad to a residential facility?',
    answer:
      'For seniors living with dementia, mobility impairment, catheters, or complex medications, moving to unfamiliar cottage or nursing-home beds for short respite often triggers confusion and distress. Care N Cure brings One Dedicated Registered Nurse Coordinator directly to your parent’s own home so routines stay calm and safe.',
  },
]

export default function RespiteCarePerthPage() {
  return (
    <>
      <ServicePageSchema
        serviceName={PAGE_TITLE}
        description={PAGE_DESC}
        url="/respite-care-perth"
        procedureType="In-Home Nurse-Led Respite Care"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Services', item: 'https://carencure.com.au/services' },
          { name: 'In-Home Respite Care Perth', item: 'https://carencure.com.au/respite-care-perth' },
        ]}
      />

      <PageHeader
        title="In-Home Respite Care in Perth — Nurse-Led Carer Relief"
        subtitle="Safe, compassionate in-home respite so spouses and family carers can rest, travel, or attend appointments knowing an AHPRA Registered Nurse is caring for their loved one at home."
        breadcrumbItems={[
          { name: 'Services', href: '/services' },
          { name: 'In-Home Respite Care Perth', href: '/respite-care-perth' },
        ]}
        label="Family Carer Support & Respite"
      />

      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="section-label mb-2">Rest Without Leaving Home</p>
                <h2 className="text-navy text-3xl font-bold">
                  Trusted Carer Relief Without Disruptive Facility Transfers
                </h2>
                <div className="section-divider" />
                <div className="bg-teal-subtle/40 p-6 rounded-2xl border border-teal-border mt-4 space-y-3">
                  <p className="text-navy font-semibold text-base leading-relaxed">
                    Caring for an ageing parent, partner with dementia, or medically complex loved one around the clock is exhausting. Care N Cure gives family carers genuine breathing space — sending <strong>One Dedicated AHPRA Registered Nurse</strong> into your home at the agreed visit time for short blocks, full day shifts, or scheduled multi-day respite across Perth.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href="tel:1300919663"
                      className="inline-flex items-center gap-1.5 bg-navy hover:bg-navy-light text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-teal-accent" />
                      Call 1300 919 663
                    </a>
                    <a
                      href="https://wa.me/61481748516?text=Hi%20Care%20N%20Cure%2C%20I%20would%20like%20to%20arrange%20in-home%20respite%20care%20in%20Perth."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp RN
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="card-base p-5 flex gap-3.5">
                  <Heart className="w-6 h-6 text-teal-accent shrink-0" />
                  <div>
                    <h3 className="text-navy font-bold text-sm">Dementia &amp; Memory Respite</h3>
                    <p className="text-body text-xs mt-1 leading-relaxed">
                      Calm supervision and sundowning support at home by one familiar RN — avoiding the disorientation of <Link href="/dementia-care-perth" className="text-teal-text font-semibold hover:underline">unfamiliar respite centres</Link>.
                    </p>
                  </div>
                </div>
                <div className="card-base p-5 flex gap-3.5">
                  <HeartHandshake className="w-6 h-6 text-teal-accent shrink-0" />
                  <div>
                    <h3 className="text-navy font-bold text-sm">Palliative &amp; High-Needs Respite</h3>
                    <p className="text-body text-xs mt-1 leading-relaxed">
                      Bedside clinical respite covering pain/symptom checks, <Link href="/catheter-care-perth" className="text-teal-text font-semibold hover:underline">catheter care</Link>, medications &amp; <Link href="/palliative-care-perth" className="text-teal-text font-semibold hover:underline">palliative comfort support</Link>.
                    </p>
                  </div>
                </div>
                <div className="card-base p-5 flex gap-3.5">
                  <Clock className="w-6 h-6 text-teal-accent shrink-0" />
                  <div>
                    <h3 className="text-navy font-bold text-sm">Short Breaks or Multi-Hour Cover</h3>
                    <p className="text-body text-xs mt-1 leading-relaxed">
                      Book regular weekly carer breaks (e.g., medical appointments, shopping, rest) or rapid backup cover subject to appointment availability with flexible visit arrangements.
                    </p>
                  </div>
                </div>
                <div className="card-base p-5 flex gap-3.5">
                  <Users className="w-6 h-6 text-teal-accent shrink-0" />
                  <div>
                    <h3 className="text-navy font-bold text-sm">Clinical Peace of Mind</h3>
                    <p className="text-body text-xs mt-1 leading-relaxed">
                      Every respite visit includes vital signs awareness, hydration/nutrition oversight, safe <Link href="/medication-management" className="text-teal-text font-semibold hover:underline">medication administration</Link>, and clear family handovers.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-surface p-6 rounded-2xl border border-border space-y-3">
                <h3 className="text-navy text-xl font-bold">What In-Home Nursing Respite Can Include</h3>
                <p className="text-body text-xs leading-relaxed">
                  Flexible support delivered in your loved one&apos;s own home so family carers can rest, attend appointments, or recharge with confidence:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-body leading-relaxed">
                  <ul className="space-y-1.5">
                    <li>• Complete personal care (showering, dressing, grooming, continence care &amp; bed bathing)</li>
                    <li>• Wound care, pressure-area assessment &amp; safe repositioning</li>
                    <li>• Urinary catheter care, monitoring &amp; routine changes where appropriate</li>
                    <li>• Safe mobility, transfers &amp; manual handling support</li>
                  </ul>
                  <ul className="space-y-1.5">
                    <li>• Overnight bedside nursing &amp; after-hours visits when needs change (by arrangement)</li>
                    <li>• Authorised medication support &amp; clinical deterioration monitoring</li>
                    <li>• Prompt communication with GPs, specialists &amp; community health teams</li>
                    <li>• Caregiver fatigue recognition &amp; coordination of ongoing respite</li>
                  </ul>
                </div>
              </div>

              <div className="bg-surface p-6 rounded-2xl border border-border space-y-3">
                <div className="flex items-center gap-2 text-navy font-bold text-lg">
                  <ShieldCheck className="w-5 h-5 text-teal-accent shrink-0" />
                  <span>Respite Rates &amp; Funding Compatibility</span>
                </div>
                <p className="text-body text-sm leading-relaxed">
                  Private weekday clinical respite visits start from <Link href="/pricing" className="text-teal-text font-semibold hover:underline">$80*</Link> (up to $160/hr depending on duration &amp; complexity) across <strong>Greater Perth &amp; surrounding WA regions</strong>. Respite can also be arranged through <Link href="/support-at-home" className="text-teal-text font-semibold hover:underline">Support at Home</Link> only if your registered provider arranges the approved service, or through eligible plan-managed or self-managed <Link href="/ndis-nursing" className="text-teal-text font-semibold hover:underline">NDIS funding</Link>.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">In-Home Respite FAQs</h3>
                <div className="divide-y divide-border card-base p-6">
                  {faqs.map((f) => (
                    <div key={f.question} className="py-4 first:pt-0 last:pb-0">
                      <h4 className="text-navy font-bold text-base mb-1.5">{f.question}</h4>
                      <p className="text-body text-sm leading-relaxed">{f.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-6">
                <ContactForm
                  title="Arrange In-Home Respite Support"
                  subtitle="Speak confidentially with an AHPRA Registered Nurse about planned or urgent carer relief across Perth."
                  defaultService="Aged Care at Home / Elderly Support"
                />
                <CtaUncertaintyReducer />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Take a restorative break knowing an RN is at home"
        description="Call 1300 919 663 to arrange trusted in-home respite care across Perth subject to appointment availability."
      />
    </>
  )
}
