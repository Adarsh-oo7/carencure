import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { CtaUncertaintyReducer } from '@/components/sections/cta-uncertainty-reducer'
import { AGED_CARE_REGISTRATION } from '@/lib/registration'
import { Heart, ShieldCheck, Clock, CheckCircle2, Phone, MessageCircle, HeartHandshake, Users } from 'lucide-react'

const PAGE_TITLE = 'In-Home Respite Care Perth | Private & Nurse-Led Carer Relief | Care N Cure'
const PAGE_DESC =
  'Flexible in-home respite care in Perth WA — planned carer breaks, dementia respite, overnight nursing & post-hospital family relief from $110/hr ($0 travel within 50km). Support at Home & private care within 24–48h. Call 1300 919 663.'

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
      'For urgent carer fatigue, illness, or post-hospital family relief, Care N Cure can typically complete a home intake assessment and start scheduled in-home respite care within 24 to 48 hours across metropolitan Perth.',
  },
  {
    question: 'What does private in-home respite care cost in Perth?',
    answer:
      'Clinical nurse-led weekday respite visits range from $110 to $160 per hour depending on care complexity, with $0 travel surcharges within 50km of our Gosnells HQ. After-hours and weekend rates apply outside standard weekday daytime hours. Written itemised quotes are confirmed upfront with zero lock-in contracts.',
  },
  {
    question: 'Can we use Support at Home, Home Care Packages, or NDIS for in-home respite?',
    answer: `Yes. Care N Cure delivers clinical nursing respite as an associated provider alongside your registered Support at Home provider (for example ${AGED_CARE_REGISTRATION.partnerExample}) and supports Plan-Managed and Self-Managed NDIS participants. Clinical supports under Support at Home incur 0% participant contribution.`,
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
                    Caring for an ageing parent, partner with dementia, or medically complex loved one around the clock is exhausting. Care N Cure gives family carers genuine breathing space — sending <strong>One Dedicated AHPRA Registered Nurse</strong> into your home within <strong>24–48 hours</strong> for short blocks, full day shifts, or scheduled multi-day respite across Perth.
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
                      Book regular weekly carer breaks (e.g., medical appointments, shopping, rest) or rapid backup cover within 24–48 hours with zero lock-in contracts.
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
                <div className="flex items-center gap-2 text-navy font-bold text-lg">
                  <ShieldCheck className="w-5 h-5 text-teal-accent shrink-0" />
                  <span>Respite Rates &amp; Funding Compatibility</span>
                </div>
                <p className="text-body text-sm leading-relaxed">
                  Private weekday clinical respite rates are <Link href="/pricing" className="text-teal-text font-semibold hover:underline">$110–$160/hr</Link> with <strong>$0 travel charges within 50km of Gosnells HQ</strong>. Respite can also be arranged through <Link href="/support-at-home" className="text-teal-text font-semibold hover:underline">Support at Home</Link> via approved providers such as {AGED_CARE_REGISTRATION.partnerExample} (0% clinical co-payment), or Plan/Self-Managed <Link href="/ndis-nursing" className="text-teal-text font-semibold hover:underline">NDIS funding</Link>.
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
        description="Call 1300 919 663 to arrange trusted in-home respite care across Perth within 24–48 hours."
      />
    </>
  )
}
