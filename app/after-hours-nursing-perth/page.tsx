import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { ServicePageSchema } from '@/components/schema'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import { Moon, CalendarClock, HeartPulse, Phone, ArrowRight } from 'lucide-react'

const path = '/after-hours-nursing-perth'
const title = 'After-Hours & Overnight Nursing Perth | Care N Cure'
const description = 'Ask about planned evening, weekend or overnight registered nurse care at home in Perth. Speak to a nurse 24/7; visits and fees are confirmed by arrangement.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: 'https://carencure.com.au' + path },
  openGraph: { title, description, url: 'https://carencure.com.au' + path, type: 'website', locale: 'en_AU' },
}

const faqs = [
  {
    question: 'Can I call a nurse after hours in Perth?',
    answer: 'Yes. Care N Cure provides 24/7 phone enquiries and nursing support on 1300 919 663. In-home visits are by arrangement; a nurse will confirm suitability, location, fees and availability. This is not an emergency response service.',
  },
  {
    question: 'Can I arrange an overnight nurse at home?',
    answer: 'Ask about a planned overnight or extended shift if you need clinical support after hospital or during ongoing care. The clinical team assesses the requested care, staffing and schedule before confirming an arrangement. Continuous or immediate cover is not guaranteed.',
  },
  {
    question: 'How much does after-hours home nursing cost?',
    answer: 'Our published pricing lists evening and weekend hourly rates. An overnight arrangement needs a separate written quote covering the shift length, nursing needs, timing and any travel or other applicable charges.',
  },
  {
    question: 'Can funded nursing cover an evening or overnight visit?',
    answer: 'A funded arrangement depends on eligibility, approved supports, budget and written approval from your registered Support at Home provider or eligible NDIS plan arrangement. Private nursing can be discussed separately. Care N Cure does not manage government funding or NDIS plans.',
  },
]

const options = [
  { icon: CalendarClock, name: 'Scheduled evening or weekend visits', text: 'Clinical assessments, medication support, wound care or other agreed nursing tasks when daytime appointments are unsuitable.' },
  { icon: Moon, name: 'Planned overnight or extended shifts', text: 'Discuss the length of support required, whether overnight assistance or clinical monitoring is appropriate, and what coverage a suitable nurse can provide.' },
  { icon: HeartPulse, name: 'Returning home after hospital', text: 'Arrange the first home visit or extended nursing support in advance. With your consent, the nurse can coordinate around discharge instructions and your treating team.' },
]

export default function AfterHoursNursingPage() {
  return (
    <>
      <ServicePageSchema
        serviceName={title}
        description={description}
        url={path}
        procedureType="Scheduled After-Hours Home Nursing"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Private Nursing', item: 'https://carencure.com.au/private-nursing' },
          { name: 'After-Hours and Overnight Nursing', item: 'https://carencure.com.au' + path },
        ]}
      />
      <PageHeader
        title="After-Hours and Overnight Nursing at Home in Perth"
        subtitle="Speak to a nurse at any time about planned evening, weekend or extended home nursing. We confirm each visit and its cost in advance."
        label="Scheduled Registered Nurse Care"
        breadcrumbItems={[
          { name: 'Private Nursing', href: '/private-nursing' },
          { name: 'After-Hours Nursing', href: path },
        ]}
        actions={
          <>
            <a href="tel:1300919663" className="rounded-xl bg-teal-accent px-5 py-3 font-bold text-navy hover:bg-white">Call 1300 919 663</a>
            <Link href="/contact" className="rounded-xl border border-white/60 px-5 py-3 font-semibold text-white hover:bg-white/10">Request a callback</Link>
          </>
        }
      />

      <section className="section-py bg-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <article className="lg:col-span-8 space-y-8">
            <div className="bg-teal-subtle/40 border border-teal-border p-6 rounded-2xl">
              <p className="section-label mb-2">What can be arranged?</p>
              <p className="text-navy font-medium text-lg leading-relaxed">
                Care N Cure is a registered nurse-led practice based in Gosnells. We can discuss planned evening, weekend and overnight nursing support across Greater Perth and surrounding areas, subject to clinical assessment, travel terms and nurse availability. Phone support is available 24/7; this does not mean a nurse can attend immediately or that round-the-clock bedside coverage is automatically available.
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-navy text-2xl font-bold">Choose the right type of after-hours support</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {options.map(({ icon: Icon, name, text }) => (
                  <div key={name} className="card-base p-5 space-y-3">
                    <Icon className="w-7 h-7 text-teal-accent" aria-hidden="true" />
                    <h3 className="text-navy font-bold">{name}</h3>
                    <p className="text-body text-sm leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-navy text-2xl font-bold">Before you book a nurse for tonight or the weekend</h2>
              <p className="text-body leading-relaxed">
                Explain which suburb care is needed in, the requested day and hours, whether the person is returning home from hospital, and which nursing tasks have been recommended by the treating team. Let the nurse know whether other carers are already involved so the proposed coverage can be coordinated. Share detailed medical documents only through the agreed secure clinical intake process.
              </p>
              <p className="text-body leading-relaxed">
                A short scheduled visit and a full overnight shift are different arrangements. Ask what the nurse can safely cover, what the fee includes, and how care is handed over at the end of the visit. The <Link href="/pricing" className="text-teal-text font-semibold hover:underline">published private nursing pricing</Link> explains standard evening and weekend fees; actual extended shift and travel terms will be quoted for your situation.
              </p>
              <p className="text-body leading-relaxed">
                For approved funded care, the relevant provider or plan arrangement must confirm eligibility and billing before care is booked. See our <Link href="/funded-care" className="text-teal-text font-semibold hover:underline">funding guidance</Link> for the distinction between public funding and privately paid visits.
              </p>
              <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-navy text-sm">
                Care N Cure is not an emergency service. If someone is seriously unwell or in immediate danger, call <a href="tel:000" className="font-bold underline">000</a>.
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-navy text-2xl font-bold">Frequently asked questions</h2>
              <div className="card-base p-6 divide-y divide-border">
                {faqs.map(({ question, answer }) => (
                  <div key={question} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="text-navy font-bold mb-2">{question}</h3>
                    <p className="text-body text-sm leading-relaxed">{answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 card-base p-6 space-y-5">
              <Phone className="w-7 h-7 text-teal-accent" aria-hidden="true" />
              <h2 className="text-navy text-xl font-bold">Discuss a visit with a nurse</h2>
              <p className="text-body text-sm leading-relaxed">Talk through the shift, timing, suburb and care requirements. We will confirm what can be arranged and provide a written quote before care starts.</p>
              <a href="tel:1300919663" className="block rounded-xl bg-teal-accent py-3 px-4 text-center font-bold text-navy hover:opacity-90">1300 919 663</a>
              <Link href="/contact" className="block rounded-xl border border-border py-3 px-4 text-center text-navy font-semibold hover:text-teal-text">Send an enquiry</Link>
              <div className="border-t border-border pt-4 space-y-3">
                <h3 className="text-navy font-bold">Related care</h3>
                {[
                  ['/private-nursing', 'Private home nursing'],
                  ['/hospital-discharge-care-perth', 'Hospital discharge nursing'],
                  ['/respite-care-perth', 'In-home respite care'],
                  ['/palliative-care-perth', 'Palliative nursing at home'],
                  ['/locations', 'Care service areas'],
                ].map(([href, label]) => <Link key={href} href={href} className="flex items-center gap-2 text-teal-text font-semibold text-sm hover:underline"><ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />{label}</Link>)}
              </div>
            </div>
          </aside>
        </div>
      </section>
      <TrustCredibilityStrip />
    </>
  )
}
