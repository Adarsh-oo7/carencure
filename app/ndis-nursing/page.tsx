import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import { QuickCallbackStrip } from '@/components/sections/quick-callback-strip'
import { ShieldCheck, HeartPulse, CheckCircle2, UserCheck, Stethoscope, FileText, Phone, Award, ArrowRight } from 'lucide-react'
import { NDIS_STATUS_LINE } from '@/lib/registration'
import { getFundedPagesByHub } from '@/lib/funded-pages'

export const metadata: Metadata = {
  title: {
    absolute: 'NDIS Community Nursing Perth | Care N Cure',
  },
  description: 'Ask Care N Cure about in-home community nursing in Perth, including wound, catheter and PEG care. Check your NDIS funding and service eligibility before booking.',
  alternates: { canonical: 'https://carencure.com.au/ndis-nursing' },
}

const faqs = [
  {
    question: "Can I use my NDIS funding for Care N Cure nursing care in Perth?",
    answer: "It depends on whether nursing is a funded support, how your plan is managed and whether the service is suitable. Confirm the support and billing arrangements with your plan manager if you have one, or check your plan if you self-manage.",
  },
  {
    question: "Do I need to be with an NDIS registered provider to hire an in-home nurse?",
    answer: "NDIA-managed supports must be delivered by registered providers. For many self-managed or plan-managed supports you can choose an unregistered provider, but some supports require registration. Check the rules for your specific support.",
  },
  {
    question: "What NDIS clinical nursing services does Care N Cure provide?",
    answer: "Our AHPRA-registered nurses provide sterile wound care, suprapubic (SPC) and indwelling catheter management, enteral (PEG) tube feeding, complex bowel care, subcutaneous injections, diabetes management, and medication administration.",
  },
  {
    question: "How does billing work for Plan-Managed participants?",
    answer: "Ask your registered plan manager to confirm that the nursing is funded and how invoices should be submitted. Care N Cure does not provide NDIS plan management. Ask us for a quote before booking.",
  },
  {
    question: "How quickly can NDIS nursing care start in Perth?",
    answer: "Timing depends on your suburb, the support you need and nurse availability. Call to discuss the next available assessment.",
  },
]

export default function NdisNursingPage() {
  return (
    <>
      <ServicePageSchema
        serviceName="NDIS Community Nursing Perth | Care N Cure"
        description="In-home NDIS nursing care in Perth for Plan-Managed & Self-Managed participants: catheter care, PEG feeding, bowel care, wound care and insulin management."
        url="/ndis-nursing"
        procedureType="NDIS Community Nursing Care"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Services', item: 'https://carencure.com.au/services' },
          { name: 'NDIS Nursing Care', item: 'https://carencure.com.au/ndis-nursing' },
        ]}
      />

      <PageHeader
        title="Home Nursing for NDIS Participants in Perth"
        subtitle="Specialised in-home clinical nursing for NDIS participants, delivered by dedicated AHPRA Registered Nurses across Greater Perth."
        breadcrumbItems={[
          { name: 'Services', href: '/services' },
          { name: 'NDIS Nursing Care', href: '/ndis-nursing' },
        ]}
        label="For eligible plan-managed and self-managed supports"
      />

      {/* Answer-First Section */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="section-label mb-2">NDIS Clinical Support</p>
                <h2 className="text-navy text-3xl md:text-4xl font-bold leading-tight">
                  Qualified In-Home NDIS Nursing Care Across Metropolitan Perth
                </h2>
                <div className="section-divider my-4" />
                <div className="bg-teal-subtle/40 p-6 rounded-2xl border border-teal-border">
                  <p className="text-navy font-semibold text-lg leading-relaxed">
                    Care N Cure provides dedicated <strong>in-home NDIS nursing care in Perth</strong> for <strong>Plan-Managed</strong> and <strong>Self-Managed NDIS participants</strong>. Our team of qualified AHPRA Registered Nurses delivers sterile wound dressing, catheter management, medication administration, PEG feeding, and bowel care directly in your home. You get the clinical safety of a hospital-grade Registered Nurse with the comfort and dignity of staying in your own home.
                  </p>
                </div>
              </div>

              {/* NDIS Plan Flexibility Box */}
              <div className="bg-surface p-6 rounded-2xl border border-border space-y-3">
                <div className="flex items-center gap-2 text-navy font-bold text-lg">
                  <ShieldCheck className="w-6 h-6 text-teal-accent" />
                  <span>How NDIS Funding Works With Care N Cure</span>
                </div>
                <p className="text-body text-sm leading-relaxed">
                  {NDIS_STATUS_LINE} <a href="https://ndis.gov.au/participants/working-providers/get-know-your-providers/guide-working-providers" className="text-teal-text underline">Read the NDIS guide to registered and unregistered providers</a>.
                </p>
                <Link href="/funded-care#ndis" className="inline-block font-semibold text-teal-text underline">NDIS plan management and nursing: what to check before booking</Link>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold text-navy">
                  <li className="flex items-center gap-2 bg-white p-3 rounded-xl border border-border">
                    <CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" />
                    <span>Plan-managed: confirm invoicing with your plan manager</span>
                  </li>
                  <li className="flex items-center gap-2 bg-white p-3 rounded-xl border border-border">
                    <CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" />
                    <span>Self-managed: check your funding and claim requirements</span>
                  </li>
                </ul>
              </div>

              {/* What We Cover */}
              <div className="space-y-4">
                <h2 className="text-navy text-2xl font-bold">Clinical Nursing Services to Ask About</h2>
                <p className="text-body leading-relaxed">
                  When health needs exceed the scope of general support workers, qualified clinical nursing intervention is necessary. Under NDIS Disability-Related Health Supports, our AHPRA-Registered Nurses perform essential medical procedures directly in your home, including:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-surface p-5 rounded-xl border border-border space-y-2">
                    <div className="flex items-center gap-2 text-teal-accent font-bold">
                      <Stethoscope className="w-5 h-5" />
                      <span>Complex Wound Care</span>
                    </div>
                    <p className="text-body text-sm">
                      Sterile dressing changes, pressure injury management, surgical wound monitoring, and skin integrity assessments. See our <Link href="/wound-care" className="text-teal-text hover:underline font-semibold">wound care services</Link>.
                    </p>
                  </div>

                  <div className="bg-surface p-5 rounded-xl border border-border space-y-2">
                    <div className="flex items-center gap-2 text-teal-accent font-bold">
                      <HeartPulse className="w-5 h-5" />
                      <span>Catheter & Continence Care</span>
                    </div>
                    <p className="text-body text-sm">
                      Suprapubic (SPC) and indwelling catheter maintenance, flushing, stoma hygiene, and continence assessments.
                    </p>
                  </div>

                  <div className="bg-surface p-5 rounded-xl border border-border space-y-2">
                    <div className="flex items-center gap-2 text-teal-accent font-bold">
                      <ShieldCheck className="w-5 h-5" />
                      <span>Medication & Injections</span>
                    </div>
                    <p className="text-body text-sm">
                      Administration of complex pharmaceuticals, subcutaneous injections, dose administration aids (Webster-pak), and <Link href="/medication-management" className="text-teal-text hover:underline font-semibold">medication supervision</Link>.
                    </p>
                  </div>

                  <div className="bg-surface p-5 rounded-xl border border-border space-y-2">
                    <div className="flex items-center gap-2 text-teal-accent font-bold">
                      <UserCheck className="w-5 h-5" />
                      <span>PEG & Enteral Nutrition</span>
                    </div>
                    <p className="text-body text-sm">
                      Percutaneous Endoscopic Gastrostomy (PEG) tube flushes, feed administration, site care, and stoma hygiene.
                    </p>
                  </div>
                </div>
              </div>

              {/* NDIS guides hub */}
              <div className="space-y-4">
                <h2 className="text-navy text-2xl font-bold">NDIS Nursing Guides & Services</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {getFundedPagesByHub('ndis').map((p) => (
                    <Link
                      key={p.slug}
                      href={`/ndis-nursing/${p.slug}`}
                      className="card-base p-4 flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal-accent transition-colors"
                    >
                      <ArrowRight className="w-4 h-4 text-teal-accent shrink-0" />
                      {p.metaTitle.split(' | ')[0]}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Dedicated Nurse Model Section */}
              <div className="space-y-4 pt-4">
                <h2 className="text-navy text-2xl font-bold">The Dedicated Nurse Advantage for NDIS Participants</h2>
                <p className="text-body leading-relaxed">
                  Many agency providers assign whichever casual worker or nurse is available on a given day. For NDIS participants with complex medical needs, spinal injuries, or sensory sensitivities, unfamiliar staff can cause anxiety and increase clinical risk.
                </p>
                <p className="text-body leading-relaxed">
                  Care N Cure operates a <strong>Dedicated Nurse Coordinator model</strong>. Your primary Registered Nurse conducts your clinical assessment, designs your care plan, and manages your ongoing visits, supported by a small, familiar backup clinical team for planned leave. Explore our <Link href="/your-dedicated-nurse" className="text-teal-text hover:underline font-semibold">dedicated nurse model</Link> to see how care continuity supports safety and stability.
                </p>
              </div>

              {/* Service Areas */}
              <div className="space-y-4 pt-4">
                <h2 className="text-navy text-2xl font-bold">NDIS Nursing Service Areas in Perth</h2>
                <p className="text-body leading-relaxed">
                  Ask about nurse availability in your Perth suburb. Eligibility and funding must be confirmed before booking. Learn more about our localized care in <Link href="/locations/joondalup" className="text-teal-text hover:underline font-semibold">Joondalup</Link>, <Link href="/locations/canning-vale" className="text-teal-text hover:underline font-semibold">Canning Vale</Link>, <Link href="/locations/midland" className="text-teal-text hover:underline font-semibold">Midland</Link>, and <Link href="/locations/armadale" className="text-teal-text hover:underline font-semibold">Armadale</Link>.
                </p>
              </div>

              {/* FAQs */}
              <div className="space-y-6 pt-6">
                <h2 className="text-navy text-2xl font-bold">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="bg-surface p-6 rounded-xl border border-border space-y-2">
                      <h3 className="text-navy font-bold text-lg">{faq.question}</h3>
                      <p className="text-body text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Contact Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 bg-surface p-6 rounded-2xl border border-border shadow-sm space-y-6">
                <div className="space-y-2">
                  <span className="px-3 py-1 bg-teal-subtle text-teal-text text-xs font-bold rounded-full uppercase tracking-wider">Plan & Self-Managed</span>
                  <h3 className="text-navy text-xl font-bold">Request NDIS Nursing Care</h3>
                  <p className="text-body text-sm">
                    Speak with an AHPRA Registered Nurse about your NDIS care requirements. We respond within 2 hours during business hours.
                  </p>
                </div>
                <ContactForm defaultService="NDIS Nursing Care" />
                <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-teal-accent" /> AHPRA Qualified RNs</span>
                  <span className="flex items-center gap-1"><Phone className="w-4 h-4 text-teal-accent" /> 1300 919 663</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustCredibilityStrip />

      <QuickCallbackStrip
        defaultNeed="NDIS Clinical Nursing"
        heading="Request Plan-Managed or Self-Managed NDIS Nursing"
        subheading="Ask a nurse about home-visit availability, fees and the next step for your funding arrangement."
      />

      <CTASection />
    </>
  )
}
