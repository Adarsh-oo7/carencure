import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { CTASection } from '@/components/sections/cta'
import { ServicePageSchema, BreadcrumbSchema } from '@/components/schema'
import { FundedCareSection } from '@/components/sections/funded-care-section'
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
    absolute: 'Our Nursing & Aged Care Services | Home Care Perth | Care N Cure',
  },
  description:
    'Comprehensive nurse-led home care & aged care in Perth. Private nursing, aged care at home, NDIS nursing, wound care, physiotherapy, dietitian & HCP management. Call 1300 919 663.',
  alternates: { canonical: 'https://carencure.com.au/services' },
  openGraph: {
    title: 'Our Nursing & Aged Care Services | Home Care Perth | Care N Cure',
    description:
      'Comprehensive nurse-led home care & aged care in Perth. Private nursing, aged care at home, NDIS nursing, wound care, physiotherapy, dietitian & HCP management.',
    url: 'https://carencure.com.au/services',
  },
}

const services = [
  {
    id: 'service-aged-care-at-home',
    title: 'Aged Care at Home Perth',
    description:
      'AHPRA registered nurse-led aged care in-home support, Home Care Package guidance, Support at Home, and daily living coordination across Perth.',
    href: '/aged-care-at-home-perth',
    icon: HeartHandshake,
    highlight: true,
  },
  {
    id: 'service-elderly-care',
    title: 'Elderly Care at Home',
    description:
      'Dedicated nurse coordinators for aging parents. Medication safety, health monitoring, chronic disease management, and regular family updates.',
    href: '/private-nursing/elderly-care',
    icon: Heart,
    highlight: true,
  },
  {
    id: 'service-your-dedicated-nurse',
    title: 'Your Dedicated Nurse™',
    description:
      'One client. One nurse coordinator. A single registered nurse who learns your history, builds a relationship with your family, and stays with you across every visit.',
    href: '/your-dedicated-nurse',
    icon: Stethoscope,
    highlight: true,
  },
  {
    id: 'service-ndis-nursing',
    title: 'NDIS Nursing Care',
    description:
      'Clinical registered nurse support for NDIS participants with complex health requirements, continence assessments, catheter care, and enteral nutrition.',
    href: '/ndis-nursing',
    icon: ShieldCheck,
  },
  {
    id: 'service-private-nursing',
    title: 'Private Nursing at Home',
    description:
      'On-demand registered nurse visits for clinical assessments, health monitoring, injections, catheter care, and acute nursing needs.',
    href: '/private-nursing',
    icon: Activity,
  },
  {
    id: 'service-personal-care',
    title: 'Personal Care at Home',
    description:
      'Gentle, respectful showering, grooming, dressing, and hygiene support supervised by Registered Nurse coordinators.',
    href: '/personal-care',
    icon: UserCheck,
  },
  {
    id: 'service-homecare-packages',
    title: 'Home Care Packages (HCP)',
    description:
      'Government-funded HCP Level 1–4 coordination managed by registered nurses. Transparent fees, no exit charges, and partnership with Trilogy Care.',
    href: '/homecare-packages',
    icon: Package,
  },
  {
    id: 'service-support-at-home',
    title: 'Support at Home Program',
    description:
      'Daily living assistance including personal care, domestic support, shopping, and clinical coordination under the Australian Support at Home framework.',
    href: '/support-at-home',
    icon: Home,
  },
  {
    id: 'service-physiotherapy',
    title: 'Physiotherapy at Home',
    description:
      'Experienced mobile physiotherapists visiting your home across Perth for post-surgery rehab, falls prevention, and mobility restoration.',
    href: '/physiotherapy',
    icon: PersonStanding,
  },
  {
    id: 'service-nutritionist',
    title: 'Nutritionist & Dietitian',
    description:
      'Accredited Practising Dietitians for diabetic meal planning, dysphagia diets, involuntary weight loss, and aged care nutritional care.',
    href: '/nutritionist',
    icon: Apple,
  },
  {
    id: 'service-post-hospital-care',
    title: 'Post-Hospital Recovery Care',
    description:
      'Safe, supported transitions from hospital to home. Our nurses coordinate with discharge teams and provide clinical oversight during your recovery.',
    href: '/post-hospital-care',
    icon: HeartPulse,
  },
  {
    id: 'service-wound-care',
    title: 'Wound Care & Sterile Dressings',
    description:
      'Sterile dressing changes, post-surgical wound management, skin tear repair, chronic ulcer care, and infection prevention using advanced wound products.',
    href: '/wound-care',
    icon: Bandage,
  },
  {
    id: 'service-medication-management',
    title: 'Medication Management & Injections',
    description:
      'Registered nurse administration of medications, Webster pack setup, medication reconciliation, and monitoring for side effects and drug interactions.',
    href: '/medication-management',
    icon: Pill,
  },
  {
    id: 'service-community-nursing',
    title: 'Community Nursing & Clinical Assessments',
    description:
      'Comprehensive RN-led clinical health assessments, ongoing community nursing visits, catheter care, injections, and GP care coordination across Perth.',
    href: '/community-nursing',
    icon: Stethoscope,
  },
  {
    id: 'service-companion-care',
    title: 'Companion Care',
    description:
      'Social engagement, emotional support, transport assistance, and daily companionship — all under registered nurse oversight to monitor wellbeing.',
    href: '/companion-care',
    icon: HeartHandshake,
  },
  {
    id: 'service-palliative-care',
    title: 'Palliative & End-of-Life Home Care',
    description:
      'Dignified pain & symptom monitoring, syringe driver checks, pressure protection, and family respite at home alongside your GP and palliative team.',
    href: '/palliative-care-perth',
    icon: Heart,
  },
  {
    id: 'service-dementia-care',
    title: 'Dementia & Memory Support Nursing',
    description:
      'Consistent One Dedicated Nurse model to reduce sundowning distress, screen early for UTIs/delirium, and protect medication safety at home.',
    href: '/dementia-care-perth',
    icon: UserCheck,
  },
  {
    id: 'service-catheter-care',
    title: 'Catheter & Continence Care',
    description:
      'Aseptic indwelling (IDC) & suprapubic (SPC) catheter changes, irrigation protocols, and CAUTI prevention in your own Perth home.',
    href: '/catheter-care-perth',
    icon: Activity,
  },
  {
    id: 'service-respite-care',
    title: 'In-Home Respite Care Perth',
    description:
      'Flexible nurse-led carer relief, dementia respite, and urgent 24–48h family support at home without disruptive facility stays.',
    href: '/respite-care-perth',
    icon: HeartHandshake,
  },
  {
    id: 'service-chronic-disease',
    title: 'Chronic Disease Management & Health Monitoring',
    description:
      'Structured Registered Nurse monitoring for diabetes, cardiac, respiratory, and chronic conditions — detecting early deterioration before hospitalisation.',
    href: '/registered-nurses-clinical-care-services',
    icon: HeartPulse,
  },
  {
    id: 'service-complex-care',
    title: 'Ongoing Complex Clinical Nursing Support',
    description:
      'Continuous 1-on-1 Registered Nurse clinical care, high-intensity disability/aged care nursing, and dedicated care coordination for complex health needs.',
    href: '/your-dedicated-nurse',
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
              One practice. Every nursing need covered.
            </h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed mt-4">
              Care N Cure is a Perth-based in-home nursing practice led by Jinu — a
              registered nurse with over a decade of clinical experience. Unlike large
              agencies, every service we offer is clinically guided. You get nurses, not support
              workers acting as nurses.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map(({ id, title, description, href, icon: Icon, highlight }) => (
              <Link
                key={id}
                id={id}
                href={href}
                className={`card-base p-6 flex flex-col gap-4 group transition-all hover:shadow-lg hover:-translate-y-0.5 ${
                  highlight ? 'border-2 border-teal-accent/60 bg-white' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-surface group-hover:bg-teal-accent/10 transition-colors">
                    <Icon className="w-5 h-5 text-teal-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-navy font-bold text-base mb-1 leading-snug">
                      {title}
                    </h3>
                    {highlight && (
                      <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded bg-teal-accent/10 text-teal-accent mb-1">
                        Signature Service
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-body text-sm leading-relaxed">{description}</p>
                <div className="flex items-center gap-1 text-teal-accent text-sm font-semibold mt-auto">
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

      <CTASection
        title="Not sure which service you need?"
        description="Call us — speak directly with a registered nurse who will discuss your situation and outline appropriate care options."
        secondaryLink={{ text: 'Contact Us', href: '/contact' }}
      />
    </>
  )
}
