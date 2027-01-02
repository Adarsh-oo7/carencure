import type { Metadata } from 'next'
import Link from 'next/link'
import { buildSocialMeta } from '@/lib/seo'
import { CheckCircle2 } from 'lucide-react'

const pageUrl = 'https://carencure.com.au/your-dedicated-nurse'
const serviceName = 'Private Care Planning and Coordination in Perth'
const description = 'Speak with a Perth nurse about private care planning at home, coordinating visits and family updates, or preparing for the return home after hospital.'

const carePlanningSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': pageUrl + '#webpage',
      url: pageUrl,
      name: serviceName,
      description,
      mainEntity: { '@id': pageUrl + '#service' },
    },
    {
      '@type': 'Service',
      '@id': pageUrl + '#service',
      name: serviceName,
      serviceType: 'Nurse-led private care planning and coordination',
      description,
      url: pageUrl,
      provider: { '@id': 'https://carencure.com.au/#medicalorg' },
      areaServed: { '@type': 'City', name: 'Perth, Western Australia' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://carencure.com.au/' },
        { '@type': 'ListItem', position: 2, name: 'Private Care Planning', item: pageUrl },
      ],
    },
  ],
}

export const metadata: Metadata = {
  title: {
    absolute: 'Private Care Planning & Coordination Perth | Care N Cure',
  },
  description,
  alternates: { canonical: pageUrl },
  ...buildSocialMeta({
    title: 'Private Care Planning & Coordination Perth | Care N Cure',
    description,
    path: '/your-dedicated-nurse',
    image: {
      url: '/nurse-home-visit.webp',
      width: 1200,
      height: 630,
      alt: 'Illustration of a nurse discussing care during a home visit',
    },
  }),
}


const timelineSteps = [
  {
    id: 'step-enquiry',
    step: '1',
    title: 'We receive your enquiry',
    body: 'You call or enquire online. A nurse from our team discusses the support you need and what is available.',
  },
  {
    id: 'step-assigned',
    step: '2',
    title: 'Your Dedicated Nurse is assigned',
    body: 'Before your first visit, we match you with your dedicated nurse based on your care needs, location, and clinical requirements.',
  },
  {
    id: 'step-assessment',
    step: '3',
    title: 'Initial home assessment',
    body: 'Your nurse visits your home, meets you and your family, reviews your medical history, discharge summary, medications, and home environment.',
  },
  {
    id: 'step-care-plan',
    step: '4',
    title: 'Your personalised care plan is created',
    body: 'Your nurse writes a care plan tailored to your specific needs. It covers clinical care, goals, family communication, and escalation protocols.',
  },
  {
    id: 'step-ongoing',
    step: '5',
    title: 'Ongoing care and monitoring',
    body: 'If ongoing visits are agreed, your nurse can review the plan and coordinate with your GP or specialists with your consent.',
  },
  {
    id: 'step-family',
    step: '6',
    title: 'Family kept in the loop',
    body: 'With your consent, your nurse can keep nominated family members informed.',
  },
]

const planningQuestions = [
  {
    question: 'When is private care planning useful?',
    answer: 'It can help when someone is coming home from hospital, when an older person needs more support at home, or when a family needs a clearer plan for visits and communication.',
  },
  {
    question: 'Can you involve my family and current clinicians?',
    answer: 'With your consent, your nurse can discuss the plan with nominated family members and help coordinate with clinicians already involved in your care.',
  },
  {
    question: 'How do I get started and find out the cost?',
    answer: 'Call with your suburb, the kind of help you need and when you need it. We can discuss availability, the next steps and any fees before you book.',
  },
]

export default function YourDedicatedNursePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(carePlanningSchema) }} />
      {/* SECTION 1 — HERO */}
      <section
        className="py-24"
        style={{ background: 'linear-gradient(135deg, #0f766e 0%, #0d9488 60%, #14b8a6 100%)' }}
        aria-labelledby="dedicated-nurse-h1"
      >
        <div className="section-container text-center">
          <p className="text-teal-200 text-sm font-semibold uppercase tracking-widest mb-4">
            Your Dedicated Nurse™
          </p>
          <h1
            id="dedicated-nurse-h1"
            className="text-white font-extrabold mb-4"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', lineHeight: 1.1 }}
          >
            {serviceName}
          </h1>
          <p className="text-teal-100 text-xl font-medium mb-6">
            Nurse-led help to organise care at home
          </p>
          <p
            className="max-w-2xl mx-auto text-lg leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.88)' }}
          >
            Speak with a nurse about what support you need at home, how to organise visits
            and who should be kept informed. We’ll discuss availability for your Perth suburb.
          </p>
          <a href="tel:1300919663" className="mt-7 inline-flex rounded-xl bg-white px-6 py-3 font-bold text-teal-800">
            Call 1300 919 663
          </a>
        </div>
      </section>

      <section id="private-care-planning" className="section-py bg-white" aria-labelledby="private-care-planning-heading">
        <div className="section-container grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h2 id="private-care-planning-heading" className="text-navy text-3xl font-bold">What a Private Care Planner Can Help With</h2>
            <h3 className="text-navy text-xl font-semibold">Talk to a Private Care Planner and Coordinator</h3>
            <p className="text-body">A nurse can help you plan care at home after hospital, or when an older family member needs more support. Discuss your priorities, home visits and who should be involved. With your consent, we can coordinate with family and the clinicians already supporting you.</p>
            <ul className="list-disc space-y-1 pl-5 text-body">
              <li>Discuss care needs and priorities for staying at home.</li>
              <li>Plan nursing visits and agree on who should receive updates.</li>
              <li>Review the plan with your nurse as needs change.</li>
            </ul>
            <p className="text-body">This is a private care service, not NDIS plan management or control of government funding. Ask about availability and fees before booking.</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 font-semibold text-teal-text underline">
              <Link href="/private-nursing">Explore private nursing at home</Link>
              <Link href="/hospital-discharge-care-perth">See nursing after hospital discharge</Link>
            </div>
          </div>
          <figure>
            <img src="/nurse-home-visit.webp" alt="Illustration of a nurse discussing care during a home visit" width={1200} height={1200} loading="lazy" decoding="async" className="max-h-80 w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 text-sm text-body">Illustrative image</figcaption>
          </figure>
        </div>
      </section>

      {/* SECTION 2 — JOURNEY TIMELINE */}
      <section className="py-20 bg-slate-50" aria-labelledby="journey-heading">
        <div className="section-container">
          <h2 id="journey-heading" className="text-navy text-center mb-14">
            How Your Private Care Plan Comes Together
          </h2>
          <div className="relative max-w-3xl mx-auto">
            {/* Vertical connector line */}
            <div
              className="absolute left-6 top-0 bottom-0 w-0.5 hidden sm:block"
              style={{ background: 'rgba(13,148,136,0.2)' }}
              aria-hidden="true"
            />
            <div className="space-y-8">
              {timelineSteps.map(({ id, step, title, body }) => (
                <div key={id} id={id} className="flex gap-6 items-start relative">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-lg flex-shrink-0 relative z-10"
                    style={{ background: '#0d9488', color: '#fff' }}
                  >
                    {step}
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-border flex-1">
                    <h3 className="text-navy font-bold text-lg mb-2">{title}</h3>
                    <p className="text-body leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" aria-labelledby="care-planning-questions">
        <div className="section-container max-w-3xl">
          <h2 id="care-planning-questions" className="text-navy mb-8">Private Care Planning FAQs</h2>
          <div className="space-y-6">
            {planningQuestions.map(({ question, answer }) => (
              <div key={question} className="flex gap-3">
                <CheckCircle2 aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-teal-700" />
                <div>
                  <h3 className="font-bold text-navy">{question}</h3>
                  <p className="mt-1 text-body">{answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — FOUNDERS */}
      <section className="py-20 bg-slate-50" aria-labelledby="founders-heading">
        <div className="section-container max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-10 shadow-sm border border-border text-center">
            <h2 id="founders-heading" className="text-navy mb-5">
              Built by Nurses. For Families.
            </h2>
            <p className="text-body text-lg leading-relaxed mb-8">
              Our practice was founded by Jinu — a registered nurse with over a decade
              of clinical experience in Australian hospitals and home care settings. He built
              the Dedicated Nurse model because he saw firsthand what happens when continuity of
              care breaks down after hospital discharge. Every nurse at our practice follows the same
              model he designed.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl hover:bg-teal-800 transition-colors"
              id="founders-about-cta"
            >
              Meet Jinu
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5 — BOTTOM CTA */}
      <section
        className="py-20 text-center"
        style={{ background: 'linear-gradient(135deg, #091E30 0%, #0D2B45 60%, #1A3D5C 100%)' }}
        aria-labelledby="dedicated-nurse-cta-heading"
      >
        <div className="section-container">
          <h2 id="dedicated-nurse-cta-heading" className="text-white mb-4">
Ready to discuss care at home?
          </h2>
          <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.78)' }}>
Tell us your suburb and what kind of help you need. We can discuss availability and fees before you book.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-teal-400 text-navy font-bold px-8 py-4 rounded-xl hover:bg-teal-300 transition-colors text-lg"
            id="dedicated-nurse-book-cta"
          >
            Enquire About Private Care Planning
          </Link>
        </div>
      </section>
    </>
  )
}
