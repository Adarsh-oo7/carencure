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
    shortLabel: '0% Clinical Co-Pay',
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
    summary: 'Nursing and home care services for eligible veterans.',
    href: '/funded-care',
  },
  {
    id: 'program-workers-comp',
    title: 'Workers Compensation',
    shortLabel: 'Approved Injury Care',
    summary: 'Approved nursing and injury-related care.',
    href: '/wound-care',
  },
  {
    id: 'program-motor-injury',
    title: 'Motor Injury Insurance',
    shortLabel: 'Rehab & Post-MVA',
    summary: 'Eligible nursing, rehabilitation and personal care following motor vehicle accidents.',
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

export const FUNDED_CARE_DISCLAIMER =
  'Services are subject to individual eligibility, funding approval, referral requirements and applicable provider registration, accreditation or contracting arrangements.'
