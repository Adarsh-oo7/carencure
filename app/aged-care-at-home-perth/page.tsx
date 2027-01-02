import type { Metadata } from 'next'
import Link from 'next/link'
import { buildSocialMeta } from '@/lib/seo'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema } from '@/components/schema'
import { ContactForm } from '@/components/contact-form'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import {
  Heart,
  HeartPulse,
  ShieldCheck,
  ArrowRight,
  Home,
  Clock,
  MapPin,
  FileCheck,
  UserCheck,
} from 'lucide-react'

export const metadata: Metadata = {
  title: {
    absolute: 'Aged Care at Home in Perth | Care N Cure',
  },
  description:
    'Arrange aged care at home across Greater Perth: nursing visits, medication support and personal care for older people. Ask about fees and availability.',
  keywords: [
    'aged care agency perth',
    'elderly nursing care perth',
    'support at home nursing perth',
    'aged care agency in perth',
    'aged care agencies perth',
    'home care providers perth',
    'aged care at home perth',
    'in home aged care perth',
    'support at home providers perth',
    'private aged care agency perth',
    'elderly care at home perth',
  ],
  alternates: { canonical: 'https://carencure.com.au/aged-care-at-home-perth' },
  ...buildSocialMeta({
    title: 'Aged Care at Home in Perth | Care N Cure',
    description:
      'Arrange aged care at home across Greater Perth: nursing visits, medication support and personal care for older people. Ask about fees and availability.',
    path: '/aged-care-at-home-perth',
  }),
}

const faqs = [
  {
    question: 'How do I arrange aged care at home for my elderly parent in Perth?',
    answer:
      'Call Care N Cure on 1300 919 663 to speak with a Registered Nurse. If you prefer to pay privately, ask for a quote and the next available assessment. If your parent has a Support at Home budget, ask their registered provider to confirm any funded arrangement first. If you have not yet applied, register with My Aged Care (1800 200 422) — we guide your family through each step.',
  },
  {
    question: 'Is Care N Cure an aged care agency in Perth?',
    answer:
      'Yes, Care N Cure is a nurse-led aged care agency and in-home care provider headquartered in Gosnells (2232B Albany Hwy), serving families across Greater Perth and surrounding WA regions. Our dedicated Registered Nurse coordinator helps plan visits and, with consent, communicate with your parent’s GP. Care N Cure does not operate residential accommodation or manage Support at Home funding.',
  },
  {
    question: 'Why choose a nurse-led aged care agency over a standard care provider?',
    answer:
      'Ask any provider who will oversee nursing and how they handle changes in staffing. At Care N Cure, the dedicated nurse coordinator is your contact for clinical oversight. Your coordinator oversees clinical health, coordinates with your parent’s GP and specialists, monitors chronic conditions, administers medications, dresses complex wounds, and provides a continuous trusted relationship for your family.',
  },
  {
    question: 'Home Care Packages changed to Support at Home — what does that mean for us?',
    answer:
      'On 1 November 2025, Home Care Packages were replaced by the Support at Home program. People now receive one of eight funding classifications, managed as quarterly budgets. Existing package holders moved across automatically. Under Support at Home, clinical care such as registered nursing does not attract a participant contribution. CHSP and Support at Home are separate programmes. Care N Cure does not manage Support at Home budgets. Ask your registered provider to confirm any funded care arrangements, or enquire about private nursing.',
  },
  {
    question: 'Do you offer aged care at home in Gosnells, Harrisdale, Piara Waters, and surrounding suburbs?',
    answer:
      'Yes. Our practice is headquartered at 2232B Albany Hwy, Gosnells WA 6110. We provide in-home aged care across Gosnells, Thornlie, Maddington, Kenwick, Harrisdale, Piara Waters, Southern River, Forrestdale, Canning Vale, Armadale, Kelmscott, Byford, Willetton, Cockburn Central and Bull Creek, as well as Greater Perth (North & South of the River) and surrounding WA regions by arrangement.',
  },
  {
    question: 'Can private nursing care be arranged while we wait for My Aged Care approval?',
    answer:
      'Private nursing may be arranged while you wait for a funded care assessment. Ask about your suburb, clinical needs, next available visit and a written quote. A later funded arrangement must be agreed with your registered provider.',
  },
]

export default function AgedCareAtHomePerthPage() {
  return (
    <>
      <ServicePageSchema
        serviceName="Aged Care Agency in Perth"
        description="Registered Nurse-led aged care agency headquartered in Gosnells serving metropolitan Perth. Dedicated nurse coordinators, private elderly care, and Support at Home."
        url="/aged-care-at-home-perth"
        procedureType="Aged Care Agency & In-Home Nursing Care"
        faqs={faqs}
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Aged Care Agency Perth', item: 'https://carencure.com.au/aged-care-at-home-perth' },
        ]}
      />

      {/* Page Header */}
      <PageHeader
        title="Aged Care at Home in Perth — Nurse-Led Support"
        subtitle="Nurse-led aged care and private nursing for families in Perth. Ask about your suburb, visit availability and fees before booking."
        breadcrumbItems={[
          { name: 'Services', href: '/services' },
          { name: 'Aged Care Agency Perth', href: '/aged-care-at-home-perth' },
        ]}
        label="Nurse-Led Aged Care at Home"
      />

      {/* Hero Family Intent Section */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
                <Heart className="w-3.5 h-3.5 text-teal-600" />
                <span>Supporting Perth Families & Seniors Since Day One</span>
              </div>

              <h2 className="text-navy text-2xl sm:text-3xl font-extrabold leading-tight">
                Helping Mum or Dad Live Safely, Comfortably & Independently at Home
              </h2>

              <p className="text-body text-base leading-relaxed">
                Watching an ageing parent struggle with daily routines, medications, or mobility is challenging. You want the highest standard of dignified care, but residential aged care is often not what your loved one wants.
              </p>

              <p className="text-body text-base leading-relaxed">
                <strong>Care N Cure Nursing Care Services</strong> brings high-level, clinical-grade care into your family’s home across Perth from our Gosnells headquarters. <strong>We visit clients in their homes and, by arrangement, in residential aged-care facilities; we do not operate a residential facility or accommodation</strong> — supporting your loved one under our <em>Your Dedicated Nurse™</em> model with one qualified Registered Nurse coordinator.
              </p>

              {/* High-Converting Direct RN Intake Callout */}
              <div className="p-4 sm:p-5 rounded-2xl bg-navy text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
                <div>
                  <p className="text-teal-accent text-[11px] font-bold uppercase tracking-wider">Private Home Nursing Enquiries</p>
                  <p className="font-bold text-sm sm:text-base mt-0.5">Ask about private rates, coverage and upcoming visits</p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <a
                    href="tel:1300919663"
                    className="inline-flex items-center gap-1.5 bg-teal-accent hover:bg-teal-dark text-navy font-extrabold text-xs px-4 py-2.5 rounded-xl transition-colors"
                    id="aged-care-inline-call"
                  >
                    Call 1300 919 663
                  </a>
                  <a
                    href="https://wa.me/61481748516?text=Hi%20Care%20N%20Cure%2C%20I%20would%20like%20to%20enquire%20about%20aged%20care%20at%20home%20in%20Perth."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition-colors"
                    id="aged-care-inline-wa"
                  >
                    WhatsApp RN
                  </a>
                </div>
              </div>

              {/* 4 Core Pillars for Families */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-border bg-surface flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <UserCheck className="w-5 h-5 text-teal-accent shrink-0" />
                    <h3 className="font-bold text-navy text-sm">One Dedicated Nurse</h3>
                  </div>
                  <p className="text-xs text-body">
                    A dedicated Registered Nurse coordinator helps organise visits and becomes familiar with your parent’s care needs and preferences.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-border bg-surface flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <FileCheck className="w-5 h-5 text-teal-accent shrink-0" />
                    <h3 className="font-bold text-navy text-sm">Support at Home &amp; Private</h3>
                  </div>
                  <p className="text-xs text-body">
                    Ask your registered Support at Home provider or NDIS plan manager to confirm funding eligibility and agree an arrangement before booking. Private visits have separate fees.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-border bg-surface flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <HeartPulse className="w-5 h-5 text-teal-accent shrink-0" />
                    <h3 className="font-bold text-navy text-sm">Clinical & Complex Care</h3>
                  </div>
                  <p className="text-xs text-body">
                    From wound dressing and catheter care to insulin administration, diabetes oversight, and post-hospital recovery.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-border bg-surface flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-5 h-5 text-teal-accent shrink-0" />
                    <h3 className="font-bold text-navy text-sm">Greater Perth &amp; WA Coverage</h3>
                  </div>
                  <p className="text-xs text-body">
                    Based at 2232B Albany Hwy, Gosnells. We service Greater Perth suburbs—North &amp; South of the River—and surrounding WA regions with upfront written quotes.
                  </p>
                </div>
              </div>

              {/* Related Service Links */}
              <div className="pt-4 border-t border-border">
                <h4 className="text-navy font-bold text-sm mb-3">Explore Specific Aged Care Support Options:</h4>
                <div className="flex flex-wrap gap-2 text-xs">
                  <Link
                    href="/homecare-packages"
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 font-semibold hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    Home Care Packages (HCP) →
                  </Link>
                  <Link
                    href="/support-at-home"
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 font-semibold hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    Support at Home Guidance →
                  </Link>
                  <Link
                    href="/private-nursing"
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 font-semibold hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    Private In-Home Nursing →
                  </Link>
                  <Link
                    href="/post-hospital-care"
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 font-semibold hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    Post-Hospital Recovery →
                  </Link>
                  <Link
                    href="/medication-management"
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 font-semibold hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    Medication Oversight →
                  </Link>
                  <Link
                    href="/dementia-care-perth"
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 font-semibold hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    Dementia Care at Home →
                  </Link>
                  <Link
                    href="/palliative-care-perth"
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 font-semibold hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    Palliative Home Nursing →
                  </Link>
                  <Link
                    href="/catheter-care-perth"
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 font-semibold hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    Catheter &amp; Continence →
                  </Link>
                  <Link
                    href="/personal-care"
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 font-semibold hover:bg-teal-100 transition-colors border border-teal-200"
                  >
                    Personal Care Assistance →
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: Callback & Enquiry Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-6">
                <div className="card-base overflow-hidden border border-border shadow-md">
                  <div className="p-1.5 bg-teal-accent" />
                  <ContactForm
                    title="Speak with a Perth Nurse Coordinator"
                    subtitle="Have questions about aged care at home for yourself or a parent? Leave your details for a caring callback."
                    defaultService="Aged Care at Home / Elderly Support"
                  />
                </div>

                <div className="p-5 rounded-2xl bg-teal-50/60 border border-teal-200 text-xs text-navy space-y-2">
                  <div className="flex items-center gap-2 font-bold text-sm text-teal-900">
                    <Clock className="w-4 h-4 text-teal-600" />
                    <span>Ask About Visit Availability</span>
                  </div>
                  <p className="text-body leading-relaxed">
                    Ask our Perth team about the next private nursing assessment and available home visits.
                  </p>
                  <div className="pt-2 border-t border-teal-200 flex items-center justify-between">
                    <span className="font-semibold text-slate-700">Need urgent advice?</span>
                    <a href="tel:1300919663" className="font-bold text-teal-800 underline hover:text-navy">
                      Call 1300 919 663
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Breakdown for Seniors */}
      <section className="section-py bg-surface border-y border-border">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="section-label">Tailored Elderly Support</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-extrabold mt-1">
              Comprehensive In-Home Care for Perth Seniors
            </h2>
            <p className="text-body text-sm mt-3">
              Every senior’s needs are unique. We create a customised care plan coordinated with your parent&apos;s doctor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-base p-6 bg-white border border-border flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-subtle text-navy flex items-center justify-center mb-4">
                  <HeartPulse className="w-6 h-6 text-teal-accent" />
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">Clinical Registered Nursing</h3>
                <p className="text-xs text-body leading-relaxed mb-4">
                  Delivered exclusively by AHPRA Registered Nurses: complex wound care, catheter and stoma care, subcutaneous and intramuscular injections, chronic illness monitoring, and clinical reviews.
                </p>
              </div>
              <Link href="/registered-nurses-clinical-care-services" className="text-teal-text text-xs font-bold hover:underline flex items-center gap-1">
                Clinical Services Details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="card-base p-6 bg-white border border-border flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-subtle text-navy flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-teal-accent" />
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">Medication Management & Safety</h3>
                <p className="text-xs text-body leading-relaxed mb-4">
                  Webster-pak administration, dose reminders, prescription renewals, insulin management, and liaising with community pharmacies in Gosnells and across Perth.
                </p>
              </div>
              <Link href="/medication-management" className="text-teal-text text-xs font-bold hover:underline flex items-center gap-1">
                Medication Support <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="card-base p-6 bg-white border border-border flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-subtle text-navy flex items-center justify-center mb-4">
                  <Home className="w-6 h-6 text-teal-accent" />
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">Personal Care & Daily Support</h3>
                <p className="text-xs text-body leading-relaxed mb-4">
                  Assistance with showering, dressing, grooming, mobility and transfers, meal preparation, companion care, and gentle fall-prevention exercises.
                </p>
              </div>
              <Link href="/personal-care" className="text-teal-text text-xs font-bold hover:underline flex items-center gap-1">
                Personal Care Support <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How Perth families choose — addresses the local decision mindset */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="section-label">Choosing an Aged Care Provider in Perth</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-extrabold mt-1">
              What to Ask When Choosing Aged Care at Home
            </h2>
            <p className="text-body text-sm mt-3">
              Compare the care you need, who will coordinate it, appointment availability and a clear written fee quote before making a decision.
            </p>
          </div>
          <div className="overflow-x-auto max-w-4xl mx-auto rounded-xl border border-border">
            <table className="w-full min-w-[540px] text-sm">
              <thead className="bg-surface text-navy">
                <tr>
                  <th scope="col" className="text-left p-3 sm:p-4 font-bold">What families ask</th>
                  <th scope="col" className="text-left p-3 sm:p-4 font-bold">What to confirm with a provider</th>
                  <th scope="col" className="text-left p-3 sm:p-4 font-bold text-teal-text">Care N Cure (Perth)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-body">
                <tr>
                  <td className="p-4 font-semibold text-navy">Who visits Mum?</td>
                  <td className="p-4">Who is responsible for your care plan?</td>
                  <td className="p-4">A dedicated Registered Nurse coordinator</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-navy">Who do I call?</td>
                  <td className="p-4">Who is the family contact?</td>
                  <td className="p-4">Your nurse coordinator, directly</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-navy">How fast can care start?</td>
                  <td className="p-4">When is an assessment available?</td>
                  <td className="p-4">Ask about the next assessment</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-navy">Clinical skills</td>
                  <td className="p-4">Which tasks need a Registered Nurse?</td>
                  <td className="p-4">AHPRA Registered Nurses for clinical care</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-navy">Waiting for My Aged Care?</td>
                  <td className="p-4">Understand funding eligibility and private fees</td>
                  <td className="p-4">Ask about private visits and check future funding with your registered provider</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-4xl mx-auto mt-8 p-6 rounded-2xl bg-teal-50/60 border border-teal-200 text-sm text-body leading-relaxed space-y-4">
            <div>
              <h3 className="text-navy font-bold text-base mb-2">Support at Home in plain English (WA, 2027)</h3>
              <ul className="space-y-1.5 list-disc pl-5">
                <li>Home Care Packages were replaced by <strong>Support at Home</strong> on 1 November 2025, introducing <strong>eight classifications</strong> managed as <strong>quarterly budgets</strong> plus restorative and <strong>End-of-Life Pathway</strong> support.</li>
                <li><strong>Clinical care</strong> (such as registered nursing) has <strong>no participant contribution</strong> when approved and arranged through your registered Support at Home provider.</li>
                <li>Care N Cure is not a registered Support at Home provider; your registered provider must confirm any funded arrangement in writing. Private nursing visits start from <strong>$80*</strong> while you wait.</li>
                <li>CHSP is separate from Support at Home. Start with <strong>My Aged Care: 1800 200 422</strong> or ask our team how aged care and nursing fit together.</li>
              </ul>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-teal-200/70 text-xs">
              <div className="bg-white/80 p-4 rounded-xl border border-teal-200/60">
                <p className="font-bold text-navy mb-1.5">Clinical Aged Care &amp; Deterioration Prevention</p>
                <p className="m-0">Wound and pressure-area care, urinary catheter monitoring, authorised oral/subcutaneous/transdermal medication management, and urgent GP/hospital communication to prevent avoidable emergency trips.</p>
              </div>
              <div className="bg-white/80 p-4 rounded-xl border border-teal-200/60">
                <p className="font-bold text-navy mb-1.5">Carer Respite, Overnight &amp; End-of-Life Support</p>
                <p className="m-0">Dignified showering, bed bathing, continence care, safe mobility/transfers, overnight &amp; after-hours nursing by arrangement, and coordination with pharmacies, allied health &amp; equipment providers.</p>
              </div>
            </div>
            <div>
              <Link href="/support-at-home" className="inline-flex items-center gap-1 mt-1 text-teal-text font-bold hover:underline">
                Full Support at Home guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/your-dedicated-nurse#private-care-planning" className="block mt-2 font-bold text-teal-text hover:underline">Private care planning and coordination</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Suburb Coverage Map / Focus */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-navy to-navy-light text-white">
            <div className="max-w-3xl">
              <span className="text-teal-accent font-bold text-xs uppercase tracking-wider">Local Perth Presence</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-2 mb-4 text-white">
                Caring for Seniors in Gosnells & Across Greater Perth
              </h2>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Headquartered at 2232B Albany Hwy, Gosnells WA 6110, our nursing team regularly visits elderly clients throughout the South-East corridor (Gosnells, Thornlie, Maddington, Harrisdale, Piara Waters, Southern River, Forrestdale, Canning Vale, Armadale, Kelmscott, Byford, Willetton) and the southern suburbs (Cockburn Central, Bull Creek, Melville, Baldivis), as well as Nedlands, Claremont, Fremantle, Rockingham, South Perth, and Joondalup.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/locations/gosnells"
                  className="px-4 py-2 rounded-xl bg-teal-accent text-navy text-xs font-bold transition-colors"
                >
                  Gosnells (HQ) →
                </Link>
                <Link
                  href="/locations/harrisdale"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  Harrisdale Aged Care →
                </Link>
                <Link
                  href="/locations/canning-vale"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  Canning Vale →
                </Link>
                <Link
                  href="/locations/armadale"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  City of Armadale →
                </Link>
                <Link
                  href="/locations/gosnells"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  City of Gosnells →
                </Link>
                <Link
                  href="/locations/south-perth"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  South Perth →
                </Link>
                {[
                  ['piara-waters', 'Piara Waters'],
                  ['southern-river', 'Southern River'],
                  ['thornlie', 'Thornlie'],
                  ['kelmscott', 'Kelmscott'],
                  ['willetton', 'Willetton'],
                  ['cockburn-central', 'Cockburn Central'],
                  ['melville', 'Melville'],
                  ['baldivis', 'Baldivis'],
                ].map(([slug, name]) => (
                  <Link
                    key={slug}
                    href={`/locations/${slug}`}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                  >
                    {name} →
                  </Link>
                ))}
                <Link
                  href="/locations"
                  className="px-4 py-2 rounded-xl bg-teal-accent text-navy font-bold text-xs hover:bg-teal-300 transition-colors"
                >
                  View All Perth Suburbs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-py bg-surface border-t border-border">
        <div className="section-container max-w-3xl">
          <div className="text-center mb-10">
            <p className="section-label">Questions & Answers</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-extrabold mt-1">
              Frequently Asked Questions About Aged Care at Home
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="card-base p-6 bg-white border border-border">
                <h3 className="font-bold text-navy text-base mb-2">{faq.question}</h3>
                <p className="text-body text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrustCredibilityStrip />

      {/* CTA Section */}
      <CTASection
        title="Speak with a Perth Registered Nurse Today"
        description="Call 1300 919 663 or send an enquiry to discuss how we can support your parent to live comfortably at home."
      />
    </>
  )
}
