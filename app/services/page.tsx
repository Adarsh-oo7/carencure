import type { Metadata } from 'next'
import Link from 'next/link'
import { buildSocialMeta } from '@/lib/seo'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema, BreadcrumbSchema } from '@/components/schema'
import { FundedCareSection } from '@/components/sections/funded-care-section'
import { ServiceAreas } from '@/components/sections/service-areas'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import {
  HeartPulse,
  Bandage,
  Pill,
  Activity,
  PersonStanding,
  HeartHandshake,
  Home,
  Package,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Apple,
  Heart,
} from 'lucide-react'

export const metadata: Metadata = {
  title: {
    absolute: 'Perth Home Nursing & Aged Care Services | Care N Cure',
  },
  description:
    'Browse Perth home nursing, aged care, NDIS nursing, wound care, post-hospital care, physiotherapy and dietitian services. Ask about care at home.',
  alternates: { canonical: 'https://carencure.com.au/services' },
  ...buildSocialMeta({
    title: 'Perth Home Nursing & Aged Care Services | Care N Cure',
    description:
      'Browse Perth home nursing, aged care, NDIS nursing, wound care, post-hospital care, physiotherapy and dietitian services. Ask about care at home.',
    path: '/services',
  }),
}

const services = [
  {
    id: 'service-aged-care-at-home',
    title: 'Aged Care at Home Perth',
    description:
      'AHPRA registered nurse-led aged care in-home support, Home Care Package guidance, Support at Home, and daily living coordination across Perth.',
    href: '/aged-care-at-home-perth',
    image: '/images/services/aged-care.webp',
    icon: HeartHandshake,
    highlight: true,
  },
  {
    id: 'service-elderly-care',
    title: 'Elderly Care at Home',
    description:
      'Dedicated nurse coordinators for aging parents. Medication safety, health monitoring, chronic disease management, and regular family updates.',
    href: '/private-nursing/elderly-care',
    image: '/images/services/elderly-care.webp',
    icon: Heart,
    highlight: true,
  },
  {
    id: 'service-your-dedicated-nurse',
    title: 'Your Dedicated Nurse™',
    description:
      'One client. One nurse coordinator. A single registered nurse who learns your history, builds a relationship with your family, and stays with you across every visit.',
    href: '/your-dedicated-nurse',
    image: '/images/services/dedicated-nurse.webp',
    icon: Stethoscope,
    highlight: true,
  },
  {
    id: 'service-ndis-nursing',
    title: 'NDIS Nursing Care',
    description:
      'Clinical registered nurse support for NDIS participants with complex health requirements, continence assessments, catheter care, and enteral nutrition.',
    href: '/ndis-nursing',
    image: '/images/services/ndis-nursing.webp',
    icon: ShieldCheck,
  },
  {
    id: 'service-private-nursing',
    title: 'Private Nursing at Home',
    description:
      'Registered nurse visits by arrangement for assessment, health monitoring, injections, and catheter care. This is not an emergency service.',
    href: '/private-nursing',
    image: '/images/services/private-nursing.webp',
    icon: Activity,
  },
  {
    id: 'service-after-hours-nursing',
    title: 'After-Hours & Overnight Nursing',
    description: 'Ask about planned evening, weekend or extended nursing shifts. Phone enquiries and nursing support available 24/7; visits by arrangement.',
    href: '/after-hours-nursing-perth',
    image: '/images/services/private-nursing.webp',
    icon: Stethoscope,
  },
  {
    id: 'service-personal-care',
    title: 'Personal Care at Home',
    description:
      'Gentle, respectful showering, grooming, dressing, and hygiene support supervised by Registered Nurse coordinators.',
    href: '/personal-care',
    image: '/images/services/personal-care.webp',
    icon: UserCheck,
  },
  {
    id: 'service-homecare-packages',
    title: 'Home Care Packages (HCP)',
    description:
      'Guidance on the move from Home Care Packages to Support at Home and what your registered provider can arrange.',
    href: '/homecare-packages',
    image: '/images/services/hcp-packages.webp',
    icon: Package,
  },
  {
    id: 'service-support-at-home',
    title: 'Support at Home Nursing Guidance',
    description:
      'Ask your registered Support at Home provider whether nursing support can be arranged. Private visits can be discussed separately.',
    href: '/support-at-home',
    image: '/images/services/aged-care.webp',
    icon: Home,
  },
  {
    id: 'service-physiotherapy',
    title: 'Physiotherapy at Home',
    description:
      'Experienced mobile physiotherapists visiting your home across Perth for post-surgery rehab, falls prevention, and mobility restoration.',
    href: '/physiotherapy',
    image: '/images/services/physiotherapy.webp',
    icon: PersonStanding,
  },
  {
    id: 'service-nutritionist',
    title: 'Nutritionist & Dietitian',
    description:
      'Accredited Practising Dietitians for diabetic meal planning, dysphagia diets, involuntary weight loss, and aged care nutritional care.',
    href: '/nutritionist',
    image: '/images/services/nutrition-support.webp',
    icon: Apple,
  },
  {
    id: 'service-post-hospital-care',
    title: 'Post-Hospital Recovery Care',
    description:
      'Safe, supported transitions from hospital to home. Our nurses coordinate with discharge teams and provide clinical oversight during your recovery.',
    href: '/post-hospital-care',
    image: '/images/services/post-hospital.webp',
    icon: HeartPulse,
  },
  {
    id: 'service-wound-care',
    title: 'Wound Care & Sterile Dressings',
    description:
      'Sterile dressing changes, post-surgical wound management, skin tear repair, chronic ulcer care, and infection prevention using advanced wound products.',
    href: '/wound-care',
    image: '/images/services/wound-care.webp',
    icon: Bandage,
  },
  {
    id: 'service-medication-management',
    title: 'Medication Management & Injections',
    description:
      'Registered nurse administration of medications, Webster pack setup, medication reconciliation, and monitoring for side effects and drug interactions.',
    href: '/medication-management',
    image: '/images/services/medication.webp',
    icon: Pill,
  },
  {
    id: 'service-community-nursing',
    title: 'Community Nursing & Clinical Assessments',
    description:
      'Comprehensive RN-led clinical health assessments, ongoing community nursing visits, catheter care, injections, and GP care coordination across Perth.',
    href: '/community-nursing',
    image: '/images/services/community-clinical.webp',
    icon: Stethoscope,
  },
  {
    id: 'service-companion-care',
    title: 'Companion Care',
    description:
      'Social engagement, emotional support, transport assistance, and daily companionship — all under registered nurse oversight to monitor wellbeing.',
    href: '/companion-care',
    image: '/images/services/aged-care.webp',
    icon: HeartHandshake,
  },
  {
    id: 'service-palliative-care',
    title: 'Palliative & End-of-Life Home Care',
    description:
      'Dignified pain & symptom monitoring, syringe driver checks, pressure protection, and family respite at home alongside your GP and palliative team.',
    href: '/palliative-care-perth',
    image: '/images/services/dementia-respite.webp',
    icon: Heart,
  },
  {
    id: 'service-dementia-care',
    title: 'Dementia & Memory Support Nursing',
    description:
      'Consistent One Dedicated Nurse model to reduce sundowning distress, screen early for UTIs/delirium, and protect medication safety at home.',
    href: '/dementia-care-perth',
    image: '/images/services/dementia-respite.webp',
    icon: UserCheck,
  },
  {
    id: 'service-catheter-care',
    title: 'Catheter & Continence Care',
    description:
      'Aseptic indwelling (IDC) & suprapubic (SPC) catheter changes, irrigation protocols, and CAUTI prevention in your own Perth home.',
    href: '/catheter-care-perth',
    image: '/images/services/catheter-clinical.webp',
    icon: Activity,
  },
  {
    id: 'service-respite-care',
    title: 'In-Home Respite Care Perth',
    description:
      'Flexible nurse-led carer relief, dementia respite, and planned family support at home without disruptive facility stays.',
    href: '/respite-care-perth',
    image: '/images/services/elderly-care.webp',
    icon: HeartHandshake,
  },
  {
    id: 'service-chronic-disease',
    title: 'Chronic Disease Management & Health Monitoring',
    description:
      'Structured Registered Nurse monitoring for diabetes, cardiac, respiratory, and chronic conditions — detecting early deterioration before hospitalisation.',
    href: '/registered-nurses-clinical-care-services',
    image: '/images/services/chronic-monitoring.webp',
    icon: HeartPulse,
  },
  {
    id: 'service-mobility-support',
    title: 'Mobility Support at Home',
    description: 'Explore help with mobility and day-to-day movement at home, with care tailored after assessment.',
    href: '/mobility-support',
    image: '/images/services/physiotherapy.webp',
    icon: PersonStanding,
  },
  {
    id: 'service-hospital-referrals',
    title: 'Hospital Discharge Nursing & Referrals',
    description: 'Find the referral route for families, discharge planners, GPs and allied health teams arranging nursing at home.',
    href: '/hospital-discharge-care-perth',
    image: '/images/services/post-hospital.webp',
    icon: HeartPulse,
  },
  {
    id: 'service-complex-care',
    title: 'Ongoing Complex Clinical Nursing Support',
    description:
      'Continuous 1-on-1 Registered Nurse clinical care, high-intensity disability/aged care nursing, and dedicated care coordination for complex health needs.',
    href: '/your-dedicated-nurse',
    image: '/images/services/dedicated-nurse.webp',
    icon: Stethoscope,
  },
]

export default function ServicesPage() {
  return (
    <>
      <ServicePageSchema
        serviceName="Our Nursing Services | Home Care Perth | Care N Cure"
        description="Full range of registered nurse home care services. Private nursing, wound care, medication management, post-hospital care & Home Care Package coordination."
        url="/services"
        procedureType="Home Nursing Services Overview"
        breadcrumb={[
          { name: 'Home', item: 'https://carencure.com.au/' },
          { name: 'Services', item: 'https://carencure.com.au/services' },
        ]}
      />

      <PageHeader
        title="Our Nursing Services"
        subtitle="Every service is delivered by — or under the clinical oversight of — a fully registered nurse."
        breadcrumbItems={[{ name: 'Services', href: '/services' }]}
        label="Clinical Home Nursing"
      />

      {/* Intro */}
      <section className="section-py bg-surface">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="section-label mb-2">What We Offer</p>
            <h2 className="text-navy font-bold mb-4">
              Find the right home care or nursing service
            </h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed mt-4">
              Care N Cure is a Perth-based in-home nursing practice led by Jinu — a
              registered nurse with over a decade of clinical experience. Unlike large
              agencies, every service we offer is clinically guided. You get nurses, not support
              workers acting as nurses.
            </p>
          </div>

          <p className="max-w-3xl mx-auto mb-9 text-center text-body text-sm">
            Check local coverage in{' '}
            <Link className="text-teal-text font-semibold hover:underline" href="/locations/gosnells">Gosnells</Link>,{' '}
            <Link className="text-teal-text font-semibold hover:underline" href="/locations/canning-vale">Canning Vale</Link>,{' '}
            <Link className="text-teal-text font-semibold hover:underline" href="/locations/armadale">Armadale</Link> or{' '}
            <Link className="text-teal-text font-semibold hover:underline" href="/locations/harrisdale">Harrisdale</Link>. For other areas, see{' '}
            <Link className="text-teal-text font-semibold hover:underline" href="/locations">Perth service locations</Link> or{' '}
            <Link className="text-teal-text font-semibold hover:underline" href="/funded-care">check funding pathways</Link> before booking.
          </p>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map(({ id, title, description, href, image, icon: Icon, highlight }) => (
              <Link
                key={id}
                id={id}
                href={href}
                className={`card-base overflow-hidden flex flex-col group transition-all hover:shadow-xl hover:-translate-y-0.5 bg-white ${
                  highlight ? 'border-2 border-teal-accent/60' : 'border border-border'
                }`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={image}
                    alt={title}
                    width={640}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl flex items-center justify-center bg-white/95 shadow-md">
                    <Icon className="w-5 h-5 text-teal-text" />
                  </div>
                  {highlight && (
                    <span className="absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-navy/90 text-teal-accent shadow-xs">
                      Signature Service
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <h3 className="text-navy font-bold text-base leading-snug group-hover:text-teal-text transition-colors">
                    {title}
                  </h3>
                  <p className="text-body text-sm leading-relaxed flex-1">{description}</p>
                  <div className="flex items-center gap-1 text-teal-text text-sm font-semibold mt-auto pt-2">
                    Learn more
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why RNs matter */}
      <section className="section-py bg-white border-t border-border">
        <div className="section-container max-w-4xl">
          <div className="text-center mb-8">
            <p className="section-label mb-2">Why It Matters</p>
            <h2 className="text-navy font-bold">Registered Nurse vs. Support Worker</h2>
            <div className="section-divider mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-base p-6 border-2 border-teal-accent/40">
              <h4 className="text-navy font-bold mb-3">✅ Care N Cure (Registered Nurse)</h4>
              <ul className="space-y-2 text-body text-sm">
                <li>• University-qualified clinical nurse</li>
                <li>• Can administer medications and injections</li>
                <li>• Performs clinical wound assessments</li>
                <li>• Recognises deterioration and escalates immediately</li>
                <li>• Legally accountable for clinical decisions</li>
                <li>• Coordinates directly with your GP and specialists</li>
              </ul>
            </div>
            <div className="card-base p-6 border border-border bg-surface">
              <h4 className="text-navy font-bold mb-3">⚠ Typical Agency (Support Worker)</h4>
              <ul className="space-y-2 text-body text-sm">
                <li>• Certificate III / IV qualification only</li>
                <li>• Cannot administer medications independently</li>
                <li>• Not trained in clinical wound assessment</li>
                <li>• Limited capacity to identify clinical deterioration</li>
                <li>• No clinical accountability</li>
                <li>• Rarely communicates with your treating team</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FundedCareSection />

      <ServiceAreas />

      <TrustCredibilityStrip />

      <CTASection
        title="Not sure which service you need?"
        description="Call us — speak directly with a registered nurse who will discuss your situation and outline appropriate care options."
        secondaryLink={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  )
}
