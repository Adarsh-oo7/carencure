export interface GovernmentProgramItem {
  id: string
  title: string
  shortLabel: string
  summary: string
  href: string
}

export const GOVERNMENT_FUNDED_PROGRAMS: GovernmentProgramItem[] = [
  {
    id: 'program-ndis',
    title: 'National Disability Insurance Scheme (NDIS)',
    shortLabel: 'Plan & Self-Managed',
    summary: 'Disability-related nursing, complex care and personal support.',
    href: '/ndis-nursing',
  },
  {
    id: 'program-sah',
    title: 'Support at Home Program',
    shortLabel: 'Registered Provider Pathway',
    summary: 'Government-funded aged care services, including nursing and personal care for eligible older Australians.',
    href: '/support-at-home',
  },
  {
    id: 'program-chsp',
    title: 'Commonwealth Home Support Programme (CHSP)',
    shortLabel: 'Entry-Level Aged Care',
    summary: 'Entry-level aged care services and support to help older people remain independent at home.',
    href: '/funded-care',
  },
  {
    id: 'program-aged-care',
    title: 'Aged Care Services',
    shortLabel: 'Nurse-Led Perth Care',
    summary: 'In-home nursing, clinical care, personal care and support for older Australians.',
    href: '/aged-care-at-home-perth',
  },
  {
    id: 'program-dva',
    title: "Department of Veterans' Affairs (DVA)",
    shortLabel: 'Veterans Support',
    summary: 'Ask your GP or DVA about eligibility and authorised providers.',
    href: '/funded-care',
  },
  {
    id: 'program-workers-comp',
    title: 'Workers Compensation',
    shortLabel: 'Check Insurer Approval',
    summary: 'Ask your insurer about approval before arranging nursing after a workplace injury.',
    href: '/wound-care',
  },
  {
    id: 'program-motor-injury',
    title: 'Motor Injury Insurance',
    shortLabel: 'Rehab & Post-MVA',
    summary: 'Confirm eligibility and billing with your insurer before booking care after a road injury.',
    href: '/post-hospital-care',
  },
]

export const NURSING_HOME_CARE_CAPABILITIES: { label: string; href?: string }[] = [
  { label: 'Community nursing and comprehensive clinical assessments', href: '/community-nursing' },
  { label: 'Wound care and complex wound management', href: '/wound-care' },
  { label: 'Medication management and administration', href: '/medication-management' },
  { label: 'Catheter and continence care', href: '/catheter-care-perth' },
  { label: 'Post-hospital discharge and recovery nursing', href: '/hospital-discharge-care-perth' },
  { label: 'Chronic disease management and health monitoring', href: '/registered-nurses-clinical-care-services' },
  { label: 'NDIS and aged care nursing services', href: '/ndis-nursing' },
  { label: 'Ongoing clinical nursing support for clients with complex care needs', href: '/your-dedicated-nurse' },
  { label: 'Diabetes management and insulin monitoring', href: '/ndis-nursing/diabetes-insulin' },
  { label: 'Pressure injury prevention and management', href: '/ndis-nursing/wound-pressure-care' },
  { label: 'Palliative and end-of-life nursing care', href: '/palliative-care-perth' },
  { label: 'Post-operative nursing and recovery coordination', href: '/post-hospital-care' },
  { label: 'Personal care and daily living assistance', href: '/personal-care' },
  { label: 'Showering, hygiene and mobility assistance', href: '/mobility-support' },
  { label: 'Dementia and memory nursing support at home', href: '/dementia-care-perth' },
  { label: 'Nursing education and support for families and carers', href: '/respite-care-perth' },
]

export interface FundedLevelSlide {
  id: string
  category: 'sah' | 'ndis' | 'other'
  badge: string
  title: string
  summary: string
  highlights: string[]
  href: string
  ctaLabel: string
}

export const FUNDED_LEVEL_SLIDES: FundedLevelSlide[] = [
  {
    id: 'slide-sah-1-2',
    category: 'sah',
    badge: 'Support at Home · Levels 1–2',
    title: 'Classifications 1 & 2 — Entry Clinical Support',
    summary:
      'Periodic Registered Nurse assessments, vitals tracking, medication checks, and preventive home care oversight.',
    highlights: ['Baseline RN wellness & skin checks', 'GP handover updates', 'Check arrangement with your registered provider'],
    href: '/support-at-home/clinical-nursing',
    ctaLabel: 'Levels 1–2 Guide',
  },
  {
    id: 'slide-sah-3-4',
    category: 'sah',
    badge: 'Support at Home · Levels 3–4',
    title: 'Classifications 3 & 4 — Ongoing Home Nursing',
    summary:
      'Regular RN visits for chronic disease monitoring, Webster-pak safety, injections, and mobility support.',
    highlights: ['Chronic diabetes, cardiac & respiratory checks', 'Dressing & medication supervision', 'Consistent Dedicated RN Coordinator'],
    href: '/support-at-home',
    ctaLabel: 'Levels 3–4 Details',
  },
  {
    id: 'slide-sah-5-6',
    category: 'sah',
    badge: 'Support at Home · Levels 5–6',
    title: 'Classifications 5 & 6 — Complex Clinical Care',
    summary:
      'Higher-frequency sterile wound care, catheter & continence nursing, and post-hospital recovery coordination.',
    highlights: ['Complex surgical & ulcer dressings', 'IDC / SPC catheter & stoma oversight', 'Post-discharge GP liaison'],
    href: '/support-at-home/clinical-nursing',
    ctaLabel: 'Levels 5–6 Nursing',
  },
  {
    id: 'slide-sah-7-8',
    category: 'sah',
    badge: 'Support at Home · Levels 7–8',
    title: 'Classifications 7 & 8 — High-Acuity Coordination',
    summary:
      'Dedicated Registered Nurse oversight for intensive daily health needs, restorative care, and high-needs home living.',
    highlights: ['Dementia & complex aged care nursing', 'Restorative & falls-prevention nursing', 'Self-managed & partner provider checks'],
    href: '/support-at-home/self-managed',
    ctaLabel: 'Levels 7–8 Pathways',
  },
  {
    id: 'slide-sah-eol',
    category: 'sah',
    badge: 'Support at Home · End-of-Life Pathway',
    title: 'Palliative Care & Carer Respite at Home',
    summary:
      'Registered Nurse symptom monitoring, pressure & catheter care, overnight respite by arrangement, and family comfort support.',
    highlights: ['Authorised pain & symptom medication support', 'Daytime, overnight & after-hours respite by arrangement', 'Ask your registered provider about End-of-Life Pathway approval'],
    href: '/palliative-care-perth',
    ctaLabel: 'Palliative & Respite Care',
  },
  {
    id: 'slide-ndis-plan',
    category: 'ndis',
    badge: 'NDIS · Plan & Self-Managed',
    title: 'NDIS Plan-Managed & Self-Managed Nursing',
    summary:
      'Disability-Related Health Supports from Core or Capacity Building budgets where unregistered providers are permitted.',
    highlights: ['Itemised invoices for your Plan Manager', 'Consistent nurse for sensory needs', 'Confirm plan rules before booking'],
    href: '/ndis-nursing/plan-managed',
    ctaLabel: 'Plan-Managed NDIS',
  },
  {
    id: 'slide-ndis-complex',
    category: 'ndis',
    badge: 'NDIS · High-Intensity',
    title: 'NDIS Catheter, PEG, Bowel, Insulin & Wounds',
    summary:
      'AHPRA Registered Nurses trained in complex clinical procedures and support-worker training at home in Perth.',
    highlights: ['SPC/IDC catheter, PEG/PEJ & complex bowel care', 'Diabetes insulin & pressure injury plans', 'Written care plans & coordinator updates'],
    href: '/ndis-nursing',
    ctaLabel: 'NDIS Clinical Care',
  },
  {
    id: 'slide-ndis-sc',
    category: 'ndis',
    badge: 'NDIS · Coordinators',
    title: 'For Support Coordinators & Discharge Teams',
    summary:
      'Fast clinical assessments, clear quotes aligned with NDIS Price Limits, and dependable follow-through across Perth.',
    highlights: ['Core & Capacity Building nursing quotes', 'Clear clinical reports for plan reviews', 'Serving North & South of the River'],
    href: '/ndis-nursing/support-coordinators',
    ctaLabel: 'Coordinator Referrals',
  },
  {
    id: 'slide-other-programs',
    category: 'other',
    badge: 'CHSP · DVA · Insurers · Private',
    title: 'CHSP, DVA, Workers Comp, MVA & Private Nursing',
    summary:
      'Ask your GP, insurer, or registered CHSP provider about funded approvals, or arrange private RN visits starting $80*.',
    highlights: ['CHSP entry-level & DVA pathway info', 'Workers Compensation & Motor Injury claims', 'Private RN visits starting $80* (Greater Perth & WA)'],
    href: '/funded-care',
    ctaLabel: 'Compare All Pathways',
  },
]

export const FUNDED_CARE_DISCLAIMER =
  'Services are subject to individual eligibility, funding approval, referral requirements and applicable provider registration, accreditation or contracting arrangements.'
