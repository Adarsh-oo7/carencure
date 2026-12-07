import Link from 'next/link'
import {
  Bandage,
  Pill,
  Heart,
  Activity,
  ArrowRight,
  HeartHandshake,
  Award,
  Home,
  ShieldCheck,
  UserCheck,
  Apple,
  Stethoscope,
  HeartPulse,
} from 'lucide-react'

const services = [
  {
    id: 'service-aged-care',
    icon: HeartHandshake,
    title: 'Aged Care at Home Perth',
    description: 'AHPRA registered nurse-led aged care in-home support, Home Care Package guidance, Support at Home, and daily living coordination.',
    href: '/aged-care-at-home-perth',
    image: '/images/services/aged-care.webp',
    imageAlt: 'Registered nurse chatting warmly with an older woman in a sunlit Perth living room',
    colour: '#E0F2F1',
    iconColour: '#0D9488',
  },
  {
    id: 'service-private-nursing',
    icon: Home,
    title: 'Private Nursing at Home',
    description: 'A registered nurse, at your home, on your schedule. For adults recovering from illness, surgery, or living with chronic conditions.',
    href: '/private-nursing',
    image: '/images/services/private-nursing.webp',
    imageAlt: 'Private Registered Nurse checking blood pressure for an older client in Perth',
    colour: '#EAF6F0',
    iconColour: '#27AE60',
  },
  {
    id: 'service-elderly-care',
    icon: Heart,
    title: 'Elderly Care at Home',
    description: 'Dedicated nurse coordinators for aging parents. Medication safety, health monitoring, chronic disease support, and transparent family updates.',
    href: '/private-nursing/elderly-care',
    image: '/images/services/elderly-care.webp',
    imageAlt: 'Registered nurse explaining a personalised care plan to an elderly parent and daughter',
    colour: '#FDE8EF',
    iconColour: '#C0392B',
  },
  {
    id: 'service-ndis-nursing',
    icon: ShieldCheck,
    title: 'NDIS Nursing Care',
    description: 'Registered nurse support for NDIS participants with complex clinical requirements, continence assessments, and catheter management.',
    href: '/ndis-nursing',
    image: '/images/services/ndis-nursing.webp',
    imageAlt: 'Australian Registered Nurse providing clinical stethoscope assessment for an NDIS participant',
    colour: '#F5EEF8',
    iconColour: '#8E44AD',
  },
  {
    id: 'service-personal-care',
    icon: UserCheck,
    title: 'Personal Care at Home',
    description: 'Gentle, respectful showering, grooming, dressing, and hygiene support supervised by Registered Nurse coordinators.',
    href: '/personal-care',
    image: '/images/services/personal-care.webp',
    imageAlt: 'In-home nurse and care coordinator supporting comfortable daily living at home',
    colour: '#FFF7ED',
    iconColour: '#EA580C',
  },
  {
    id: 'service-homecare-packages',
    icon: Award,
    title: 'Home Care Packages (HCP)',
    description: 'Coordinated government-funded care (HCP Levels 1–4) partnering with Trilogy Care and self-managed providers with zero lock-in contracts.',
    href: '/homecare-packages',
    image: '/images/services/hcp-packages.webp',
    imageAlt: 'Nurse coordinator reviewing Home Care Package budget and support options with family',
    colour: '#FEF9E7',
    iconColour: '#D4AC0D',
  },
  {
    id: 'service-physiotherapy',
    icon: Activity,
    title: 'Physiotherapy at Home',
    description: 'Experienced mobile physiotherapists visiting your home across Perth for post-surgery rehab, falls prevention, and mobility restoration.',
    href: '/physiotherapy',
    image: '/images/services/physiotherapy.webp',
    imageAlt: 'Clinician guiding balance and mobility exercises in an Australian home hallway',
    colour: '#EFF6FF',
    iconColour: '#2563EB',
  },
  {
    id: 'service-nutritionist',
    icon: Apple,
    title: 'Nutritionist & Dietitian',
    description: 'Accredited Practising Dietitians for diabetic meal planning, dysphagia diets, involuntary weight loss, and aged care nutritional care.',
    href: '/nutritionist',
    image: '/images/services/nutrition-support.webp',
    imageAlt: 'Nutrition and meal planning consultation at an older adult’s kitchen counter',
    colour: '#F0FDF4',
    iconColour: '#16A34A',
  },
  {
    id: 'service-wound-care',
    icon: Bandage,
    title: 'Wound Care with Clinical Oversight',
    description: 'Sterile surgical wound dressings, skin tear treatments, chronic ulcer management, and healing progression tracking by AHPRA nurses.',
    href: '/wound-care',
    image: '/images/services/wound-care.webp',
    imageAlt: 'Registered Nurse applying a sterile forearm wound bandage with clinical hygiene kit',
    colour: '#FDF2E9',
    iconColour: '#E67E22',
  },
  {
    id: 'service-medication',
    icon: Pill,
    title: 'Medication Safety & Injections',
    description: 'Webster-pack administration, insulin, Clexane injections, and vital sign monitoring to catch health deterioration early.',
    href: '/medication-management',
    image: '/images/services/medication.webp',
    imageAlt: 'Registered Nurse reviewing a weekly Webster-pak medication folder and blood pressure monitor',
    colour: '#F3E8FF',
    iconColour: '#7E22CE',
  },
  {
    id: 'service-hospital-support',
    icon: Stethoscope,
    title: 'Post-Hospital Recovery Care',
    description: 'Smooth, safe transitions from Perth hospitals back home with rapid 24–48h clinical nurse intake and doctor coordination.',
    href: '/post-hospital-care',
    image: '/images/services/post-hospital.webp',
    imageAlt: 'Nurse performing gentle post-operative dressing care at home following hospital discharge',
    colour: '#E8F4FD',
    iconColour: '#2980B9',
  },
  {
    id: 'service-support-at-home',
    icon: HeartHandshake,
    title: 'Support at Home Program',
    description: 'Navigating the Australian Government new Support at Home system with 0% clinical co-pay and zero travel surcharges.',
    href: '/support-at-home',
    image: '/images/services/dedicated-nurse.webp',
    imageAlt: 'Support at Home nurse coordinator reviewing schedule with older Perth client',
    colour: '#ECFDF5',
    iconColour: '#059669',
  },
  {
    id: 'service-dementia-care',
    icon: Heart,
    title: 'Dementia Care at Home',
    description: 'Calm, familiar memory support by One Dedicated Registered Nurse — preventing the stress of rotating casual strangers.',
    href: '/dementia-care-perth',
    image: '/images/services/dementia-respite.webp',
    imageAlt: 'Compassionate Registered Nurse holding an elderly mother’s hand calmly at home',
    colour: '#FCE7F3',
    iconColour: '#BE185D',
  },
  {
    id: 'service-palliative-care',
    icon: HeartPulse,
    title: 'Palliative Home Nursing',
    description: 'Comfort-focused end-of-life nursing, pain protocol & syringe driver checks, and family respite in your own Perth home.',
    href: '/palliative-care-perth',
    image: '/images/services/dementia-respite.webp',
    imageAlt: 'Calm palliative home nursing support alongside family members in Perth',
    colour: '#EEF2FF',
    iconColour: '#4338CA',
  },
  {
    id: 'service-catheter-care',
    icon: Stethoscope,
    title: 'Catheter & Continence Care',
    description: 'Discreet, aseptic IDC & SPC catheter replacements, bladder flushes, and CAUTI screening in the comfort of home.',
    href: '/catheter-care-perth',
    image: '/images/services/catheter-clinical.webp',
    imageAlt: 'Aseptic sterile clinical nursing kit prepared safely for in-home procedure',
    colour: '#F0FDFA',
    iconColour: '#0F766E',
  },
  {
    id: 'service-respite-care',
    icon: HeartHandshake,
    title: 'In-Home Respite Care Perth',
    description: 'Nurse-led carer relief, dementia respite, and urgent 24–48h family support at home without disruptive facility stays.',
    href: '/respite-care-perth',
    image: '/images/services/elderly-care.webp',
    imageAlt: 'Family members supported with in-home nurse respite care',
    colour: '#FEF2F2',
    iconColour: '#DC2626',
  },
  {
    id: 'service-community-nursing',
    icon: Stethoscope,
    title: 'Community Nursing & Assessments',
    description: 'Comprehensive in-home clinical nursing assessments, vital signs tracking, GP liaison, and ongoing complex care support.',
    href: '/community-nursing',
    image: '/images/services/community-clinical.webp',
    imageAlt: 'Registered Nurse performing a comprehensive clinical assessment using pulse oximeter',
    colour: '#EFF6FF',
    iconColour: '#1D4ED8',
  },
  {
    id: 'service-chronic-disease',
    icon: HeartPulse,
    title: 'Chronic Disease & Complex Care',
    description: 'Ongoing Registered Nurse health monitoring, diabetes/cardiac/respiratory oversight, and dedicated clinical care for complex needs.',
    href: '/registered-nurses-clinical-care-services',
    image: '/images/services/chronic-monitoring.webp',
    imageAlt: 'Registered Nurse reviewing chronic condition medications and glucometer logs at home',
    colour: '#ECFEFF',
    iconColour: '#0E7490',
  },
]

export function ServicesGrid() {
  return (
    <section className="section-py bg-surface" aria-labelledby="services-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="section-label mb-3">Comprehensive In-Home Health &amp; Aged Care</p>
          <h2 id="services-heading" className="text-navy mb-4">
            We don&apos;t just &ldquo;send carers&rdquo;
          </h2>
          <div className="section-divider mx-auto" />
          <p className="text-body max-w-2xl mx-auto text-lg font-medium">
            We provide nurse-led oversight of your care at home. Explore our specialized services across Perth:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto">
          {services.map(({ id, icon: Icon, title, description, href, image, imageAlt, colour, iconColour }) => (
            <div
              key={id}
              id={id}
              className="card-base overflow-hidden service-card flex flex-col justify-between group hover:shadow-xl transition-all duration-300 border border-slate-200/80 hover:border-teal-border relative bg-white"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={image}
                    alt={imageAlt}
                    width={640}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute bottom-3 left-3 w-10 h-10 rounded-xl flex items-center justify-center shadow-md border border-white/70"
                    style={{ background: colour }}
                  >
                    <Icon className="w-5 h-5" style={{ color: iconColour }} />
                  </div>
                </div>
                <div className="p-5 sm:p-6 pb-0">
                  <h3 className="text-navy mb-2 font-bold text-lg leading-tight">
                    <Link href={href} className="before:absolute before:inset-0 hover:text-teal-text transition-colors">
                      {title}
                    </Link>
                  </h3>
                  <p className="text-body text-sm leading-relaxed">{description}</p>
                </div>
              </div>
              <div
                className="flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all px-5 sm:px-6 pb-5 pt-4 text-teal-text"
              >
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
