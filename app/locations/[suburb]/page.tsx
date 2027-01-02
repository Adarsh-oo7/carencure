import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { ContactForm } from '@/components/contact-form'
import { CTASection } from '@/components/sections/cta'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'
import { SuburbPageSchema, FAQPageSchema, BreadcrumbSchema } from '@/components/schema'
import { CheckCircle2, ShieldCheck, Phone, Stethoscope, HeartPulse, MapPin } from 'lucide-react'
import { CtaUncertaintyReducer } from '@/components/sections/cta-uncertainty-reducer'

// Keep regional enquiry URLs accessible without advertising unconfirmed local coverage.
const regionalEnquiryOnly = new Set(['bunbury', 'busselton', 'albany', 'geraldton'])

// Define the suburb data mapping
interface SuburbData {
  id: string
  name: string
  region: string
  nearestHospital: string
  description: string
  surroundingSuburbs: string
  localHealthcareFocus: string
  localSpecificText?: string
  /** Approximate drive time from the Gosnells headquarters — only for nearby suburbs */
  fromBase?: string
}

function getLocalText(data: SuburbData): string {
  const regionPhrases: Record<string, string> = {
    'Western Suburbs': `We provide regular home visits by Registered Nurses across the Western Suburbs, helping residents manage clinical needs safely in their own homes.`,
    'Perth South-East': `Our nursing team covers the South-East metropolitan area, offering clinical assessments, wound care, and medication support directly in the community.`,
    'Perth South': `For residents in Perth's southern corridor, our Registered Nurses deliver professional in-home clinical care tailored to your recovery and health management goals.`,
    'Inner North': `We service the inner-north suburbs, providing essential clinical services including vital signs tracking, wound management, and support coordination.`,
    'Fremantle Area': `Our Registered Nurses travel throughout the Fremantle region, delivering qualified clinical care to support post-hospital recovery and independent living.`,
    'Inner South': `We offer clinical home nursing visits across the inner-south suburbs, coordinating care to help clients maintain health and comfort at home.`,
    'Inner East': `Our in-home nursing services are available to families in the inner-east region, providing professional clinical support by qualified Registered Nurses.`,
    'Northern Suburbs': `We extend our professional clinical nursing visits to the northern suburbs, ensuring access to registered nursing care close to home.`,
    'Eastern Suburbs': `Our clinical home nursing support covers the eastern corridor, providing registered nurse visits for wound management, injections, and health checks.`,
    'South West WA': `Our clinical nursing team supports clients across Western Australia's South West region, delivering registered nurse home care, complex wound management, post-hospital recovery, and Support at Home coordination.`,
    'Great Southern WA': `We provide dedicated registered nurse clinical care across the Great Southern region, supporting families with comprehensive in-home nursing, chronic condition monitoring, and palliative care.`,
    'Mid West WA': `Our registered nurses deliver qualified in-home nursing care across the Mid West region, providing sterile wound care, medication support, and coordinated clinical care in your own home.`,
  };

  const basePhrase = regionPhrases[data.region] || `Our clinical home nursing services are available to residents across the Perth metropolitan area.`;
  return `At Care N Cure, we are committed to delivering honest, professional nursing care. ${basePhrase} Specifically servicing the ${data.name} area, we support patients in nearby areas like ${data.surroundingSuburbs}. Our care is tailored around ${data.localHealthcareFocus}, liaising with your treating team with consent when appropriate. ${data.nearestHospital} is a nearby healthcare landmark, not an affiliated provider.`;
}

const suburbsMap: Record<string, SuburbData> = {
  nedlands: {
    id: 'nedlands',
    name: 'Nedlands',
    region: 'Western Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital & Hollywood Private',
    description: 'Serving Nedlands, Dalkeith, and Crawley with professional in-home clinical nursing. Ideal for post-surgical recovery, wound care, and medication management.',
    surroundingSuburbs: 'Dalkeith, Crawley, and Shenton Park',
    localHealthcareFocus: 'post-operative surgical recovery, clinical assessments, and GP communication',
    localSpecificText: 'In Nedlands, Dalkeith or Crawley, plan wound dressing and medication support before returning from treatment near the QEII Medical Centre. Ask about a visit around your discharge date.',
  },
  subiaco: {
    id: 'subiaco',
    name: 'Subiaco',
    region: 'Western Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital & Hollywood Private',
    description: 'Providing in-home registered nurse visits across Subiaco, Jolimont, and Shenton Park. Sterile wound dressing changes and GP clinical coordination.',
    surroundingSuburbs: 'Jolimont, West Perth, and Daglish',
    localHealthcareFocus: 'sterile wound care, catheter changes, and medication reconciliation',
    localSpecificText: 'For a Subiaco or Jolimont home visit, tell us the type of dressing, medication instructions or catheter care required. With your consent we can discuss instructions with the treating clinician.',
  },
  cottesloe: {
    id: 'cottesloe',
    name: 'Cottesloe',
    region: 'Western Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital & Hollywood Private',
    description: 'Delivering companion care, medication management, and mobility support for seniors in Cottesloe, Swanbourne, and Peppermint Grove.',
    surroundingSuburbs: 'Swanbourne, Peppermint Grove, and Mosman Park',
    localHealthcareFocus: 'elderly clinical support, mobility assistance, and dedicated nurse checks',
    localSpecificText: 'If travelling from Cottesloe or Swanbourne for repeated clinic visits is difficult, ask whether clinical monitoring, mobility support or wound care can be provided at home.',
  },
  gosnells: {
    id: 'gosnells',
    name: 'Gosnells',
    region: 'Perth South-East',
    nearestHospital: 'Armadale Kelmscott Memorial Hospital & Fiona Stanley Hospital',
    description: 'Gosnells home nursing, wound care, aged care and medication support by arrangement. Our practice base is at 2232B Albany Hwy; no walk-ins. We visit across Greater Perth.',
    surroundingSuburbs: 'Maddington, Kenwick, Thornlie, Huntingdale, and Southern River',
    localHealthcareFocus: 'practice headquarters, in-home aged care, sterile wound dressings, subcutaneous injections, catheter care, and Armadale Hospital discharge coordination',
    localSpecificText: 'Our practice base is at 2232B Albany Hwy, Gosnells WA 6110; it is not a walk-in clinic. Ask about registered nurse visits in Gosnells, Thornlie and nearby suburbs or anywhere across Greater Perth, subject to clinical assessment and availability.',
    fromBase: 'Practice base · no walk-ins',
  },
  armadale: {
    id: 'armadale',
    name: 'Armadale',
    region: 'Perth South-East',
    nearestHospital: 'Armadale Health Service (Armadale Kelmscott Memorial Hospital)',
    description: 'Professional in-home nursing care, community nursing, and aged care at home across Armadale, Kelmscott, Seville Grove, Mount Nasura, Mount Richon, Roleystone, Bedfordale, Wungong, and Champion Lakes.',
    surroundingSuburbs: 'Kelmscott, Seville Grove, Mount Nasura, Mount Richon, and Roleystone',
    localHealthcareFocus: 'post-hospital recovery, sterile wound dressings, medication safety, and community nursing',
    localSpecificText: 'Ask about nursing in Armadale, Kelmscott and Seville Grove for planned wound care or support after hospital. Share your discharge instructions so the nurse can discuss the required visit.',
    fromBase: 'Perth metro home visits',
  },
  rockingham: {
    id: 'rockingham',
    name: 'Rockingham',
    region: 'Perth South',
    nearestHospital: 'Rockingham General Hospital',
    description: 'Professional in-home nursing care, community nursing care Baldivis, sterile wound dressings, and medication management across Rockingham, Baldivis, and the surrounding southern corridor.',
    surroundingSuburbs: 'Safety Bay, Shoalwater, Waikiki, and Baldivis',
    localHealthcareFocus: 'community nursing care Baldivis, hospital discharge coordination, vital signs tracking, and at home nurse support',
    localSpecificText: 'If you are arranging care in Rockingham or Safety Bay after a procedure, let us know the wound or medication care required and your proposed return-home date.',
  },
  applecross: {
    id: 'applecross',
    name: 'Applecross',
    region: 'Perth South',
    nearestHospital: 'Fiona Stanley Hospital & St John of God Murdoch',
    description: 'Providing in-home private nursing visits, sterile wound care, and post-operative recovery around Applecross, Mount Pleasant, Ardross, and Booragoon across Greater Perth.',
    surroundingSuburbs: 'Mount Pleasant, Ardross, and Alfred Cove',
    localHealthcareFocus: 'private nursing care, post-surgical rehabilitation, dementia nursing, and specialist handovers',
    localSpecificText: 'For residents in Applecross, Ardross or Mount Pleasant, ask about a registered nurse checking treatment instructions and wound dressings at home. Confirm the timing and quote before booking.',
  },
  'mount-lawley': {
    id: 'mount-lawley',
    name: 'Mount Lawley',
    region: 'Inner North',
    nearestHospital: 'Royal Perth Hospital',
    description: 'Registered nurse visits, blood pressure monitoring, subcutaneous injections, and complex medication safety in Mount Lawley, Highgate, and Inglewood.',
    surroundingSuburbs: 'Highgate, Inglewood, Menora, and North Perth',
    localHealthcareFocus: 'subcutaneous injections, blood pressure monitoring, and complex medication safety',
    localSpecificText: 'For Mount Lawley and nearby inner-north suburbs, let us know whether your family needs regular clinical monitoring, injections with treating clinician instructions or wound care after a hospital stay.',
  },
  fremantle: {
    id: 'fremantle',
    name: 'Fremantle',
    region: 'Fremantle Area',
    nearestHospital: 'Fiona Stanley Hospital & Fremantle Hospital',
    description: 'Post-hospital recovery care, wound management, and nursing-led Support at Home care in Fremantle, East Fremantle, Beaconsfield, and White Gum Valley.',
    surroundingSuburbs: 'East Fremantle, South Fremantle, and Beaconsfield',
    localHealthcareFocus: 'respite nursing, post-hospital recovery, dementia support, and medical care planning',
    localSpecificText: 'If steps or transport make travelling to a community dressing clinic difficult in Fremantle or South Fremantle, ask about suitable home visits and whether clinical procedures can be undertaken safely at home.',
  },
  'south-perth': {
    id: 'south-perth',
    name: 'South Perth',
    region: 'Inner South',
    nearestHospital: 'Royal Perth Hospital & Fiona Stanley Hospital',
    description: 'In-home Registered Nurse visits, companion care, respite nursing, and active medication reconciliation across South Perth, Como, Manning, and Kensington.',
    surroundingSuburbs: 'Como, Kensington, and Manning',
    localHealthcareFocus: 'South Perth home nursing visits, medication management, dementia care, and GP clinical coordination',
    localSpecificText: 'For an older adult in South Perth, Como or Manning, discuss clinical visits, medication support and personal care needs separately so the written quote and care plan are clear.',
  },
  claremont: {
    id: 'claremont',
    name: 'Claremont',
    region: 'Western Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital & Hollywood Private',
    description: 'Sterile wound care, post-surgical dressing changes, and registered nurse home visits in Claremont, Karrakatta, and Mount Claremont. Ask about planned wound care. Medication checks on every visit.',
    surroundingSuburbs: 'Karrakatta, Mount Claremont, and Swanbourne',
    localHealthcareFocus: 'sterile wound dressing changes, post-operative care, and clinical home nursing assessments',
    localSpecificText: 'Claremont and Mount Claremont residents recovering after surgery can ask about wound dressing schedules, stitch or staple removal if prescribed, and what supplies should be ready for a home visit.',
  },
  inglewood: {
    id: 'inglewood',
    name: 'Inglewood',
    region: 'Inner North',
    nearestHospital: 'Royal Perth Hospital',
    description: 'Registered nurse visits, sterile dressings, injections, and blood pressure monitoring in Inglewood, Maylands, and Bedford.',
    surroundingSuburbs: 'Maylands, Bedford, and Bayswater',
    localHealthcareFocus: 'wound care management, vital signs tracking, and medication safety support',
    localSpecificText: 'Inglewood, Bedford and Mount Lawley residents can ask about planned wound care, clinical monitoring or support following hospital discharge. We discuss arrangements and consent before liaising with treating professionals.',
  },
  booragoon: {
    id: 'booragoon',
    name: 'Booragoon',
    region: 'Perth South',
    nearestHospital: 'Fiona Stanley Hospital & St John of God Murdoch',
    description: 'In-home registered nurse visits across Booragoon, Myaree, and Kardinya. Post-surgical recovery, wound care, and medication management close to Garden City.',
    surroundingSuburbs: 'Myaree, Kardinya, and Alfred Cove',
    localHealthcareFocus: 'post-surgical wound dressings, mobility support, and medication checks',
    localSpecificText: 'If you live in Booragoon, Brentwood or nearby southern suburbs, discuss nursing requirements, medication instructions and appointment availability before arranging a home visit.',
  },
  'canning-vale': {
    id: 'canning-vale',
    name: 'Canning Vale',
    region: 'Perth South-East',
    nearestHospital: 'Fiona Stanley Hospital',
    description: 'Home nursing care in Canning Vale, Willetton, and Riverton. Registered nurses providing post-hospital support, wound dressings, and chronic disease monitoring.',
    surroundingSuburbs: 'Willetton, Riverton, and Southern River',
    localHealthcareFocus: 'chronic disease management, registered nurse assessments, and home care package support',
    localSpecificText: 'Families in Canning Vale, Willetton and Riverton can enquire about wound dressings, chronic condition monitoring and the practical arrangements for a returning family member.',
    fromBase: 'Perth metro home visits',
  },
  wembley: {
    id: 'wembley',
    name: 'Wembley',
    region: 'Western Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital',
    description: 'Private home nursing care across Wembley, Jolimont, and Wembley Downs. Wound care, health assessments, and medication coordination.',
    surroundingSuburbs: 'Jolimont, Wembley Downs, and West Leederville',
    localHealthcareFocus: 'private home nursing, clinical wound care, and GP communications',
    localSpecificText: 'Wembley and Wembley Downs residents can discuss home nursing after a hospital stay or recurring clinical support when travelling to appointments is difficult.',
  },
  floreat: {
    id: 'floreat',
    name: 'Floreat',
    region: 'Western Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital',
    description: 'Clinical nursing and home care in Floreat and Perry Lakes. Post-hospital support, companion care, and mobility supervision by registered nurses.',
    surroundingSuburbs: 'Wembley, Jolimont, and Churchlands',
    localHealthcareFocus: 'post-hospital recovery support, companion care, and mobility supervision',
    localSpecificText: 'In Floreat or City Beach, ask about the proposed home visit, clinical assessment, and what discharge or medication instructions are needed.',
  },
  'mount-pleasant': {
    id: 'mount-pleasant',
    name: 'Mount Pleasant',
    region: 'Perth South',
    nearestHospital: 'Fiona Stanley Hospital & St John of God Murdoch',
    description: 'Professional in-home registered nurse visits in Mount Pleasant and Brentwood. Medication management, wound dressings, and chronic condition monitoring.',
    surroundingSuburbs: 'Brentwood, Applecross, and Bateman',
    localHealthcareFocus: 'registered nurse home visits, medication administration, and chronic condition monitoring',
    localSpecificText: 'Mount Pleasant or Brentwood residents can ask about post-hospital nursing, wound dressings and medication support with a quote agreed before care begins.',
  },
  leederville: {
    id: 'leederville',
    name: 'Leederville',
    region: 'Inner North',
    nearestHospital: 'Sir Charles Gairdner Hospital & Royal Perth Hospital',
    description: 'Clinical nursing services, post-operative support, and medication checks in Leederville, West Leederville, and North Perth.',
    surroundingSuburbs: 'West Leederville, North Perth, and Wembley',
    localHealthcareFocus: 'clinical nursing services, post-operative assessments, and injection support',
    localSpecificText: 'If you live in Leederville, West Leederville or North Perth, ask about nursing after a hospital stay and whether recurring visits can fit your preferred care schedule.',
  },
  'victoria-park': {
    id: 'victoria-park',
    name: 'Victoria Park',
    region: 'Inner East',
    nearestHospital: 'Royal Perth Hospital',
    description: 'In-home nursing services across Victoria Park, Lathlain, and East Victoria Park. Private nursing, wound care, and medication management by registered nurses.',
    surroundingSuburbs: 'Lathlain, East Victoria Park, and Carlisle',
    localHealthcareFocus: 'private nursing, sterile dressings, and medication reconciliation',
    localSpecificText: 'For Victoria Park or East Victoria Park home visits, discuss wound care, medication reconciliation or support with the planned return home.',
  },
  joondalup: {
    id: 'joondalup',
    name: 'Joondalup',
    region: 'Northern Suburbs',
    nearestHospital: 'Joondalup Health Campus',
    description: 'Professional in-home nursing care across Joondalup, Edgewater, and Currambine. Post-hospital recovery and clinical nursing from the registered nurse team at Care N Cure.',
    surroundingSuburbs: 'Edgewater, Currambine, and Connolly',
    localHealthcareFocus: 'home nursing care, post-surgical transition, and professional clinical oversight',
    localSpecificText: 'For Joondalup and the northern corridor, ask about dressing changes, medication support or post-hospital home monitoring and confirm the visit time with our team.',
  },
  midland: {
    id: 'midland',
    name: 'Midland',
    region: 'Eastern Suburbs',
    nearestHospital: 'St John of God Midland Public & Private Hospital',
    description: 'Registered nurse home visits in Midland, Middle Swan, and Guildford. Wound care, medication management, and post-hospital recovery support in the eastern corridor.',
    surroundingSuburbs: 'Middle Swan, Guildford, and Bellevue',
    localHealthcareFocus: 'wound dressings, medication administration, and discharge coordination in the eastern corridor',
    localSpecificText: 'Families in Midland and the eastern suburbs can discuss clinical needs, nursing instructions and the timing of visits after returning home from treatment.',
  },
  scarborough: {
    id: 'scarborough',
    name: 'Scarborough',
    region: 'Northern Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital & Joondalup Health Campus',
    description: 'In-home registered nurse visits in Scarborough, Trigg, and Wembley Downs. Sterile wound care, post-surgical recovery, and dedicated clinical nursing.',
    surroundingSuburbs: 'Trigg, Doubleview, and Wembley Downs',
    localHealthcareFocus: 'post-operative wound care, mobility support, and medication checks',
    localSpecificText: 'Scarborough and coastal suburb residents can discuss wound care schedules and whether an assessment at home is suitable for the planned recovery.',
  },
  sorrento: {
    id: 'sorrento',
    name: 'Sorrento',
    region: 'Northern Suburbs',
    nearestHospital: 'Joondalup Health Campus',
    description: 'Private nursing and registered nurse home visits across Sorrento, Hillarys, and Marmion. Medication support, wound care, and elderly health monitoring.',
    surroundingSuburbs: 'Hillarys, Marmion, and Duncraig',
    localHealthcareFocus: 'geriatric care management, subcutaneous injections, and post-hospital discharge support',
    localSpecificText: 'We support families across Sorrento and Hillarys with dedicated Registered Nurse visits. We coordinate care with Joondalup Health Campus for post-hospital recovery and ongoing clinical health management.',
  },
  duncraig: {
    id: 'duncraig',
    name: 'Duncraig',
    region: 'Northern Suburbs',
    nearestHospital: 'Joondalup Health Campus & SCGH',
    description: 'In-home clinical nursing care in Duncraig, Carine, and Greenwood. Professional registered nurse visits for wound management and chronic condition oversight.',
    surroundingSuburbs: 'Carine, Greenwood, and Padbury',
    localHealthcareFocus: 'chronic disease management, sterile dressings, and medication reconciliation',
    localSpecificText: 'Our Duncraig nursing care team delivers specialized clinical home visits. We accept referrals from local GPs and hospital discharge planners to support continuous health management in your own home.',
  },
  karrinyup: {
    id: 'karrinyup',
    name: 'Karrinyup',
    region: 'Northern Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital',
    description: 'Registered nurse home care in Karrinyup, Gwelup, and Innaloo. Post-surgical care, wound dressing changes, and dedicated nurse coordination.',
    surroundingSuburbs: 'Gwelup, Innaloo, and Stirling',
    localHealthcareFocus: 'post-operative surgical recovery, health tracking, and medication safety',
    localSpecificText: 'Serving Karrinyup and surrounding areas, our Registered Nurses support clients returning home from facilities like Sir Charles Gairdner Hospital, providing professional wound dressing and medication oversight.',
  },
  como: {
    id: 'como',
    name: 'Como',
    region: 'Inner South',
    nearestHospital: 'Royal Perth Hospital & Fiona Stanley Hospital',
    description: 'In-home registered nurse visits in Como, Manning, and Salter Point. Private nursing, medication administration, and post-hospital support.',
    surroundingSuburbs: 'Manning, Salter Point, and South Perth',
    localHealthcareFocus: 'medication management, companion care, and clinical health tracking',
    localSpecificText: 'For Como and Manning, ask about home nursing, clinical support after treatment or planned assistance for an ageing parent.',
  },
  bicton: {
    id: 'bicton',
    name: 'Bicton',
    region: 'Fremantle Area',
    nearestHospital: 'Fiona Stanley Hospital & Fremantle Hospital',
    description: 'Clinical home nursing in Bicton, Palmyra, and East Fremantle. Sterile wound dressing, catheter management, and post-surgery care.',
    surroundingSuburbs: 'Palmyra, Attadale, and East Fremantle',
    localHealthcareFocus: 'sterile wound care, catheter management, and post-surgical recovery',
    localSpecificText: 'We support Bicton and Melville area residents with dedicated Registered Nurse care. For clients returning home after hospital procedures, we provide sterile wound dressings and medication safety support at home.',
  },
  'east-fremantle': {
    id: 'east-fremantle',
    name: 'East Fremantle',
    region: 'Fremantle Area',
    nearestHospital: 'Fiona Stanley Hospital & Fremantle Hospital',
    description: 'Private nursing, Support at Home clinical care, and post-hospital recovery in East Fremantle, Bicton, and Palmyra with a dedicated RN.',
    surroundingSuburbs: 'Fremantle, Bicton, and Palmyra',
    localHealthcareFocus: 'post-hospital recovery, surgical wound care, catheter care, and GP coordination',
    localSpecificText: 'For East Fremantle or Bicton, discuss the preferred nursing schedule and whether recurring clinical home visits are suitable after assessment.',
  },
  'shenton-park': {
    id: 'shenton-park',
    name: 'Shenton Park',
    region: 'Western Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital & Hollywood Private',
    description: 'Registered nurse home visits in Shenton Park, Daglish, and Subiaco. Complex wound management, medication supervision, and clinical assessments.',
    surroundingSuburbs: 'Daglish, Subiaco, and Jolimont',
    localHealthcareFocus: 'complex wound care, post-surgical recovery, and medication management',
    localSpecificText: 'Located in proximity to the QEII Medical Centre precinct, our nursing team accepts referrals for post-operative nursing care following procedures at local health facilities.',
  },
  dalkeith: {
    id: 'dalkeith',
    name: 'Dalkeith',
    region: 'Western Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital & Hollywood Private',
    description: 'In-home private nursing care in Dalkeith, Nedlands, and Claremont. Registered nurses providing high-touch clinical care and chronic disease support.',
    surroundingSuburbs: 'Nedlands, Claremont, and Crawley',
    localHealthcareFocus: 'private clinical nursing, dedicated nurse coordination, and wound management',
    localSpecificText: 'Our Dalkeith private nursing services offer personalized, clinical home care. We communicate with your treating doctors to provide sterile wound dressings and health assessments at home.',
  },
  'city-beach': {
    id: 'city-beach',
    name: 'City Beach',
    region: 'Western Suburbs',
    nearestHospital: 'Sir Charles Gairdner Hospital',
    description: 'In-home registered nurse visits in City Beach and Floreat. Post-surgical recovery, medication checks, and dedicated clinical care.',
    surroundingSuburbs: 'Floreat, Wembley Downs, and Scarborough',
    localHealthcareFocus: 'post-surgical rehabilitation, vital sign tracking, and mobility support',
    localSpecificText: 'We support City Beach residents with professional in-home nursing visits. Our Registered Nurses work alongside your treating GP to support comprehensive post-hospital recovery and care.',
  },
  harrisdale: {
    id: 'harrisdale',
    name: 'Harrisdale',
    region: 'Perth South-East',
    nearestHospital: 'Armadale Health Service & Fiona Stanley Hospital',
    description: 'Care N Cure provides rapid in-home registered nurse visits, complex wound care, medication management, and aged care nursing across Harrisdale, Piara Waters, and Southern River.',
    surroundingSuburbs: 'Piara Waters, Southern River, and Canning Vale',
    localHealthcareFocus: 'dedicated nurse coordination, elderly home care, sterile wound management, and rapid intake assessments',
    localSpecificText: 'For Harrisdale and nearby suburbs, tell us the clinical and daily living support required so that nursing visits and other assistance can be arranged appropriately.',
    fromBase: 'Perth metro home visits',
  },
  byford: {
    id: 'byford',
    name: 'Byford',
    region: 'Perth South-East',
    nearestHospital: 'Armadale Health Service',
    description: 'In-home clinical nursing and aged care in Byford and the Serpentine-Jarrahdale region. Professional registered nurse visits for wound care, post-hospital recovery, and Home Care Packages.',
    surroundingSuburbs: 'Armadale, Cardup, and Darling Downs',
    localHealthcareFocus: 'in-home aged care nursing, post-hospital recovery, chronic condition monitoring, and medication management',
    localSpecificText: 'Byford is one of Perth\'s fastest-growing communities, and local families deserve high-quality clinical nursing without traveling to distant clinics. Care N Cure provides qualified Registered Nurse visits directly to Byford homes with transparent upfront quotes, coordinating closely with Armadale Health Service and local GPs.',
    fromBase: 'Perth metro home visits',
  },
  'piara-waters': {
    id: 'piara-waters',
    name: 'Piara Waters',
    region: 'Perth South-East',
    nearestHospital: 'Fiona Stanley Hospital & Armadale Health Service',
    description: 'Professional in-home registered nurse visits across Piara Waters and Harrisdale. Clinical wound dressing, elderly care coordination, and post-discharge recovery.',
    surroundingSuburbs: 'Harrisdale, Southern River, and Cockburn Central',
    localHealthcareFocus: 'sterile wound care, medication reconciliation, elderly support, and vital sign monitoring',
    localSpecificText: 'For Piara Waters, ask about home wound care, medication management or nursing support for an older family member. Confirm the written quote, timing and clinical suitability in advance.',
    fromBase: 'Perth metro home visits',
  },
  thornlie: {
    id: 'thornlie',
    name: 'Thornlie',
    region: 'Perth South-East',
    nearestHospital: 'Armadale Health Service & Fiona Stanley Hospital',
    description: 'Providing dedicated in-home registered nurse visits and community aged care across Thornlie, Langford, and Canning Vale. Clinical wound care, medication oversight, and dedicated nurse coordination.',
    surroundingSuburbs: 'Langford, Canning Vale, and Gosnells',
    localHealthcareFocus: 'community nursing care, elderly home care, post-surgical dressing changes, and chronic condition management',
    localSpecificText: 'Thornlie is a service area near our Gosnells nursing practice. With your consent, we can communicate with your treating team about planned home care. Whether your loved one needs sterile wound management, daily medication checks, or Support at Home coordination through your registered provider, we provide registered nurse visits with transparent upfront quotes.',
    fromBase: 'Perth metro home visits',
  },
  'southern-river': {
    id: 'southern-river',
    name: 'Southern River',
    region: 'Perth South-East',
    nearestHospital: 'Fiona Stanley Hospital & Armadale Health Service',
    description: 'Local aged care at home and community nursing in Southern River, Huntingdale, and Harrisdale. Registered nurse visits for seniors, wound care, medication checks, and post-hospital recovery.',
    surroundingSuburbs: 'Harrisdale, Huntingdale, and Gosnells',
    localHealthcareFocus: 'aged care at home, medication safety, chronic condition monitoring, and family respite',
    localSpecificText: 'Southern River is a nearby service area of our Gosnells headquarters. Visit times are arranged according to care needs and availability. Many Southern River families care for parents who have moved in with them or live nearby; we provide reliable nurse visits, medication oversight, and wound care so family carers get real support and peace of mind.',
    fromBase: 'Perth metro home visits',
  },
  forrestdale: {
    id: 'forrestdale',
    name: 'Forrestdale',
    region: 'Perth South-East',
    nearestHospital: 'Armadale Health Service & Fiona Stanley Hospital',
    description: 'In-home aged care and registered nurse visits in Forrestdale, Hilbert, and Piara Waters. Wound dressings, medication management, and elderly health monitoring close to home.',
    surroundingSuburbs: 'Piara Waters, Harrisdale, and Hilbert',
    localHealthcareFocus: 'elderly home nursing, wound care, and medication reconciliation',
    localSpecificText: 'Forrestdale residents can ask about dedicated nurse coordination, clinical care needs and visit arrangements. With consent, we can liaise with your treating team.',
    fromBase: 'Perth metro home visits',
  },
  willetton: {
    id: 'willetton',
    name: 'Willetton',
    region: 'Perth South-East',
    nearestHospital: 'Fiona Stanley Hospital & St John of God Murdoch',
    description: 'Aged care at home and registered nurse visits in Willetton, Riverton, and Rossmoyne. Medication management, wound care, and post-hospital recovery for seniors.',
    surroundingSuburbs: 'Riverton, Rossmoyne, and Bull Creek',
    localHealthcareFocus: 'aged care in-home support, medication management, and post-surgical recovery',
    localSpecificText: 'Willetton has one of Perth\'s most established older communities, with many long-time residents choosing to age in the family home. Our Registered Nurses support Willetton, Riverton, and Rossmoyne seniors with medication checks, wound care, and health monitoring, coordinating with Fiona Stanley Hospital and local GPs near Southlands.',
    fromBase: 'Perth metro home visits',
  },
  kelmscott: {
    id: 'kelmscott',
    name: 'Kelmscott',
    region: 'Perth South-East',
    nearestHospital: 'Armadale Health Service (Armadale Kelmscott Memorial Hospital)',
    description: 'Community nursing and aged care at home across Kelmscott, Camillo, Champion Lakes, and Roleystone. Registered nurse visits for wound care, medications, and post-hospital support.',
    surroundingSuburbs: 'Armadale, Camillo, Champion Lakes, and Roleystone',
    localHealthcareFocus: 'community nursing, post-hospital recovery, wound care, and elderly support',
    localSpecificText: 'For Kelmscott or Camillo home visits, the nurse can review proposed wound care, prescribed injections and medication safety instructions with you.',
    fromBase: 'Perth metro home visits',
  },
  'cockburn-central': {
    id: 'cockburn-central',
    name: 'Cockburn Central',
    region: 'Perth South',
    nearestHospital: 'Fiona Stanley Hospital & St John of God Murdoch',
    description: 'Aged care at home and registered nurse visits across Cockburn Central, Success, Atwell, Aubin Grove, and Jandakot. Wound care, medication support, and post-discharge nursing.',
    surroundingSuburbs: 'Success, Atwell, Aubin Grove, and Jandakot',
    localHealthcareFocus: 'post-discharge nursing, wound care, medication safety, and aged care support',
    localSpecificText: 'For Cockburn Central, Success or Atwell, let us know the expected discharge date and any written nursing instructions to discuss arrangements for coming home.',
    fromBase: 'Perth metro home visits',
  },
  'bull-creek': {
    id: 'bull-creek',
    name: 'Bull Creek',
    region: 'Perth South',
    nearestHospital: 'Fiona Stanley Hospital & St John of God Murdoch',
    description: 'In-home aged care and registered nurse visits in Bull Creek, Leeming, Bateman, and Murdoch. Medication management, wound dressings, and chronic condition monitoring.',
    surroundingSuburbs: 'Leeming, Bateman, and Murdoch',
    localHealthcareFocus: 'aged care at home, chronic disease monitoring, and post-surgical wound care',
    localSpecificText: 'Bull Creek and Leeming families are close to both Fiona Stanley Hospital and St John of God Murdoch. Our Registered Nurses coordinate closely with both hospitals and local GPs so ageing parents can recover and stay well at home.',
    fromBase: 'Perth metro home visits',
  },
  melville: {
    id: 'melville',
    name: 'Melville',
    region: 'Perth South',
    nearestHospital: 'Fiona Stanley Hospital & Fremantle Hospital',
    description: 'Aged care at home, Support at Home clinical nursing ($0 client co-pay), and registered nurse visits across Melville, Alfred Cove, Palmyra, and Myaree.',
    surroundingSuburbs: 'Alfred Cove, Palmyra, Myaree, and Bicton',
    localHealthcareFocus: 'Support at Home nursing, extended home care shifts, dementia care, medication management, and wound care',
    localSpecificText: 'The City of Melville has one of Perth\'s largest populations of older homeowners choosing to remain independent rather than move to residential facilities. Melville families can ask about private home nursing, wound dressings, catheter care and dementia nursing. Speak with your registered Support at Home provider before assuming funding is available.',
  },
  baldivis: {
    id: 'baldivis',
    name: 'Baldivis',
    region: 'Perth South',
    nearestHospital: 'Rockingham General Hospital',
    description: 'Community nursing care, NDIS clinical nursing, and aged care at home in Baldivis, Wellard, and Warnbro across Greater Perth & Peel.',
    surroundingSuburbs: 'Wellard, Warnbro, and Rockingham',
    localHealthcareFocus: 'community nursing care Baldivis, post-hospital recovery, chronic care, and elderly medication support',
    localSpecificText: 'Baldivis is one of Perth\'s fastest-growing outer-southern communities, where multi-generational families frequently struggle with long waitlists and opaque city-agency billing. Care N Cure provides reliable community nursing care across Baldivis, Rivergums, Settlers Hills, Wellard, and Warnbro — delivering sterile wound care, insulin/subcutaneous injections, catheter management, and Support at Home clinical nursing with visits scheduled by arrangement.',
  },
  joondanna: {
    id: 'joondanna',
    name: 'Joondanna',
    region: 'Inner North',
    nearestHospital: 'Osborne Park Hospital, Royal Perth Hospital & Sir Charles Gairdner Hospital',
    description: 'Community nursing care, AHPRA Registered Nurse home visits, and Support at Home care in Joondanna, Tuart Hill, Yokine, and Osborne Park across Greater Perth.',
    surroundingSuburbs: 'Tuart Hill, Yokine, Osborne Park, and Coolbinia',
    localHealthcareFocus: 'community nursing care Joondanna, wound dressings, catheter care, medication safety, and post-hospital recovery',
    localSpecificText: 'In Joondanna, Tuart Hill or Yokine, families can enquire about a planned registered nurse visit for an older person who wishes to remain at home.',
  },
  // ── Albany Highway corridor — immediate neighbours of the Gosnells HQ ──
  maddington: {
    id: 'maddington',
    name: 'Maddington',
    region: 'Perth South-East',
    nearestHospital: 'Armadale Kelmscott Memorial Hospital & Bentley Hospital',
    description: 'In-home registered nurse visits, aged care at home, wound care, and medication management in Maddington, Orange Grove, and Martin — near our Gosnells headquarters on Albany Highway.',
    surroundingSuburbs: 'Orange Grove, Martin, Kenwick, and Gosnells',
    localHealthcareFocus: 'aged care at home, sterile wound dressings, medication checks, and post-hospital recovery',
    localSpecificText: 'Maddington sits directly along Albany Highway from our Gosnells headquarters, so our Registered Nurses are genuinely local. Many Maddington families support an older parent at home — we provide reliable nurse visits for wound care, medication oversight, diabetes and blood pressure monitoring, and recovery after a hospital stay, with upfront written quotes and the same dedicated nurse each visit.',
    fromBase: 'Perth metro home visits',
  },
  kenwick: {
    id: 'kenwick',
    name: 'Kenwick',
    region: 'Perth South-East',
    nearestHospital: 'Bentley Hospital & Armadale Kelmscott Memorial Hospital',
    description: 'Registered nurse home visits, community nursing, and aged care at home across Kenwick, Wattle Grove, and Maddington. Wound care, injections, and medication support.',
    surroundingSuburbs: 'Wattle Grove, Maddington, and Beckenham',
    localHealthcareFocus: 'community nursing care, injections, wound care, and chronic condition monitoring',
    localSpecificText: 'Kenwick is a short drive from our Gosnells headquarters via Albany Highway. Our Registered Nurses visit Kenwick and Wattle Grove homes for sterile wound dressings, subcutaneous and insulin injections, catheter care, and medication reviews — privately, through Support at Home via your provider, or for plan- or self-managed NDIS participants — with private enquiries welcome to start.',
    fromBase: 'Perth metro home visits',
  },
  huntingdale: {
    id: 'huntingdale',
    name: 'Huntingdale',
    region: 'Perth South-East',
    nearestHospital: 'Armadale Kelmscott Memorial Hospital & Fiona Stanley Hospital',
    description: 'Aged care at home and registered nurse visits in Huntingdale, Southern River, and Gosnells. Medication checks, wound care, and post-hospital nursing close to home.',
    surroundingSuburbs: 'Southern River, Gosnells, and Thornlie',
    localHealthcareFocus: 'aged care at home, medication safety, post-surgical wound care, and family respite',
    localSpecificText: 'Families in Huntingdale and Southern River can ask about medication checks, wound dressings after surgery or planned home nursing while waiting for funded care. Confirm clinical suitability, fees and visit availability first.',
    fromBase: 'Perth metro home visits',
  },
  beckenham: {
    id: 'beckenham',
    name: 'Beckenham',
    region: 'Perth South-East',
    nearestHospital: 'Bentley Hospital & Fiona Stanley Hospital',
    description: 'In-home nursing care and aged care at home across Beckenham, Cannington, and Kenwick. Registered nurse visits for wound care, medication management, and hospital discharge support.',
    surroundingSuburbs: 'Cannington, Kenwick, and Langford',
    localHealthcareFocus: 'hospital discharge nursing, wound care, medication management, and elderly health monitoring',
    localSpecificText: 'Beckenham and Cannington are on the Albany Highway corridor between our Gosnells headquarters and the city. Our Registered Nurses support older residents returning home from Bentley, Fiona Stanley, and Royal Perth hospitals with medication reconciliation against the discharge summary, wound checks, and early warning-sign monitoring — according to the agreed treatment plan.',
    fromBase: 'Perth metro home visits',
  },
  langford: {
    id: 'langford',
    name: 'Langford',
    region: 'Perth South-East',
    nearestHospital: 'Bentley Hospital & Fiona Stanley Hospital',
    description: 'Registered nurse home visits and aged care at home in Langford, Thornlie, and Beckenham. Clinical wound care, medication oversight, and dedicated nurse coordination.',
    surroundingSuburbs: 'Thornlie, Beckenham, and Kenwick',
    localHealthcareFocus: 'elderly home nursing, medication reconciliation, wound care, and chronic disease support',
    localSpecificText: 'Langford is close to our Gosnells headquarters, between Thornlie and Beckenham. Many Langford residents have lived in the area for decades and want to stay in the family home — our Registered Nurses make that safer with regular health checks, medication management, wound care, and clear updates to family members and the treating GP.',
    fromBase: 'Perth metro home visits',
  },
  // ── Regional Western Australia Key Hubs ──
  bunbury: {
    id: 'bunbury',
    name: 'Bunbury',
    region: 'South West WA',
    nearestHospital: 'Bunbury Regional Hospital & St John of God Bunbury Hospital',
    description: 'Professional registered nurse in-home clinical care, aged care support, and complex nursing in Bunbury, Eaton, Australind, and Dalyellup. Coordinated discharge care with Bunbury Regional Hospital and St John of God Bunbury.',
    surroundingSuburbs: 'East Bunbury, South Bunbury, Eaton, Australind, Dalyellup, and Carey Park',
    localHealthcareFocus: 'Bunbury Hospital discharge care, complex wound dressings, NDIS clinical nursing, and Support at Home management',
    localSpecificText: 'Bunbury is Western Australia\'s major South West hub. Care N Cure provides comprehensive registered nurse home visits across Bunbury, Eaton, Australind, Dalyellup, and South Bunbury. From complex surgical wound management following discharge from Bunbury Regional Hospital or St John of God Bunbury to regular medication administration, subcutaneous injections, catheter care, and Support at Home clinical nursing, our experienced AHPRA Registered Nurses deliver clinical excellence and family peace of mind directly in your home.',
  },
  busselton: {
    id: 'busselton',
    name: 'Busselton',
    region: 'South West WA',
    nearestHospital: 'Busselton Health Campus',
    description: 'In-home clinical nursing care, aged care at home, and hospital discharge recovery in Busselton, Dunsborough, Geographe, and Vasse. Experienced AHPRA Registered Nurses for sterile wound care, medication management, and Support at Home.',
    surroundingSuburbs: 'Dunsborough, Vasse, West Busselton, Geographe, and Broadwater',
    localHealthcareFocus: 'elderly aged care at home, Busselton Health Campus discharge recovery, wound dressings, and medication safety',
    localSpecificText: 'Busselton and the Geographe Bay region are home to many retirees and seniors who wish to age safely and comfortably in their own home. Care N Cure delivers dedicated registered nurse visits across Busselton, West Busselton, Vasse, Geographe, and Dunsborough. Working closely with Busselton Health Campus and local medical practices, our nurses handle post-operative surgical recovery, complex wound care, subcutaneous medications, and clinical health assessments so seniors can avoid unnecessary hospital readmissions.',
  },
  albany: {
    id: 'albany',
    name: 'Albany',
    region: 'Great Southern WA',
    nearestHospital: 'Albany Health Campus',
    description: 'Registered nurse in-home clinical care, aged care at home, and chronic condition monitoring in Albany, Middleton Beach, and Spencer Park. Liaison with Albany Health Campus and Great Southern medical practices.',
    surroundingSuburbs: 'Centennial Park, Middleton Beach, Spencer Park, Lockyer, Mount Melville, and Mira Mar',
    localHealthcareFocus: 'Albany Health Campus post-discharge care, chronic condition management, sterile wound dressings, and palliative home nursing',
    localSpecificText: 'Albany and the Great Southern community rely on dedicated healthcare continuity. Care N Cure provides registered nurse home care across Albany, Middleton Beach, Spencer Park, Centennial Park, and surrounding areas. We coordinate with treating GPs, specialists, and Albany Health Campus to deliver sterile wound care, medication administration, diabetes and vital signs tracking, and compassionate aged care at home for private, Support at Home, and NDIS participants.',
  },
  geraldton: {
    id: 'geraldton',
    name: 'Geraldton',
    region: 'Mid West WA',
    nearestHospital: 'Geraldton Regional Hospital & St John of God Geraldton Hospital',
    description: 'Registered nurse in-home clinical care, aged care at home, sterile wound dressings, and Support at Home nursing in Geraldton, Bluff Point, and Wandina. Coordinated care with Geraldton Regional Hospital and local Mid West medical centres.',
    surroundingSuburbs: 'Bluff Point, Beachlands, Wonthella, Mahomets Flats, Glenfield, and Wandina',
    localHealthcareFocus: 'in-home clinical nursing, wound care, post-hospital recovery, Support at Home, and NDIS nursing oversight',
    localSpecificText: 'Geraldton is the regional healthcare hub for Western Australia\'s Mid West. Whether you or a loved one are returning home from Geraldton Regional Hospital, St John of God Geraldton, or require regular clinical nursing visits at home in Geraldton, Bluff Point, Wandina, or Wonthella, Care N Cure provides qualified AHPRA Registered Nurse visits. We support private clients, Support at Home and Home Care Package recipients (associated provider), and NDIS participants with sterile wound dressings, subcutaneous injections, catheter management, and proactive GP communication.',
  },
}

// Generate static params for all suburbs
export function generateStaticParams() {
  return Object.keys(suburbsMap).map((suburb) => ({
    suburb,
  }))
}

const priorityLocalIntent: Record<string, { title: string; description: string; text: string; service: string; label: string }> = {
  gosnells: {
    title: 'Home Nursing & Aged Care Gosnells | Care N Cure',
    description: 'Our Gosnells practice arranges registered nurse home visits for aged care, wound care and hospital recovery. Phone enquiries and nursing support 24/7.',
    text: 'Our office and headquarters are at 2232B Albany Hwy, Gosnells WA 6110. If you need a nurse to visit your home in Gosnells or nearby Maddington, Kenwick or Thornlie, tell us which clinical service is required, your suburb and preferred visit date. The office does not accept walk-ins; visits are arranged in advance.',
    service: '/private-nursing', label: 'Private nursing home visits',
  },
  maddington: {
    title: 'Nursing Care & Home Visits Maddington | Care N Cure',
    description: 'In-home nursing care and aged care support in Maddington, Orange Grove & Martin — near our Gosnells headquarters. Wound care, injections & medication checks. Call 1300 919 663.',
    text: 'Maddington is near our Gosnells headquarters on Albany Highway (2232B Albany Hwy). Ask about Registered Nurse home visits for wound care, medication management, injections, and recovery after hospital.',
    service: '/private-nursing', label: 'Private nursing home visits in Maddington',
  },
  thornlie: {
    title: 'Home Care & Nursing Care Thornlie | Care N Cure',
    description: 'Arrange Registered Nurse home care in Thornlie, Langford & Spencer Rd corridor — near Gosnells headquarters. Wound care, medication support & aged care. Call 1300 919 663.',
    text: 'Thornlie is a nearby service area of our Gosnells nursing practice. Tell us the clinical care needed—wound dressings, diabetes monitoring, catheter care, or medication checks—and your preferred visit times.',
    service: '/community-nursing', label: 'Community nursing & home care Thornlie',
  },
  kenwick: {
    title: 'Home Nursing & Community Care Kenwick | Care N Cure',
    description: 'Registered Nurse home nursing in Kenwick & Wattle Grove along Albany Hwy — wound care, subcutaneous injections & medication management. Call 1300 919 663.',
    text: 'Kenwick and Wattle Grove sit close to our Gosnells headquarters. Our AHPRA Registered Nurses visit by arrangement for sterile wound care, injections, catheter changes, and chronic disease checks.',
    service: '/registered-nurses-clinical-care-services', label: 'Registered nurse clinical services Kenwick',
  },
  huntingdale: {
    title: 'Aged Care & Home Nursing Huntingdale | Care N Cure',
    description: 'Home nursing & aged care at home in Huntingdale, Southern River & Gosnells. Dedicated RN visits for wound dressings, medication checks & family respite. Call 1300 919 663.',
    text: 'From our Gosnells headquarters, we arrange Registered Nurse visits in nearby Huntingdale for post-surgical wound dressings, medication safety, and in-home aged care support.',
    service: '/aged-care-at-home-perth', label: 'Aged care at home Huntingdale',
  },
  'canning-vale': {
    title: 'Home Nursing, Wound & Respite Care Canning Vale | Care N Cure',
    description: 'Arrange Registered Nurse visits in Canning Vale for wound dressing, medication support, aged care & in-home respite care. Ask about fees and availability. Call 1300 919 663.',
    text: 'For Canning Vale families with a wound dressing plan, regular medication needs, or planned in-home respite care, discuss the type and frequency of visits with the nurse coordinator. If care follows a hospital discharge, keep the discharge instructions available for clinical intake.',
    service: '/wound-care', label: 'Wound dressing & respite care at home',
  },
  armadale: {
    title: 'Home Nursing & Aged Care Armadale | Care N Cure',
    description: 'Ask about registered nurse home visits in Armadale for recovery after hospital, wound dressings and aged care. Confirm availability before booking.',
    text: 'Returning home to Armadale or Kelmscott after hospital? Ask about the clinical care required in your discharge instructions and when home visits can be arranged. We accept private enquiries and referrals, subject to clinical suitability, consent and nurse availability.',
    service: '/hospital-discharge-care-perth', label: 'Nursing after hospital discharge',
  },
  harrisdale: {
    title: 'Aged Care at Home & Nursing Harrisdale | Care N Cure',
    description: 'Nursing and aged care enquiries in Harrisdale for older adults, medication support and wound dressings. Ask about planned visits and private fees.',
    text: 'If you are arranging care for an older family member in Harrisdale, let the nurse coordinator know whether the need is clinical nursing, assistance with daily routines, or both. We can discuss appropriate services and separate private fees from any funded arrangement.',
    service: '/aged-care-at-home-perth', label: 'Aged care at home for older people',
  },
  'southern-river': {
    title: 'Home Nursing & Aged Care Southern River | Care N Cure',
    description: 'Ask about home nursing in Southern River for wound care, medication and aged care. For funded visits, confirm the arrangement with your registered provider.',
    text: 'Southern River is in our south-east Perth service area. For a parent living at home or with family, ask about planned nursing visits and personal care support. If using Support at Home, confirm which services your registered provider can arrange first.',
    service: '/support-at-home', label: 'Support at Home nursing arrangements',
  },
  'piara-waters': {
    title: 'Registered Nurse Home Visits Piara Waters | Care N Cure',
    description: 'Arrange registered nurse visits for clinical nursing, medication support and post-hospital care in Piara Waters. Ask about availability and fees.',
    text: 'Piara Waters households can enquire about a nurse visit for clinical tasks such as wound dressings or medication administration. Tell us whether care is one-off or ongoing and provide treating clinician instructions during intake where required.',
    service: '/registered-nurses-clinical-care-services', label: 'Registered nurse clinical services',
  },
  byford: {
    title: 'Home Nursing & Aged Care Byford | Care N Cure',
    description: 'Home nursing and aged care in Byford and nearby suburbs. Discuss wound care, recovery needs after discharge and visit availability with a nurse.',
    text: 'For Byford residents, ask about coverage for the exact address and the type of visit needed before booking. If you are planning a return home after hospital, discuss the discharge date, clinical instructions and preferred nursing schedule.',
    service: '/hospital-discharge-care-perth', label: 'Plan hospital-to-home nursing',
  },
  joondalup: {
    title: 'Home Nursing & Aged Care Joondalup | Care N Cure',
    description: 'Ask about planned home nursing visits in Joondalup and surrounding northern Perth suburbs for aged care, wound care and hospital recovery.',
    text: 'For families in Joondalup and nearby northern suburbs, clarify whether visits are for wound care or ongoing home nursing and ask about postcode coverage before booking. If leaving hospital, share the expected discharge date during the intake discussion.',
    service: '/home-care-north-of-the-river', label: 'Northern Perth nursing service areas',
  },
  joondanna: {
    title: 'Community Nursing Joondanna & Tuart Hill | Care N Cure',
    description: 'Discuss community nursing and aged care visits in Joondanna and nearby Tuart Hill and Yokine. Confirm nursing needs, fees and availability before booking.',
    text: 'Joondanna families can ask about ongoing community nursing, medication support and home visits for an ageing parent. Tell us your suburb and the type of visit requested so we can confirm scheduling.',
    service: '/community-nursing', label: 'Community nursing care',
  },
  scarborough: {
    title: 'Home Nursing & Aged Care Scarborough | Care N Cure',
    description: 'Registered nurse home visit enquiries in Scarborough for aged care, clinical support and recovery after hospital. Ask about your suburb and availability.',
    text: 'If travelling to outpatient appointments is difficult and you live in Scarborough, ask whether the clinical care you need can be delivered during a home visit. Your nurse can discuss suitability and any treating clinician instructions required.',
    service: '/home-care-north-of-the-river', label: 'Explore northern Perth service coverage',
  },
  duncraig: {
    title: 'Home Nursing & Wound Care Duncraig | Care N Cure',
    description: 'Ask about registered nurse home visits in Duncraig for wound dressings, post-operative recovery and medication support. Visits by arrangement.',
    text: 'For planned wound dressings or a recovery visit in Duncraig, tell us the nature of the care and your treating clinician’s instructions during clinical intake. Ask about timing and written fees before the first visit.',
    service: '/wound-care', label: 'Discuss wound dressing services',
  },
  leederville: {
    title: 'Home Nursing Leederville & North Perth | Care N Cure',
    description: 'Discuss in-home registered nurse visits in Leederville (6007) and North Perth (6006). Ask about clinical needs, private fees and appointment availability.',
    text: 'We accept nursing enquiries from Leederville and North Perth households. For clinical visits such as medication checks or wound care, tell us your address, the requested visit and any clinician directions. A nurse can discuss the appropriate next steps.',
    service: '/private-nursing', label: 'Arrange a private nursing enquiry',
  },
  fremantle: {
    title: 'Home Nursing & Aged Care Fremantle | Care N Cure',
    description: 'Ask about nurse-led aged care and home nursing in Fremantle. Discuss wound dressings, hospital recovery or ongoing support with a nurse coordinator.',
    text: 'Fremantle families arranging care for an older person can ask about private nursing, assistance with daily routines and clinical monitoring. For hospital-to-home visits, have the discharge instructions ready for your nurse intake.',
    service: '/aged-care-at-home-perth', label: 'Aged care at home in Perth',
  },
  'east-fremantle': {
    title: 'Aged Care at Home & Nursing East Fremantle | Care N Cure',
    description: 'Discuss aged care and registered nurse home visits in East Fremantle, including wound dressing and medication support. Check fees and availability.',
    text: 'For East Fremantle households with an ongoing care plan, discuss how visits are coordinated, who will be the family contact and what clinical procedures are required. Confirm any funded service before arranging it.',
    service: '/your-dedicated-nurse', label: 'Dedicated nurse coordination',
  },
  melville: {
    title: 'Aged Care at Home & Nursing Melville | Care N Cure',
    description: 'Ask about aged care at home and registered nurse visits in Melville, including wound care, medication and ongoing nursing. Visits by arrangement.',
    text: 'Melville residents can enquire about private home nursing and support for an ageing parent. If you have a Support at Home budget, your registered provider must confirm an approved clinical service and written arrangement before any funded visit.',
    service: '/support-at-home', label: 'How Support at Home nursing is arranged',
  },
  como: {
    title: 'Aged Care & Home Nursing Como WA | Care N Cure',
    description: 'In-home aged care & registered nurse visits across Como, Manning & Salter Point. Wound care, medication support & hospital recovery. Call 1300 919 663.',
    text: 'Como, Manning, and Salter Point residents can enquire about one-on-one Registered Nurse home visits for medication safety, wound dressings, and aged care support by arrangement.',
    service: '/aged-care-at-home-perth', label: 'Aged care nursing in Perth',
  },
  applecross: {
    title: 'Aged Care & Private Nurse Applecross WA | Care N Cure',
    description: 'Private Registered Nurse visits & in-home aged care across Applecross, Mount Pleasant & Ardross. Wound care, medication checks & recovery. Call 1300 919 663.',
    text: 'Applecross families can arrange private home nursing visits, post-hospital recovery checks, and ongoing clinical support for older parents alongside local GPs.',
    service: '/private-nursing', label: 'Private nursing at home',
  },
}

// Neighbouring areas grouped for useful navigation, not evidence of a separate local office.
const relatedAreaGroups = [
  ['gosnells', 'maddington', 'kenwick', 'huntingdale', 'thornlie', 'langford', 'beckenham'],
  ['harrisdale', 'piara-waters', 'southern-river', 'canning-vale', 'forrestdale', 'willetton'],
  ['armadale', 'kelmscott', 'byford', 'forrestdale', 'gosnells'],
  ['rockingham', 'baldivis', 'cockburn-central', 'bull-creek'],
  ['fremantle', 'east-fremantle', 'bicton', 'melville', 'applecross', 'booragoon'],
  ['melville', 'applecross', 'booragoon', 'mount-pleasant', 'bull-creek', 'south-perth', 'como'],
  ['south-perth', 'como', 'victoria-park', 'applecross', 'mount-pleasant'],
  ['nedlands', 'subiaco', 'claremont', 'shenton-park', 'dalkeith', 'cottesloe'],
  ['cottesloe', 'city-beach', 'floreat', 'wembley', 'claremont', 'scarborough'],
  ['joondalup', 'sorrento', 'duncraig', 'karrinyup', 'scarborough'],
  ['joondanna', 'leederville', 'mount-lawley', 'inglewood', 'wembley'],
  ['midland', 'victoria-park', 'inglewood', 'mount-lawley', 'kenwick'],
]

function relatedAreaData(id: string): SuburbData[] {
  const related = new Set<string>()
  for (const group of relatedAreaGroups) {
    const i = group.indexOf(id)
    if (i === -1) continue
    for (let offset = 1; offset < group.length; offset++) related.add(group[(i + offset) % group.length])
  }
  return [...related].filter(slug => slug !== id && !regionalEnquiryOnly.has(slug) && suburbsMap[slug]).slice(0, 5).map(slug => suburbsMap[slug])
}

const localPlanning: Record<string, { heading: string; text: string; links: { href: string; label: string }[] }> = {
  gosnells: { heading: 'Planning nursing visits in Gosnells and nearby suburbs', text: 'If an older family member needs support at home, identify the clinical task and how often it is required. A family member can contact our nurse desk directly, arrange the free initial clinical assessment and ask about a clear written quote for subsequent visits. Our Gosnells office is the headquarters, not a walk-in clinic; contact us to arrange home nursing.', links: [{ href: '/locations/maddington', label: 'Maddington nursing' }, { href: '/locations/thornlie', label: 'Thornlie home visits' }, { href: '/aged-care-at-home-perth', label: 'Aged care at home' }] },
  maddington: { heading: 'Home nursing and medication support in Maddington', text: 'If arranging recurring nursing visits for an older person at home, tell the nurse coordinator the planned medication or wound-care schedule, which person holds the treatment instructions and whether visits are ongoing. Our nearby Gosnells office can help arrange a free initial clinical assessment by availability, with subsequent care quoted in writing.', links: [{ href: '/medication-management', label: 'Medication support' }, { href: '/locations/gosnells', label: 'Gosnells office and service area' }, { href: '/locations/kenwick', label: 'Kenwick home nursing' }] },
  thornlie: { heading: 'Organising clinical nursing at home in Thornlie', text: 'When a family member needs clinical care or assistance with daily routines, describe both needs separately. Ask about a free initial assessment and whether a planned clinical visit or a different support service is appropriate. The nearby Gosnells office can discuss scheduling and confirm any subsequent fees in writing.', links: [{ href: '/aged-care-at-home-perth', label: 'Aged care at home' }, { href: '/locations/huntingdale', label: 'Huntingdale nursing' }, { href: '/locations/gosnells', label: 'Gosnells office and service area' }] },
  kenwick: { heading: 'Clinical home visits for Kenwick households', text: 'For a requested dressing, catheter or medication visit, provide any instructions from the treating clinician and tell the nursing team how often the task is needed. We can discuss the clinical requirements and planned visit availability with you before arranging care from our Gosnells office.', links: [{ href: '/registered-nurses-clinical-care-services', label: 'Registered nurse clinical care' }, { href: '/locations/maddington', label: 'Maddington nursing' }, { href: '/locations/gosnells', label: 'Gosnells office' }] },
  huntingdale: { heading: 'Planning nursing care for an older family member in Huntingdale', text: 'If you are arranging care while waiting for a funded assessment, ask about private nursing and what support can be safely delivered at home. Any later Support at Home arrangement must be agreed with the registered provider. You can enquire through our Gosnells office without a GP referral; some clinical procedures still require treatment instructions.', links: [{ href: '/support-at-home-guide', label: 'Support at Home guidance' }, { href: '/locations/southern-river', label: 'Southern River home care' }, { href: '/locations/thornlie', label: 'Thornlie nursing' }] },
  'canning-vale': { heading: 'Planning wound dressings and recurring home visits in Canning Vale', text: 'When regular wound care or clinical monitoring is required, let the nurse know the requested frequency, any dressing instructions and the preferred visit time. We can discuss a free initial assessment and agree subsequent visits and costs. Our real office is in nearby Gosnells, with home visits arranged across Canning Vale and Greater Perth.', links: [{ href: '/wound-care', label: 'Wound dressing at home' }, { href: '/locations/harrisdale', label: 'Harrisdale nursing' }, { href: '/locations/piara-waters', label: 'Piara Waters nursing' }] },
  joondalup: { heading: 'Planning home nursing after hospital in northern Perth', text: 'If you are preparing to return home in Joondalup, tell us the proposed discharge date, any written wound or medication instructions, and which family member will be available. We can discuss a suitable assessment and schedule before you return home. Visits depend on clinical suitability and availability.', links: [{ href: '/hospital-discharge-care-perth', label: 'Hospital-to-home nursing' }, { href: '/locations/duncraig', label: 'Duncraig nursing' }, { href: '/home-care-north-of-the-river', label: 'North of the River home care' }] },
  rockingham: { heading: 'Recurring nursing and aged care for Rockingham households', text: 'If repeated travel for clinical visits is difficult, ask what can be safely provided at home and how frequently a registered nurse might need to visit. Confirm the clinical care plan, visit duration, supplies and any travel terms before agreeing private care. If government-funded care is involved, confirm approval with your registered provider.', links: [{ href: '/pricing', label: 'Private visit prices and written quotes' }, { href: '/locations/baldivis', label: 'Baldivis home nursing' }, { href: '/support-at-home', label: 'Support at Home nursing' }] },
  fremantle: { heading: 'Planning wound care and recovery visits in Fremantle', text: 'When a family member needs support after a procedure, ask their treating team about the required dressing schedule and any written instructions. Tell the nursing coordinator about home access or mobility needs, and discuss whether clinical care at home is appropriate. The date and fees of any visit are confirmed before booking.', links: [{ href: '/wound-care', label: 'Wound care at home' }, { href: '/locations/east-fremantle', label: 'East Fremantle nursing' }, { href: '/locations/bicton', label: 'Bicton home visits' }] },
  melville: { heading: 'Organising aged care and funded nursing in Melville', text: 'If an ageing parent needs both personal support and clinical nursing, make a list of the daily tasks and clinical care requested. This helps separate nursing needs from general assistance and clarify which services require funding approval. For Support at Home, speak with your registered provider before confirming an associated nursing arrangement.', links: [{ href: '/support-at-home-guide', label: 'Support at Home family guide' }, { href: '/locations/applecross', label: 'Applecross nursing' }, { href: '/locations/booragoon', label: 'Booragoon home care' }] },
  armadale: { heading: 'Home recovery planning for Armadale and Kelmscott', text: 'For a planned return home, arrange the nursing enquiry with the patient or authorised family contact. Share the proposed return date and care instructions, then ask about the free initial clinical assessment, the next available visit and how nursing coordination can fit the treating team’s plan.', links: [{ href: '/referrals', label: 'GP and hospital referrals' }, { href: '/locations/kelmscott', label: 'Kelmscott nursing' }, { href: '/locations/byford', label: 'Byford home visits' }] },
  midland: { heading: 'Arranging clinical nursing in eastern Perth', text: 'For Midland or Guildford residents, describe the care needed, whether it is a one-off visit or ongoing monitoring, and the exact suburb. If a family is arranging support after treatment at hospital, discuss the proposed discharge date and any clinician instructions with our nurse coordinator. Home visits are arranged according to suitability and availability.', links: [{ href: '/community-nursing', label: 'Community nursing' }, { href: '/locations/victoria-park', label: 'Inner-east Perth home visits' }, { href: '/referrals', label: 'Referral enquiries' }] },
  'cockburn-central': { heading: 'Planning home care in Cockburn Central and the southern corridor', text: 'For people returning to the Cockburn area after hospital, share the written care instructions and indicate whether help is needed with wound dressings, medication support or ongoing aged care. Ask when the first assessment can be arranged and whether the proposed clinical tasks are suitable for home care.', links: [{ href: '/hospital-discharge-care-perth', label: 'Hospital discharge nursing' }, { href: '/locations/bull-creek', label: 'Bull Creek home nursing' }, { href: '/locations/rockingham', label: 'Rockingham home visits' }] },
}

// Resolve metadata dynamically
export async function generateMetadata({ params }: { params: Promise<{ suburb: string }> }): Promise<Metadata> {
  const { suburb } = await params
  const data = suburbsMap[suburb]
  if (!data) return {}
  if (regionalEnquiryOnly.has(suburb)) {
    return {
      title: { absolute: `Home Nursing Enquiries for ${data.name}, WA | Care N Cure` },
      description: `Based in Gosnells, Care N Cure can discuss whether home nursing in ${data.name} can be arranged. Ask about coverage, availability and fees before booking.`,
      alternates: { canonical: `https://carencure.com.au/locations/${suburb}` },
      robots: { index: false, follow: true },
    }
  }

  // Use a distinct primary service intent per verified priority location.
  // These are service-area descriptions, not promises of funding or immediate availability.
  const intent = priorityLocalIntent[suburb]
  const pageTitle = intent?.title ?? `Home Nursing & Aged Care ${data.name} | Care N Cure`
  const pageDesc = intent?.description ?? `Arrange registered nurse visits in ${data.name} for home nursing, aged care and wound care. Ask about availability and private fees. Call 1300 919 663.`

  const customKeywords = [
    `aged care ${data.name.toLowerCase()}`,
    `home care ${data.name.toLowerCase()}`,
    `home care services ${data.name.toLowerCase()}`,
    `community nursing care ${data.name.toLowerCase()}`,
    `aged care at home ${data.name.toLowerCase()}`,
    `support at home ${data.name.toLowerCase()}`,
    `home care packages ${data.name.toLowerCase()}`,
    `ndis nursing ${data.name.toLowerCase()}`,
    `private nurse ${data.name.toLowerCase()}`,
    `wound care ${data.name.toLowerCase()}`,
  ]

  if (suburb === 'rockingham') {
    customKeywords.push(
      'community nursing care baldivis',
      'community nursing care rockingham',
      'at home nurse baldivis'
    )
  } else if (suburb === 'joondalup' || suburb === 'joondanna') {
    customKeywords.push(
      'home care north of the river',
      'home care northern suburbs perth',
      `in home nursing ${data.name.toLowerCase()}`
    )
  } else if (suburb === 'south-perth') {
    customKeywords.push(
      'home nurse south perth',
      'in home nurse como',
      'aged care south perth'
    )
  } else if (suburb === 'gosnells') {
    customKeywords.push(
      'home nurse gosnells',
      'nursing care gosnells',
      'aged care gosnells',
      'nurse at home maddington',
      'in home nursing kenwick'
    )
  } else if (suburb === 'claremont') {
    customKeywords.push(
      'home nurse claremont',
      'wound care nurse claremont perth',
      'in home nursing claremont'
    )
  }

  return {
    title: {
      absolute: pageTitle,
    },
    description: pageDesc,
    alternates: { canonical: `https://carencure.com.au/locations/${suburb}` },
    keywords: customKeywords,
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: `https://carencure.com.au/locations/${suburb}`,
      type: 'website',
      siteName: 'Care N Cure Nursing Care Services',
      locale: 'en_AU',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
    },
  }
}

export default async function SuburbPage({ params }: { params: Promise<{ suburb: string }> }) {
  const { suburb } = await params
  const data = suburbsMap[suburb]
  if (!data) {
    notFound()
  }

  const isRegional = regionalEnquiryOnly.has(suburb)
  if (isRegional) {
    return (
      <>
        <PageHeader
          title={`Home Nursing Enquiries for ${data.name}, WA`}
          subtitle="Our team is based in Gosnells. Please check regional availability before arranging a visit."
          breadcrumbItems={[
            { name: 'Locations', href: '/locations' },
            { name: data.name, href: `/locations/${suburb}` },
          ]}
          label={data.region}
        />
        <section className="section-py bg-white">
          <div className="section-container max-w-3xl space-y-5">
            <h2 className="text-navy text-2xl font-bold">Check availability in {data.name}</h2>
            <p className="text-body">Tell us your suburb and ask whether we can arrange the type of nursing visit you need. Perth metro prices, travel terms and start times do not apply to regional enquiries. Confirm any proposed visit and fees in writing first.</p>
            <a className="text-teal-text font-semibold underline" href="tel:1300919663">Call 1300 919 663</a>
            <p className="text-body">For a medical emergency, call 000.</p>
            <Link className="text-teal-text font-semibold underline" href="/locations">Browse Perth metro locations</Link>
          </div>
        </section>
      </>
    )
  }
  const isNorthOfRiver = ['Inner North', 'Northern Suburbs'].includes(data.region)
  const intent = priorityLocalIntent[suburb]
  const faqs = [
    {
      question: `How can I arrange a registered nurse home visit in ${data.name}, WA?`,
      answer: `Care N Cure is based in Gosnells and accepts enquiries for ${data.name} and nearby ${data.surroundingSuburbs}. Call 1300 919 663 to discuss the clinical care needed, exact suburb, availability and fees. A GP referral is not required to enquire about private care; some procedures may require clinician instructions.`,
    },
    {
      question: `What aged care at home is available in ${data.name}?`,
      answer: 'Ask about planned nursing visits, personal care, medication support and wound care depending on individual needs. We visit clients in their homes and, by arrangement, residential facilities; we do not operate a residential aged-care facility.',
    },
    {
      question: `Can I arrange nursing before returning home from hospital in ${data.name}?`,
      answer: 'Yes, enquire before discharge to discuss your care plan and proposed return date. Availability depends on clinical needs, staffing and location. For a medical emergency, call 000.',
    },
    {
      question: `What does a private home nurse cost in ${data.name}?`,
      answer: 'Discuss the published weekday rates, visit duration, clinical requirements and travel terms with the nurse coordinator and ask for a written quote before booking.',
    },
    {
      question: 'Can Support at Home funding cover nursing?',
      answer: 'Care N Cure is not a registered Support at Home provider and does not manage your budget. Ask your registered provider to confirm eligibility, approve the service and agree an arrangement. Private nursing has separate fees.',
    },
  ]

  return (
    <>
      <SuburbPageSchema suburb={data.name} url={`/locations/${suburb}`} />
      <FAQPageSchema faqs={faqs} />

      <PageHeader
        title={`Home Nursing & Aged Care at Home in ${data.name}`}
        subtitle={
          ['bunbury', 'busselton', 'albany', 'geraldton'].includes(suburb)
            ? `AHPRA Registered Nurses providing clinical at-home nursing care and aged care in-home support across ${data.name} and surrounding Western Australia communities.`
            : `AHPRA Registered Nurses providing clinical at-home nursing care and aged care in-home support across ${data.name} and surrounding Perth suburbs.`
        }
        breadcrumbItems={[
          { name: 'Locations', href: '/locations' },
          { name: data.name, href: `/locations/${suburb}` },
        ]}
        label={data.region}
      />

      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Main Content */}
            <div className="lg:col-span-7 space-y-8">

              <div>
                <p className="section-label mb-2">Serving {data.region}</p>
                <h2 className="text-navy text-3xl font-bold">
                  {suburb === 'armadale'
                    ? 'At-Home Nurse & Aged Care In-Home Support in Armadale, Perth'
                    : `At-Home Nurse & Aged Care In-Home Support in ${data.name}, Perth WA`}
                </h2>
                <div className="section-divider" />
                <p className="text-body text-lg leading-relaxed mt-4">
                  {intent?.description ?? data.description}
                </p>

                {/* At-home nurse intent answer box */}
                {data.fromBase && (
                  <p className="inline-flex items-center gap-2 mt-4 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {data.id === 'gosnells' ? 'Office & headquarters: 2232B Albany Hwy, Gosnells WA 6110 · no walk-ins' : `Home nursing visits in ${data.name} by arrangement`}
                  </p>
                )}
                <div className="bg-teal-subtle/40 p-5 rounded-xl border border-teal-border mt-4 space-y-3">
                  <p className="text-navy font-semibold text-sm leading-relaxed">
                    <strong>Looking for a home nurse in {data.name}?</strong> Ask about planned registered nurse visits for aged care, wound dressings, medication support and recovery after hospital. Our phone enquiries and nursing support are available 24/7; visits depend on availability. For a medical emergency, call 000.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="tel:1300919663"
                      className="inline-flex items-center gap-1.5 bg-navy hover:bg-navy-light text-white font-bold text-xs px-3.5 py-2 rounded-lg transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-teal-accent" />
                      Call 1300 919 663
                    </a>
                    <a
                      href={`https://wa.me/61481748516?text=${encodeURIComponent(`Hi Care N Cure, I would like to enquire about in-home nursing in ${data.name}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs px-3.5 py-2 rounded-lg transition-colors"
                    >
                      WhatsApp RN
                    </a>
                  </div>
                </div>

                <p className="text-body leading-relaxed mt-3">
                  {getLocalText(data)}
                </p>
                {intent ? (
                  <div className="text-body leading-relaxed mt-3 bg-teal-50/50 p-4 rounded-xl border border-teal-100/50 space-y-3">
                    <p>{intent.text}</p>
                    <Link href={intent.service} className="text-teal-text font-semibold underline">{intent.label}</Link>
                  </div>
                ) : data.localSpecificText && (
                  <p className="text-body leading-relaxed mt-3 font-semibold text-navy bg-teal-50/50 p-4 rounded-xl border border-teal-100/50">
                    {data.localSpecificText}
                  </p>
                )}
                <p className="text-body leading-relaxed mt-3">
                  Care N Cure is a Perth-based nursing practice founded by Jinu — a registered nurse with over a decade of hospital and community nursing experience. We provide in-home nursing visits across {data.name} and all adjacent Perth suburbs.
                </p>

                {localPlanning[suburb] && (
                  <section className="bg-surface rounded-2xl border border-border p-5 sm:p-6 space-y-3">
                    <h2 className="text-navy text-xl font-bold">{localPlanning[suburb].heading}</h2>
                    <p className="text-body leading-relaxed">{localPlanning[suburb].text}</p>
                    <div className="flex flex-wrap gap-2">
                      {localPlanning[suburb].links.map(link => <Link key={link.href} href={link.href} className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-teal-border bg-white text-teal-text font-semibold text-sm hover:underline">{link.label} →</Link>)}
                    </div>
                  </section>
                )}

                {suburb === 'armadale' && (
                  <div className="space-y-6 pt-6 border-t border-border mt-6">
                    <h2 className="text-navy text-2xl font-bold">In-Home Clinical Nursing for Armadale & South-East Perth Families</h2>
                    <p className="text-body leading-relaxed">
                      Finding qualified, consistent clinical care at home can be challenging for families navigating post-operative recovery or caring for aging parents. In Armadale and neighboring communities, Care N Cure provides a direct alternative to institutional aged care facilities or rotating agency rosters. Every client is paired with a dedicated AHPRA-Registered Nurse Coordinator who gets to know your medical background, coordinates with your doctors, and visits on a predictable schedule.
                    </p>

                    <h3 className="text-navy text-xl font-bold">Local Service Coverage in Armadale & South-East Perth</h3>
                    <p className="text-body leading-relaxed text-sm">
                      Operating from our headquarters in Gosnells (2232B Albany Hwy), our nursing team regularly visits clients across the City of Armadale. We actively service <strong>Armadale, Kelmscott, Seville Grove, Mount Nasura, Mount Richon, Roleystone, Bedfordale, Wungong, and Champion Lakes</strong> — from short sterile wound visits to extended day shifts, with transparent pricing confirmed upfront.
                    </p>

                    <h3 className="text-navy text-xl font-bold">Post-Hospital Recovery Support: Returning Home to Armadale</h3>
                    <p className="text-body leading-relaxed text-sm">
                      For Armadale residents returning home after hospital care — including from facilities such as <strong>Armadale Health Service (Armadale Kelmscott Memorial Hospital)</strong> or <strong>Fiona Stanley Hospital</strong> — safe recovery depends on continuous care at home. Care N Cure accepts referrals from hospital discharge planners, doctors, GPs and allied-health professionals across Perth, subject to client suitability, consent and service availability. With client and family consent, our Registered Nurses review discharge summaries, verify medications with your doctor, and plan clinically appropriate dressing visits subject to confirmed availability.
                    </p>
                    <p className="text-xs text-amber-900 bg-amber-50 p-3 rounded-lg border border-amber-200/80 leading-relaxed">
                      <strong>Medical Notice:</strong> We are not an emergency service. For urgent or life-threatening concerns, call <strong>000</strong>.
                    </p>

                    <h3 className="text-navy text-xl font-bold">Common In-Home Clinical Needs in Armadale</h3>
                    <ul className="space-y-2.5 text-body text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-teal-accent font-bold">•</span>
                        <span><strong>Complex Wound Management:</strong> Aseptic dressings for surgical incisions, diabetic foot ulcers, pressure injuries, and skin tears.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-teal-accent font-bold">•</span>
                        <span><strong>Medication Safety & Injections:</strong> Subcutaneous injections (e.g. Clexane, insulin), medication reconciliation against hospital lists, and Webster-pak supervision.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-teal-accent font-bold">•</span>
                        <span><strong>Chronic Disease Monitoring:</strong> Routine clinical tracking of blood pressure, blood glucose, oxygen saturation, and respiratory stability for elderly parents.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-teal-accent font-bold">•</span>
                        <span><strong>Catheter & Continence Support:</strong> Routine clinical care and management for indwelling and supra-pubic catheters by registered clinicians.</span>
                      </li>
                    </ul>

                    <h3 className="text-navy text-xl font-bold">Flexible Funding: Private-Pay, Home Care Packages & NDIS</h3>
                    <p className="text-body leading-relaxed text-sm">
                      Clinical nursing in Armadale is available through private fee-for-service with Registered Nursing visits starting $80* (weekdays). For <strong>Support at Home</strong> or <strong>NDIS</strong> enquiries, confirm the specific service and billing with your registered provider or plan manager before booking.
                    </p>

                    <h3 className="text-navy text-xl font-bold">What Happens on Your First Armadale Home Visit?</h3>
                    <p className="text-body leading-relaxed text-sm">
                      On our initial visit, your dedicated Nurse Coordinator conducts a comprehensive clinical intake: reviewing current vitals, evaluating mobility and home safety, assessing any open wounds, and reconciling all medications. Together with you and your family, we develop an individualised care plan that integrates with your treating Armadale GP or specialist.
                    </p>

                    <div className="p-5 bg-teal-50/80 rounded-xl border border-teal-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-navy font-bold text-base">Need in-home nursing in Armadale?</p>
                        <p className="text-body text-xs mt-0.5">Speak directly with a Perth registered nurse about scheduling an initial clinical assessment.</p>
                      </div>
                      <a href="tel:1300919663" className="btn-phone text-xs px-5 py-2.5 shrink-0">
                        Call 1300 919 663
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Local family mindset — answers the real worries behind "aged care [suburb]" searches */}
              <div className="space-y-4 p-6 rounded-2xl border border-border bg-surface">
                <h2 className="text-navy text-2xl font-bold">What {data.name} families usually ask us first</h2>
                <div className="space-y-4 text-sm text-body leading-relaxed">
                  <div>
                    <h3 className="text-navy font-bold text-base">&ldquo;Mum&apos;s Home Care Package changed to Support at Home — what does that mean?&rdquo;</h3>
                    <p className="mt-1">Since 1 November 2025, Home Care Packages have been replaced by the Support at Home program, with budgets managed quarterly. Under Support at Home, clinical care such as registered nursing does not attract a participant contribution. We explain your options in plain English and work alongside your provider or self-managed arrangement. <Link href="/support-at-home" className="text-teal-text font-semibold hover:underline">Read our Support at Home guide</Link>.</p>
                  </div>
                  <div>
                    <h3 className="text-navy font-bold text-base">&ldquo;We&apos;re stuck waiting for My Aged Care — can someone help now?&rdquo;</h3>
                    <p className="mt-1">Ask about private visits while you wait. Any start date and care arrangements depend on assessment and availability. If funding is approved, check with your registered provider before changing the arrangement.</p>
                  </div>
                  <div>
                    <h3 className="text-navy font-bold text-base">&ldquo;Will it be a different stranger every week?&rdquo;</h3>
                    <p className="mt-1">No. Large agencies often rotate staff. With Care N Cure, one dedicated Registered Nurse gets to know your parent, their GP, and their routine — and is the person you call.</p>
                  </div>
                  <div>
                    <h3 className="text-navy font-bold text-base">&ldquo;Are you actually local?&rdquo;</h3>
                    <p className="mt-1">
                      Our Perth nursing practice is based at 2232B Albany Hwy, Gosnells WA 6110. See our{' '}
                      <a
                        href="https://share.google/TWCuyt9lv2XjOgTxH"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-text font-semibold hover:underline"
                      >
                        Google Business Profile
                      </a>. {data.id === 'gosnells' ? 'Gosnells is our office and headquarters, not a walk-in clinic. Contact us to arrange home nursing.' : `Ask about planned home visits in ${data.name} and nearby ${data.surroundingSuburbs}.`}
                      {isNorthOfRiver && (
                        <>
                          {' '}See our{' '}
                          <Link href="/home-care-north-of-the-river" className="text-teal-text font-semibold hover:underline">
                            Perth North of the River Nursing Hub
                          </Link>.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {['gosnells', 'maddington', 'thornlie', 'kenwick', 'huntingdale', 'southern-river', 'canning-vale', 'harrisdale', 'piara-waters', 'armadale', 'kelmscott'].includes(suburb) && (
                <section className="space-y-3 border-t border-border pt-6" aria-label="Explore nursing services">
                  <h2 className="text-navy text-2xl font-bold">Explore home nursing services in {data.name}</h2>
                  <p className="text-body text-sm leading-relaxed">Find the service you need, then ask about assessment and visits by arrangement.</p>
                  <ul className="grid gap-2 text-sm sm:grid-cols-2">
                    {[
                      ['Private nursing at home', '/private-nursing'], ['Community nursing', '/community-nursing'],
                      ['Aged care at home', '/aged-care-at-home-perth'], ['NDIS nursing enquiries', '/ndis-nursing'],
                      ['Wound care', '/wound-care'], ['Medication management', '/medication-management'],
                      ['Catheter care', '/catheter-care-perth'], ['In-home respite care', '/respite-care-perth'],
                      ['Hospital discharge nursing', '/hospital-discharge-care-perth'], ['Personal and daily living support', '/personal-care'],
                    ].map(([label, href]) => <li key={href}><Link href={href} className="text-teal-text font-semibold hover:underline">{label}</Link></li>)}
                  </ul>
                  <Link href="/services" className="text-teal-text font-semibold hover:underline">View all nursing and allied health services</Link>
                </section>
              )}

              {/* Government-Funded Care Section: Support at Home & NDIS */}
              <div className="space-y-6 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-teal-accent font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Government Funding Options in {data.name}</span>
                </div>
                <h2 className="text-navy text-2xl font-bold">
                  Government-Funded Care in {data.name}: Support at Home & NDIS
                </h2>
                <p className="text-body leading-relaxed text-sm">
                  Navigating government health funding can feel confusing. At Care N Cure, we work with families across {data.name} and surrounding {data.surroundingSuburbs} to maximize their approved budgets without administrative friction or revolving agency rosters.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Support at Home Card */}
                  <div className="bg-surface p-5 rounded-2xl border border-border space-y-3">
                    <span className="inline-block px-3 py-1 bg-teal-subtle text-teal-text text-xs font-bold rounded-full uppercase tracking-wider">
                      Aged Care (65+)
                    </span>
                    <h3 className="text-navy font-bold text-lg">Support at Home in {data.name}</h3>
                    <p className="text-body text-xs leading-relaxed">
                      Under the Australian Government Support at Home program, <strong>clinical nursing has $0 client contribution</strong>. If you or your parent in {data.name} has a Support at Home budget, ask the registered provider whether the service is approved and can be arranged with an outside nurse. Private visits are billed separately.
                    </p>
                    <ul className="text-xs text-body space-y-1.5 pt-1">
                      <li className="flex items-center gap-1.5 font-medium text-navy">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-accent shrink-0" />
                        <span>Wound care & sterile dressing routines</span>
                      </li>
                      <li className="flex items-center gap-1.5 font-medium text-navy">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-accent shrink-0" />
                        <span>Medication management & vitals tracking</span>
                      </li>
                    </ul>
                    <div className="pt-2">
                      <Link
                        href="/support-at-home/clinical-nursing"
                        className="inline-flex items-center gap-1 text-xs font-bold text-teal-text hover:underline"
                      >
                        Learn about Support at Home clinical nursing →
                      </Link>
                    </div>
                  </div>

                  {/* NDIS Card */}
                  <div className="bg-surface p-5 rounded-2xl border border-border space-y-3">
                    <span className="inline-block px-3 py-1 bg-teal-subtle text-teal-text text-xs font-bold rounded-full uppercase tracking-wider">
                      NDIS Participants
                    </span>
                    <h3 className="text-navy font-bold text-lg">NDIS Nursing Care in {data.name}</h3>
                    <p className="text-body text-xs leading-relaxed">
                      If you are <strong>plan-managed or self-managed</strong> in {data.name}, ask about suitable clinical nursing at home. Check that your plan covers the service, then confirm billing with your plan manager or directly with us before booking.
                    </p>
                    <ul className="text-xs text-body space-y-1.5 pt-1">
                      <li className="flex items-center gap-1.5 font-medium text-navy">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-accent shrink-0" />
                        <span>Catheter care (suprapubic & indwelling)</span>
                      </li>
                      <li className="flex items-center gap-1.5 font-medium text-navy">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-accent shrink-0" />
                        <span>PEG & enteral feeding, bowel care & insulin</span>
                      </li>
                    </ul>
                    <div className="pt-2">
                      <Link
                        href="/ndis-nursing/funding-guide"
                        className="inline-flex items-center gap-1 text-xs font-bold text-teal-text hover:underline"
                      >
                        Read the NDIS nursing participant guide →
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="bg-teal-50/70 p-4 rounded-xl border border-teal-100 flex items-start gap-3 text-xs text-navy">
                  <ShieldCheck className="w-5 h-5 text-teal-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">
                      {['bunbury', 'busselton', 'albany', 'geraldton'].includes(suburb)
                        ? `Transparent Regional WA Nursing Rates in ${data.name}`
                        : `Transparent In-Home Nursing Rates Across ${data.name}`}
                    </p>
                    <p className="text-body text-xs mt-0.5">
                      {['bunbury', 'busselton', 'albany', 'geraldton'].includes(suburb)
                        ? `Care N Cure offers transparent private Registered Nursing visits starting from $80* with any regional scheduling and travel terms confirmed in writing before care begins across ${data.name} (${data.region}).`
                        : `Dispatched from our Gosnells headquarters (2232B Albany Hwy), Registered Nursing visits start from $80* (up to $160/hr weekdays depending on duration and complexity), with all visit and travel terms confirmed in writing upfront across ${data.name}, Greater Perth, and surrounding WA regions.`}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-navy text-2xl font-bold">Why choose us in {data.name}?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  <div className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-teal-text flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-navy font-bold text-sm">Registered Nurses Only</h4>
                      <p className="text-body text-xs mt-1">We do not use support workers or assistants for clinical tasks.</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-teal-text flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-navy font-bold text-sm">Dedicated Nurse Coordination</h4>
                      <p className="text-body text-xs mt-1">We aim for continuity and discuss staffing and cover in your care plan.</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-teal-text flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-navy font-bold text-sm">Direct GP Updates</h4>
                      <p className="text-body text-xs mt-1">Handovers sent to doctors and surgeons after critical recoveries.</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-teal-text flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-navy font-bold text-sm">Zero Fabricated Data</h4>
                      <p className="text-body text-xs mt-1">Clear, professional communication, transparent pricing, and real records.</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Local Hospital Continuity Box */}
              <div className="bg-surface p-6 rounded-2xl border border-border space-y-4">
                <h3 className="text-navy text-lg font-bold flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-teal-text" />
                  Seamless hospital discharge
                </h3>
                <p className="text-body text-xs leading-relaxed">
                  If your loved one is returning to <strong>{data.name}</strong> from <strong>{data.nearestHospital}</strong>, ask about home nursing before the proposed discharge date. With consent, we can review your treating clinician instructions and discuss suitable wound care, medication support and monitoring.
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--teal-text)' }}>
                  <ShieldCheck className="w-4 h-4" />
                  Hospital names are local reference points, not formal affiliations.
                </div>
              </div>

              {/* Specific Services Offered Checklist */}
              <div className="space-y-4">
                <h3 className="text-navy text-xl font-bold">Services We Deliver in {data.name}:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-body">
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/support-at-home/clinical-nursing" className="hover:text-teal-text transition-colors font-medium">
                      Support at Home Clinical Nursing
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/ndis-nursing" className="hover:text-teal-text transition-colors font-medium">
                      NDIS Nursing (Plan & Self-Managed)
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/support-at-home/self-managed" className="hover:text-teal-text transition-colors font-medium">
                      Self-Managed Home Care Packages
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/post-hospital-care" className="hover:text-teal-text transition-colors font-medium">
                      Post-Hospital Recovery Care
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/private-nursing" className="hover:text-teal-text transition-colors font-medium">
                      Private Nursing at Home
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/wound-care" className="hover:text-teal-text transition-colors font-medium">
                      Sterile Wound Dressings
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/catheter-care-perth" className="hover:text-teal-text transition-colors font-medium">
                      Catheter &amp; Continence Care
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/dementia-care-perth" className="hover:text-teal-text transition-colors font-medium">
                      Dementia &amp; Memory Nursing
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/palliative-care-perth" className="hover:text-teal-text transition-colors font-medium">
                      Palliative Home Nursing
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/aged-care-at-home-perth" className="hover:text-teal-text transition-colors font-medium">
                      Aged Care at Home Coordination
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/medication-management" className="hover:text-teal-text transition-colors font-medium">
                      Medication Management & Injections
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/mobility-support" className="hover:text-teal-text transition-colors font-medium">
                      Mobility & Rehab Exercises
                    </Link>
                  </div>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-teal-text flex-shrink-0" />
                    <Link href="/companion-care" className="hover:text-teal-text transition-colors font-medium">
                      Companion & Respite Care
                    </Link>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column Form */}
            <div className="lg:col-span-5 space-y-6">
              <div className="lg:sticky lg:top-28 space-y-6">
                <ContactForm
                  title={`Enquire in ${data.name}`}
                  subtitle={`Provide your details below. Our Registered Nurse team will contact you to discuss clinical nursing support in ${data.name}.`}
                  defaultSuburb={data.name}
                />
                <CtaUncertaintyReducer />
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-10 bg-white border-t border-border">
        <div className="section-container">
          <TrustCredibilityStrip compact />
        </div>
      </section>

      {/* Suburb FAQ Section */}
      <section className="section-py bg-surface border-t border-border">
        <div className="section-container max-w-3xl">
          <div className="text-center mb-8">
            <h2 className="text-navy font-bold">Frequently Asked Questions</h2>
            <div className="section-divider mx-auto" />
          </div>
          <div className="card-base p-6 divide-y divide-border">
            {faqs.map((faq, index) => (
              <div key={index} className="py-4 first:pt-0 last:pb-0">
                <h4 className="text-navy font-bold mb-2">{faq.question}</h4>
                <p className="text-body text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby/Related Suburbs Internal Linking Section */}
      {(() => {
        const related = relatedAreaData(data.id)

        return (
          <section className="section-py bg-white border-t border-border">
            <div className="section-container">
              <div className="text-center mb-8">
                <h2 className="text-navy text-2xl font-bold">Related Perth home nursing service areas</h2>
                <div className="section-divider mx-auto" />
                <p className="text-body text-sm max-w-xl mx-auto mt-2">
                  Browse nearby and connected Perth service areas. Home visits are by arrangement; check your exact suburb and clinical needs with our nursing team.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-5xl mx-auto">
                {related.map((s) => (
                  <Link
                    key={s.id}
                    href={`/locations/${s.id}`}
                    className="flex flex-col p-4 rounded-xl border border-border bg-surface hover:border-teal-accent hover:shadow-xs transition-all text-center group"
                  >
                    <span className="text-navy font-bold text-sm group-hover:text-teal-text transition-colors">
                      {s.name}
                    </span>
                    <span className="text-muted-brand text-[10px] uppercase font-bold mt-1">
                      {s.region}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )
      })()}

      <CTASection
        title={`Need an at-home nurse or aged care support in ${data.name}?`}
        description={`Ask about availability for registered nurse home visits in ${data.name}. Private visits are quoted separately; check any funded arrangement with the responsible provider. Call 1300 919 663.`}
        secondaryLink={{ text: 'Book a Nurse in ' + data.name, href: '/contact', isPhone: false }}
      />
    </>
  )
}