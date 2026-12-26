import type { Metadata } from 'next'
import Link from 'next/link'
import { HeroSection } from '@/components/sections/hero'
import { TrustBar } from '@/components/sections/trust-bar'
import { ServicesGrid } from '@/components/sections/services-grid'
import { WhySection } from '@/components/sections/why-section'
import { HowItWorks } from '@/components/sections/how-it-works'
import { FoundersPreview } from '@/components/sections/founders-preview'
import { ServiceAreas } from '@/components/sections/service-areas'
import { FAQSection } from '@/components/sections/faq-section'
import { CTASection } from '@/components/sections/cta'
import { MedicalBusinessSchema, OrganizationSchema, LocalBusinessSchema, FAQPageSchema, HowToSchema } from '@/components/schema'
import { DedicatedNurseSection } from '@/components/sections/dedicated-nurse-section'
import { PatientStorySection } from '@/components/sections/patient-story-section'
import { GoogleReviewsSection } from '@/components/sections/google-reviews-section'
import { FundedCareSection } from '@/components/sections/funded-care-section'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import { ContactForm } from '@/components/contact-form'

import { DecisionBlock } from '@/components/sections/decision-block'
import { CtaUncertaintyReducer } from '@/components/sections/cta-uncertainty-reducer'

export const metadata: Metadata = {
  title: {
    absolute: 'Home Nursing Perth | In-Home Aged Care | CARE N CURE',
  },
  description:
    'Arrange registered nurse home visits in Perth for aged care, wound dressings and hospital recovery. Based in Gosnells. Call 1300 919 663; enquiries 24/7.',
  keywords: [
    'home care services wa',
    'home care providers perth',
    'home nurse perth',
    'care n cure nursing care services',
    'care n cure',
    'at home nurse perth',
    'nurse at home perth',
    'in home nursing care perth',
    'aged care in home support perth',
    'home care services perth',
  ],
  alternates: { canonical: 'https://carencure.com.au' },
  openGraph: {
    title: 'Home Care Services WA & Private Home Nurse Perth | Care N Cure',
    description:
      'Nurse-led home care in Perth, including aged care nursing, wound care and support after hospital. Read our guide to NDIS and Support at Home.',
    url: 'https://carencure.com.au',
    type: 'website',
    siteName: 'Care N Cure Nursing Care Services',
    locale: 'en_AU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Home Nursing Perth | Aged Care Support & Dedicated RNs | Care N Cure',
    description:
      'Perth nurse-led home care & clinical visits for seniors. AHPRA Registered Nurses for wound care, medication & recovery. Ask about private nursing and check funded options with the relevant provider.',
  },
}

const homeFaqs = [
  {
    id: 'faq-home-care-nursing',
    question: 'What is home care nursing, and how is it different from home care services?',
    answer:
      'Home care services usually means help with daily living — cleaning, meals, showering and companionship, delivered by support workers. Home care nursing is clinical care delivered at home by a Registered Nurse: wound dressings, medication management, injections, catheter care, health monitoring and liaising with your GP. Care N Cure is a nurse-led home care provider in Perth, so an RN oversees your parent\'s care plan and can arrange personal care support alongside clinical visits.',
  },
  {
    id: 'faq-at-home-nurse',
    question: 'Is there an at-home nurse near me in Perth?',
    answer:
      'Yes. Care N Cure is a Perth-based in-home nursing practice with AHPRA Registered Nurses visiting clients across the entire metropolitan area — from Joondalup and Rockingham to Armadale, Claremont, and South Perth. You can enquire directly about private nursing without a GP referral. Call 1300 919 663 to discuss appointment availability; some procedures require treating clinician instructions.',
  },
  {
    id: 'faq-aged-care-support',
    question: 'What aged care in-home support do you provide?',
    answer:
      'We provide clinical aged care in-home support for seniors across Perth, delivered by AHPRA Registered Nurses. This includes comprehensive health assessments, wound dressing and staple removal, medication management and injections, catheter care, vital signs monitoring, and coordination with GPs and specialists. Private nursing is available subject to staffing. For funded care, check eligibility and arrangements with your plan manager or registered aged-care provider before booking.',
  },
  {
    id: 'faq-aged-care-agency',
    question: 'Are you an aged care agency in Perth?',
    answer:
      'Care N Cure is a registered nurse-led in-home aged care practice headquartered at 2232B Albany Hwy, Gosnells, Perth. Unlike traditional aged care agencies that dispatch rotating support workers, every Care N Cure client is assigned a dedicated Registered Nurse Coordinator, with a small, familiar back-up team for planned leave. We are AHPRA-registered and provide clinical nursing — not just personal care or domestic support.',
  },
  {
    id: 'faq-what-private-nurse',
    question: 'What is a private nurse at home?',
    answer:
      'A private nurse at home is a registered nurse who visits you in your own home to provide clinical nursing care. This includes post-surgical wound care, medication administration, health monitoring, and supporting recovery after a hospital stay. It is different from a support worker or carer — a registered nurse has university-level clinical training and is fully licensed to perform clinical duties.',
  },
  {
    id: 'faq-registration',
    question: 'Are your nurses fully registered?',
    answer:
      'Yes. Every nurse at Care N Cure is an AHPRA-registered nurse. Our founder, Jinu, is a registered nurse with over a decade of clinical experience. Registration means a nurse has completed an accredited nursing degree, passed national standards, and is subject to ongoing professional regulation.',
  },
  {
    id: 'faq-how-quickly',
    question: 'How quickly can a nurse visit?',
    answer:
      'Call 1300 919 663 to discuss the care needed, suburb and visit availability. For planned discharge, contact us in advance with your proposed discharge date. For a medical emergency, call 000.',
  },
  {
    id: 'faq-suburb',
    question: 'Do you service my Perth suburb?',
    answer:
      'We cover Perth metropolitan suburbs and surrounding areas within our 50km service radius, including Armadale, Nedlands, Subiaco, Applecross, Mount Lawley, Fremantle, South Perth, Cottesloe, City of Gosnells, Rockingham, Canning Vale, Midland, and Joondalup. If you are unsure whether we cover your area, call 1300 919 663.',
  },
  {
    id: 'faq-cost',
    question: 'What does it cost?',
    answer:
      'Standard weekday clinical nurse visits typically range from $110 to $160 per hour, depending on care complexity. We provide clear, itemised pricing during your initial assessment with zero hidden administrative fees. Services can be privately funded or supported through Home Care Packages and NDIS plans.',
  },
  {
    id: 'faq-aged-care',
    question: 'Is this different from residential aged care?',
    answer:
      'Yes. Care N Cure provides in-home nursing care, not residential aged care. You remain in the comfort of your own home — our nurses come to you. We provide clinical nursing care by registered nurses, which differs from general personal care or domestic support.',
  },
]

export default function HomePage() {
  return (
    <>
      <MedicalBusinessSchema />
      <OrganizationSchema />
      <LocalBusinessSchema />
      <HowToSchema />
      <FAQPageSchema faqs={homeFaqs.map(faq => ({ question: faq.question, answer: faq.answer }))} />

      <HeroSection
        badge="Nurse-Led Home Care · Perth Metro"
        headline="Home Nursing & Aged Care at Home in Perth"
        subheadline={
          <div className="space-y-1.5 sm:space-y-2">
            <p className="text-teal-accent text-sm sm:text-lg font-bold tracking-tight">
              One Dedicated Nurse Coordinator. Home visits by arrangement.
            </p>
            <p className="text-white/90 text-xs sm:text-base leading-relaxed">
              Nurse-led aged care, wound dressings, medication support and recovery after hospital. Based in Gosnells, we visit across Perth. Phone enquiries and nursing support are available 24/7; this is not an emergency service.
            </p>
          </div>
        }
        ctaPrimary={{ text: 'Call Nurse Desk: 1300 919 663', href: 'tel:1300919663', isPhone: true }}
        ctaSecondary={{ text: 'Request a Nursing Assessment', href: '/contact' }}
        locationAddress={{
          street: '2232B Albany Hwy',
          locality: 'Gosnells',
          region: 'WA',
          postalCode: '6110',
          areaNote: 'Perth Metro (50km)',
          href: '/locations/gosnells',
        }}
        abn="87 152 479 362"
      />

      {/* Decision Block: What kind of support are you looking for? */}
      <DecisionBlock />

      {/* Strong Positioning Statement Callout */}
      <section className="bg-teal-50 py-10 border-b border-teal-100" aria-label="Positioning statement">
        <div className="section-container text-center max-w-4xl">
          <p className="text-navy font-semibold text-lg sm:text-xl leading-relaxed">
            A dedicated nurse coordinator is your point of contact for planned visits, clinical oversight and communication with your family and treating team, with consent. Ask about the next available visit.
          </p>
        </div>
      </section>

      <TrustBar />

      {/* Verified GMB + Transparent Perth Rate Strip */}
      <section className="py-5 bg-navy text-white border-y border-navy-light/40" aria-label="Perth practice contact and private nursing rates">
        <div className="section-container flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-accent">
              Verified Google Business Profile · 2232B Albany Hwy, Gosnells WA
            </p>
            <p className="text-sm sm:text-base font-semibold text-white">
              Registered Nurse Visits <span className="text-teal-accent">$110–$160/hr</span> · <span className="text-teal-accent">$0 Travel</span> (North &amp; South Perth, 50km)
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <a
              href="https://share.google/TWCuyt9lv2XjOgTxH"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl border border-white/20 transition-colors"
              id="home-gbp-verify-link"
            >
              Google Business Profile
            </a>
            <a
              href="tel:1300919663"
              className="inline-flex items-center gap-1.5 bg-teal-accent hover:bg-teal-dark text-navy font-extrabold text-xs px-4 py-2.5 rounded-xl transition-colors"
              id="home-banner-call"
            >
              Call 1300 919 663
            </a>
          </div>
        </div>
      </section>

      <div id="services">
        <ServicesGrid />
      </div>

      <FundedCareSection />

      <WhySection />

      <DedicatedNurseSection />

      <div id="how-it-works">
        <HowItWorks />
      </div>

      <FoundersPreview />

      <PatientStorySection />

      <GoogleReviewsSection />

      {/* Direct Care Pathways & Corridor Hubs */}
      <section className="py-12 bg-surface border-t border-border" aria-label="Explore Care Pathways and Regional Hubs">
        <div className="section-container space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="section-label mb-2">Fast Care Pathways Across Perth</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-bold">
              Support at Home, NDIS &amp; Specialist In-Home Nursing Pages
            </h2>
            <p className="text-body text-sm mt-2">
              Discuss private nursing rates and planned visits. Care N Cure is not a registered Support at Home provider or NDIS plan manager; ask the relevant provider to confirm any funded service and written arrangement first.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {[
              { title: 'Support at Home Nursing Perth', desc: 'Ask your registered provider about approved clinical nursing at home.', href: '/support-at-home' },
              { title: 'Plan & Partner-Managed Support at Home', desc: 'Keep your existing registered provider & add dedicated Care N Cure nursing', href: '/support-at-home/plan-managed' },
              { title: 'Plan-Managed & Self-Managed NDIS', desc: 'Check whether your NDIS plan can cover the requested clinical support', href: '/ndis-nursing/plan-managed' },
              { title: 'Wound Care at Home Perth', desc: 'Discuss wound dressings, ulcer care and stitch removal at home', href: '/wound-care' },
              { title: 'Medication Management at Home', desc: 'Safe Webster-pak oversight, injections & chronic condition monitoring', href: '/medication-management' },
              { title: 'Post-Hospital Nursing Care Perth', desc: 'Discuss discharge instructions and availability before returning home', href: '/post-hospital-care' },
              { title: 'Registered Nurse Home Visits Perth', desc: 'Catheter care, vitals, clinical assessments & GP coordination at home', href: '/registered-nurses-clinical-care-services' },
              { title: 'Elderly Nursing & Aged Care Agency', desc: 'One dedicated RN coordinator for ageing parents across Perth ($0 travel)', href: '/aged-care-at-home-perth' },
              { title: 'Private Nursing Rates', desc: 'Weekday RN rates and fees; ask for a written quote', href: '/pricing' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="bg-white p-5 rounded-2xl border border-border hover:border-teal-accent hover:shadow-md transition-all block"
              >
                <p className="text-navy font-bold text-base">{item.title} →</p>
                <p className="text-body text-xs mt-1 leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>

          <div className="max-w-5xl mx-auto pt-2 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-brand mb-3">
              Priority South-East Perth &amp; Gosnells Hub Suburbs ($0 Travel)
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                { label: 'Support at Home Gosnells (HQ)', href: '/locations/gosnells' },
                { label: 'Support at Home Harrisdale', href: '/locations/harrisdale' },
                { label: 'Home Nursing Canning Vale', href: '/locations/canning-vale' },
                { label: 'Registered Nurse Piara Waters', href: '/locations/piara-waters' },
                { label: 'Support at Home Southern River', href: '/locations/southern-river' },
                { label: 'Aged Care Nursing Armadale', href: '/locations/armadale' },
                { label: 'Home Nursing Byford', href: '/locations/byford' },
                { label: 'Aged Care Fremantle WA', href: '/locations/fremantle' },
                { label: 'Aged Care at Home Melville', href: '/locations/melville' },
                { label: 'North of the River Perth', href: '/home-care-north-of-the-river' },
                { label: 'All 52+ Perth Suburbs', href: '/locations' },
              ].map((loc) => (
                <Link
                  key={loc.href}
                  href={loc.href}
                  className="px-3.5 py-2 rounded-full bg-white border border-border text-xs font-semibold text-navy hover:border-teal-accent hover:text-teal-text transition-colors"
                >
                  {loc.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TrustCredibilityStrip />

      <ServiceAreas />

      {/* Direct Homepage Nurse Intake Form (Zero-Friction Conversion) */}
      <section id="book-nurse" className="section-py bg-white border-t border-border" aria-labelledby="home-intake-heading">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
            <div className="lg:col-span-5 space-y-5">
              <p className="section-label">Perth Nurse Intake</p>
              <h2 id="home-intake-heading" className="text-navy text-2xl sm:text-3xl font-extrabold leading-tight">
                Request an Assessment With a Perth Registered Nurse
              </h2>
              <p className="text-body text-sm sm:text-base leading-relaxed">
                Leave your details or call <a href="tel:1300919663" className="text-navy font-bold underline">1300 919 663</a> to speak directly with an AHPRA Registered Nurse Coordinator — no call centres, no GP referral required, and no lock-in contracts.
              </p>
              <ul className="space-y-3 text-sm text-navy font-medium pt-1">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-teal-subtle text-teal-text flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
                  <span><strong>Transparent Private Rates:</strong> $110–$160/hr weekday RN visits · $0 travel within 50km of Gosnells</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-teal-subtle text-teal-text flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
                  <span><strong>Support at Home:</strong> Ask your registered provider to approve a clinical service and confirm a written arrangement before booking</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-teal-subtle text-teal-text flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
                  <span><strong>Plan-Managed &amp; Self-Managed NDIS:</strong> Ask your plan manager to confirm whether the requested nursing service can be funded</span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href="tel:1300919663"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy hover:bg-navy-light text-white font-bold text-sm px-5 py-3 transition-colors"
                >
                  Call RN: 1300 919 663
                </a>
                <a
                  href="https://wa.me/61481748516?text=Hi%20Care%20N%20Cure%2C%20I%20would%20like%20to%20book%20a%20free%20in-home%20nursing%20assessment%20in%20Perth."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm px-5 py-3 transition-colors"
                >
                  WhatsApp an RN
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ContactForm
                title="Request Your In-Home Nursing Assessment"
                subtitle="Call any time, 24/7, for phone enquiries and nursing support. In-home visits are by arrangement."
              />
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={homeFaqs}
        title="Questions we hear most"
        subtitle="Honest answers about private nursing in Perth — no jargon."
      />

      <section className="py-10 bg-white" aria-label="What to expect when contacting Care N Cure">
        <div className="section-container max-w-4xl">
          <CtaUncertaintyReducer />
        </div>
      </section>

      <CTASection
        title="Ready to discuss in-home nursing for your family?"
        description="Call 1300 919 663 to speak directly with our nursing intake team. Ask about an in-home clinical assessment and the next available appointment in your suburb."
        secondaryLink={{ text: 'Book a free nurse consultation', href: '/contact' }}
      />
    </>
  )
}
