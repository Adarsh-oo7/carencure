import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { CtaUncertaintyReducer } from '@/components/sections/cta-uncertainty-reducer'
import { CheckCircle2, HeartPulse, ShieldCheck, Phone, MapPin, Stethoscope, Clock, MessageCircle } from 'lucide-react'

const PAGE_TITLE = 'Home Care North of the River Perth | In-Home Nursing & Aged Care | Care N Cure'
const PAGE_DESC =
  'In-home nursing & aged care north of the river Perth — Joondalup, Joondanna, Scarborough, Duncraig, Karrinyup, Inglewood & Mt Lawley. From $110/hr with $0 travel fees within 50km, 0% SaH co-pay & 24–48h start. Call 1300 919 663.'

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESC,
  keywords: [
    'home care north of the river',
    'home care north of the river perth',
    'home nursing northern suburbs perth',
    'aged care north of the river perth',
    'home care joondalup',
    'community nursing care joondanna',
    'private nurse northern suburbs perth',
  ],
  alternates: { canonical: 'https://carencure.com.au/home-care-north-of-the-river' },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: 'https://carencure.com.au/home-care-north-of-the-river',
    type: 'website',
    siteName: 'Care N Cure Nursing Care Services',
    locale: 'en_AU',
  },
}

const northSuburbs = [
  { name: 'Joondalup & Edgewater (6027)', href: '/locations/joondalup', note: 'Near Joondalup Health Campus' },
  { name: 'Joondanna & Tuart Hill (6060)', href: '/locations/joondanna', note: 'Inner-North Hub · $0 Travel' },
  { name: 'Scarborough & Trigg (6019)', href: '/locations/scarborough', note: 'Coastal North Metro' },
  { name: 'Duncraig & Carine (6023)', href: '/locations/duncraig', note: 'Senior Support & Wound Care' },
  { name: 'Karrinyup & Innaloo (6018)', href: '/locations/karrinyup', note: 'Post-Hospital & Aged Care' },
  { name: 'Sorrento & Hillarys (6020)', href: '/locations/sorrento', note: 'Private & Support at Home RNs' },
  { name: 'Inglewood & Maylands (6052)', href: '/locations/inglewood', note: 'Beaufort St Medical Corridor' },
  { name: 'Mount Lawley & Highgate (6050)', href: '/locations/mount-lawley', note: 'Inner North · 24–48h Start' },
  { name: 'Leederville & North Perth (6007)', href: '/locations/leederville', note: 'Clinical Nursing Visits' },
  { name: 'Wembley & Floreat (6014)', href: '/locations/floreat', note: 'SCGH & Hollywood Recovery' },
]

const faqs = [
  {
    question: 'Do you charge travel fees for home care visits north of the river in Perth?',
    answer:
      'No. Care N Cure charges $0 transportation or travel surcharges for scheduled Registered Nurse home visits within 50km of our Perth practice base — covering Inner North and Northern Suburbs including Joondanna, Inglewood, Mount Lawley, Scarborough, Duncraig, Karrinyup, Sorrento, and Joondalup.',
  },
  {
    question: 'Which northern Perth hospitals do you coordinate discharges with?',
    answer:
      'Our AHPRA Registered Nurses coordinate hospital-to-home transitions directly with Joondalup Health Campus, Osborne Park Hospital, Sir Charles Gairdner Hospital (SCGH), Hollywood Private Hospital, St John of God Subiaco, and Royal Perth Hospital.',
  },
  {
    question: 'Can I access clinical nursing north of the river through Support at Home or privately?',
    answer:
      'Yes. Under the Australian Government Support at Home program, clinical nursing has 0% participant contribution, and we operate as an associated provider alongside approved providers such as Trilogy Care as well as Plan/Self-Managed NDIS. Private nurse visits ($110–$160/hr weekdays) can start within 24–48 hours with no GP referral or ACAT waitlist.',
  },
  {
    question: 'Is this residential aged care or in-home support?',
    answer:
      'Care N Cure delivers 100% in-home nursing and aged care support (we are not a residential aged care facility). One Dedicated Registered Nurse visits your parent at home so they stay safe, independent, and out of nursing homes for as long as possible.',
  },
]

export default function HomeCareNorthOfTheRiverPage() {
  return (
    <>
      <ServicePageSchema
        serviceName={PAGE_TITLE}
        description={PAGE_DESC}
        url="/home-care-north-of-the-river"
        procedureType="North of the River Perth In-Home Nursing & Aged Care"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Locations', item: 'https://carencure.com.au/locations' },
          { name: 'North of the River Perth', item: 'https://carencure.com.au/home-care-north-of-the-river' },
        ]}
      />

      <PageHeader
        title="Home Care & In-Home Nursing North of the River Perth"
        subtitle="Dedicated AHPRA Registered Nurses visiting Joondalup, Joondanna, Scarborough, Duncraig, Karrinyup, Inglewood & Mount Lawley — from $110/hr with $0 travel fees and 24–48h intake."
        breadcrumbItems={[
          { name: 'Locations', href: '/locations' },
          { name: 'North of the River Perth', href: '/home-care-north-of-the-river' },
        ]}
        label="Perth Northern Corridor"
      />

      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="section-label mb-2">Perth North Metro · Zero Travel Surcharges</p>
                <h2 className="text-navy text-3xl font-bold">
                  Dedicated Registered Nurse Care Across Perth&apos;s Northern Suburbs
                </h2>
                <div className="section-divider" />
                <div className="bg-teal-subtle/40 p-6 rounded-2xl border border-teal-border mt-4 space-y-3">
                  <p className="text-navy font-semibold text-base leading-relaxed">
                    Families looking for <strong>home care north of the river</strong> often face multi-week waitlists or rotating casual agency staff across northern corridors. Care N Cure assigns <strong>One Dedicated AHPRA Registered Nurse Coordinator</strong> who visits your home reliably within <strong>24–48 hours</strong> — with <strong>$0 travel fees</strong> across northern Perth within our 50km metro radius.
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
                      href="https://wa.me/61481748516?text=Hi%20Care%20N%20Cure%2C%20I%20am%20looking%20for%20home%20care%20north%20of%20the%20river%20in%20Perth."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp North Perth RN
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">Northern Suburbs We Actively Visit</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {northSuburbs.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="p-4 rounded-xl border border-border bg-surface hover:border-teal-accent hover:bg-white transition-all flex items-start gap-3 group"
                    >
                      <MapPin className="w-4 h-4 text-teal-accent shrink-0 mt-1" />
                      <div>
                        <p className="text-navy font-bold text-sm group-hover:text-teal-text transition-colors">{s.name}</p>
                        <p className="text-body text-xs mt-0.5">{s.note}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">Clinical Services North of the River</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="card-base p-5 flex gap-3.5">
                    <Stethoscope className="w-6 h-6 text-teal-accent shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold text-sm">Post-Hospital Discharge Nursing</h4>
                      <p className="text-body text-xs mt-1">Fast 24–48h home transitions from Joondalup Health Campus, Osborne Park Hospital &amp; SCGH for <Link href="/wound-care" className="text-teal-text font-semibold hover:underline">sterile wound dressings</Link> and staple removal.</p>
                    </div>
                  </div>
                  <div className="card-base p-5 flex gap-3.5">
                    <HeartPulse className="w-6 h-6 text-teal-accent shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold text-sm">Aged Care, Dementia &amp; Palliative Care</h4>
                      <p className="text-body text-xs mt-1"><Link href="/dementia-care-perth" className="text-teal-text font-semibold hover:underline">Dementia nursing</Link>, <Link href="/palliative-care-perth" className="text-teal-text font-semibold hover:underline">palliative care at home</Link>, <Link href="/catheter-care-perth" className="text-teal-text font-semibold hover:underline">catheter care</Link>, and medication management.</p>
                    </div>
                  </div>
                  <div className="card-base p-5 flex gap-3.5">
                    <ShieldCheck className="w-6 h-6 text-teal-accent shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold text-sm">Support at Home &amp; NDIS</h4>
                      <p className="text-body text-xs mt-1">0% clinical contribution under <Link href="/support-at-home" className="text-teal-text font-semibold hover:underline">Support at Home</Link> and direct billing for Plan &amp; Self-Managed <Link href="/ndis-nursing" className="text-teal-text font-semibold hover:underline">NDIS nursing</Link>.</p>
                    </div>
                  </div>
                  <div className="card-base p-5 flex gap-3.5">
                    <Clock className="w-6 h-6 text-teal-accent shrink-0" />
                    <div>
                      <h4 className="text-navy font-bold text-sm">Transparent Private Rates</h4>
                      <p className="text-body text-xs mt-1">Weekday clinical RN care <Link href="/pricing" className="text-teal-text font-semibold hover:underline">$110–$160/hr</Link> with zero lock-in contracts and zero northern metro travel surcharges.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">North of the River Home Care FAQs</h3>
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
                  title="Book a North Perth Nurse Assessment"
                  subtitle="Speak with a Registered Nurse serving Joondalup, Joondanna, Scarborough, Duncraig & Inner North Perth."
                  defaultService="Aged Care at Home / Elderly Support"
                />
                <CtaUncertaintyReducer />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready for reliable home care north of the river?"
        description="Call 1300 919 663 to arrange a free clinical intake assessment across Joondalup, Joondanna, Scarborough, Duncraig & Inner North Perth within 24–48 hours."
      />
    </>
  )
}
