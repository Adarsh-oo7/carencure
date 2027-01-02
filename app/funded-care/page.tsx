import type { Metadata } from 'next'
import Link from 'next/link'
import { buildSocialMeta } from '@/lib/seo'
import { NDIS_STATUS_LINE } from '@/lib/registration'

const url = 'https://carencure.com.au/funded-care'
const title = 'NDIS & Support at Home Funding Guide Perth | Care N Cure'
const description = 'Understand NDIS plan management, Support at Home and aged care funding in Perth. Learn who to contact and what to check before arranging home nursing.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  ...buildSocialMeta({
    title,
    description,
    path: '/funded-care',
    image: {
      url: '/nurse-home-visit.webp',
      width: 1200,
      height: 630,
      alt: 'Illustration of a nurse discussing care at home',
    },
  }),
}

export default function FundedCarePage() {
  return (
    <>
      <section className="bg-teal-700 py-20 text-white" aria-labelledby="funded-care-h1">
        <div className="section-container max-w-4xl">
          <h1 id="funded-care-h1" className="text-4xl font-extrabold sm:text-5xl">NDIS, Support at Home and Aged Care Funding in Perth</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/95">Find out who manages each type of funding and what to confirm before booking nursing at home. CARE N CURE provides nursing, not funding or NDIS plan management.</p>
          <nav aria-label="Care funding topics" className="mt-6 flex flex-wrap gap-x-5 gap-y-3 underline underline-offset-4">
            <a href="#ndis">NDIS plan management</a>
            <a href="#hcp">Support at Home</a>
            <a href="#chsp">Aged care and CHSP</a>
          </nav>
        </div>
      </section>

      <div className="section-container max-w-4xl space-y-9 py-14 text-body">
        <section id="ndis" className="scroll-mt-24 rounded-2xl border border-border p-6">
          <h2 className="text-2xl font-bold text-navy">NDIS Plan Management and Home Nursing</h2>
          <p className="mt-3">An NDIS plan manager handles claims and provider payments. They must be registered with the NDIS Quality and Safeguards Commission. This is different from a nurse who plans and coordinates your care at home.</p>
          <p className="mt-3">{NDIS_STATUS_LINE}</p>
          <p className="mt-3"><strong>Before booking:</strong> If your funding is plan-managed, ask your registered plan manager whether the specific nursing support is funded, whether you can use an unregistered provider and how invoices should be handled. For NDIA-managed funding, choose a registered provider.</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-semibold text-teal-text underline">
            <Link href="/ndis-nursing">Discuss disability-related home nursing</Link>
            <a href="https://www.ndis.gov.au/participants/using-your-funding/plan-managed-funding/what-plan-managed-funding">Read the official NDIS plan management guide</a>
          </div>
        </section>

        <section id="hcp" className="scroll-mt-24 rounded-2xl border border-border p-6">
          <h2 className="text-2xl font-bold text-navy">Support at Home: Who Arranges Funded Care?</h2>
          <p className="mt-3">Start with My Aged Care for assessment and next steps. If approved, your registered Support at Home provider is responsible for your care agreement and funding. CARE N CURE is not a registered Support at Home provider. Ask your registered provider whether it can arrange outside nursing before making a booking.</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-semibold text-teal-text underline">
            <Link href="/support-at-home">Read our Support at Home information</Link>
            <a href="https://www.myagedcare.gov.au/support-at-home">Check the program with My Aged Care</a>
          </div>
        </section>

        <section id="chsp" className="scroll-mt-24 rounded-2xl border border-border p-6">
          <h2 className="text-2xl font-bold text-navy">Aged Care at Home and Entry-Level Support</h2>
          <p className="mt-3">My Aged Care can explain whether to apply for entry-level help through the Commonwealth Home Support Programme (CHSP) or for Support at Home. For nursing while you are arranging government-funded services, you can also ask us about private visits, availability and fees.</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-semibold text-teal-text underline">
            <Link href="/aged-care-at-home-perth">Explore aged care nursing at home in Perth</Link>
            <a href="https://www.myagedcare.gov.au/">Visit My Aged Care</a>
          </div>
        </section>

        <section className="rounded-2xl bg-slate-50 p-6">
          <h2 className="text-2xl font-bold text-navy">Other Pathways to Ask About</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li id="transition">After a hospital stay, ask your discharge team about transition care and <Link href="/hospital-discharge-care-perth" className="font-semibold text-teal-text underline">nursing after discharge</Link>.</li>
            <li id="dva">For veterans’ services, ask your GP or <a href="https://www.dva.gov.au/" className="font-semibold text-teal-text underline">DVA</a> about eligibility and authorised providers.</li>
            <li id="compensation-mva">For workers compensation or motor injury claims, ask your insurer to confirm written approval and billing before arranging nursing.</li>
          </ul>
        </section>

        <section className="rounded-2xl bg-teal-700 p-6 text-white">
          <h2 className="text-2xl font-bold">Talk to a Perth nurse about your care needs</h2>
          <p className="mt-3">Tell us your suburb, the nursing support you need and when you need it. For help coordinating visits and family updates, see <Link href="/your-dedicated-nurse#private-care-planning" className="underline">private care planning</Link>.</p>
          <div className="mt-5 flex flex-wrap gap-4 font-bold">
            <a href="tel:1300919663" className="rounded-lg bg-white px-4 py-2 text-teal-800">Call 1300 919 663</a>
            <Link href="/contact" className="rounded-lg border border-white px-4 py-2">Enquire about nursing</Link>
          </div>
        </section>
      </div>
    </>
  )
}
