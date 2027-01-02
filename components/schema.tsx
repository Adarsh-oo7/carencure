// ============================================================
// Care N Cure — Complete Schema Markup Suite
// All JSON-LD structured data for Google Rich Results
// ============================================================

const GBP_URL = 'https://share.google/TWCuyt9lv2XjOgTxH'
const SITE_URL = 'https://carencure.com.au'
const PHONE = '1300 919 663'
const PHONE_SCHEMA = '+611300919663'
const EMAIL = 'hello@carencure.com.au'
const ADDRESS = {
  streetAddress: '2232B Albany Hwy',
  addressLocality: 'Gosnells',
  addressRegion: 'WA',
  postalCode: '6110',
  addressCountry: 'AU',
}

const PHONE_SUPPORT_CONTACT = {
  '@type': 'ContactPoint',
  '@id': `${SITE_URL}/#phone-support`,
  contactType: 'Phone enquiries and nursing support',
  telephone: PHONE_SCHEMA,
  description: 'Available 24/7. In-home nursing visits are by arrangement. The Gosnells office does not accept walk-ins.',
  hoursAvailable: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
}

const AREA_SERVED = [
  'Perth', 'Greater Perth', 'Perth CBD', 'North Perth', 'South Perth',
  'Nedlands', 'Subiaco', 'Cottesloe', 'Claremont',
  'Mount Lawley', 'Inglewood', 'Gosnells', 'Armadale',
  'Rockingham', 'Fremantle', 'Mount Pleasant',
  'Wembley', 'Floreat', 'Leederville', 'Victoria Park',
  'Joondalup', 'Midland', 'Booragoon', 'Canning Vale',
  'Applecross', 'Scarborough', 'Sorrento', 'Duncraig',
  'Karrinyup', 'Como', 'Bicton', 'East Fremantle',
  'Shenton Park', 'Dalkeith', 'City Beach',
  'Harrisdale', 'Byford', 'Piara Waters', 'Thornlie',
  'Southern River', 'Forrestdale', 'Willetton', 'Kelmscott',
  'Cockburn Central', 'Success', 'Atwell', 'Bull Creek', 'Leeming',
  'Melville', 'Baldivis', 'Riverton', 'Huntingdale', 'Maddington',
  'Kenwick', 'Beckenham', 'Langford', 'Joondanna', 'Stirling',
  'Wanneroo', 'Kalamunda', 'Bayswater', 'Morley', 'Belmont',
  'Bassendean', 'Ellenbrook', 'Kwinana', 'Mandurah',
]

// ── MedicalOrganization (Homepage primary schema) ──────────────────────────
export function MedicalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalOrganization',
        '@id': `${SITE_URL}/#medicalorg`,
        name: 'CARE N CURE NURSING CARE SERVICES',
        legalName: 'CARE N CURE NURSING CARE SERVICES',
        taxID: '87152479362',
        alternateName: ['Care N Cure Nursing Care Services', 'Care N Cure', 'The Nurse Who Knows You'],
        url: SITE_URL,
        hasMap: GBP_URL,
        sameAs: [
          GBP_URL,
          'https://www.instagram.com/carencurenursing/',
        ],
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE_URL}/og-image.jpg`,
        description:
          'Perth-based registered nurse home care practice headquartered at 2232B Albany Hwy, Gosnells WA 6110. Dedicated nurse coordinators providing private nursing, aged care at home, NDIS nursing, wound care, medication management, and post-hospital care across Perth, WA.',
        slogan: 'One Client. One Nurse Coordinator. One Trusted Relationship.',
        telephone: PHONE_SCHEMA,
        email: EMAIL,
        address: {
          '@type': 'PostalAddress',
          ...ADDRESS,
        },
        priceRange: '$$',
        currenciesAccepted: 'AUD',
        paymentAccepted: 'Cash, Credit Card',
        contactPoint: PHONE_SUPPORT_CONTACT,
        areaServed: [
          {
            '@type': 'City',
            name: 'Perth',
            containedInPlace: { '@type': 'State', name: 'Western Australia' },
          },
          {
            '@type': 'State',
            name: 'Western Australia',
            containedInPlace: { '@type': 'Country', name: 'Australia' },
          },
          ...AREA_SERVED.filter((area) => area !== 'Perth').map((area) => ({
            '@type': 'City',
            name: area,
            containedInPlace: { '@type': 'State', name: 'Western Australia' },
          })),
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Care N Cure Healthcare & Nursing Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Private Nursing at Home',
                url: `${SITE_URL}/private-nursing`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Aged Care at Home Perth',
                url: `${SITE_URL}/aged-care-at-home-perth`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'NDIS Nursing Care',
                url: `${SITE_URL}/ndis-nursing`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Registered Nurse Clinical Care',
                url: `${SITE_URL}/registered-nurses-clinical-care-services`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Home Care Packages',
                url: `${SITE_URL}/homecare-packages`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Support at Home',
                url: `${SITE_URL}/support-at-home`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Post-Hospital Care',
                url: `${SITE_URL}/post-hospital-care`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Wound Care at Home',
                url: `${SITE_URL}/wound-care`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Medication Management',
                url: `${SITE_URL}/medication-management`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Mobility Support',
                url: `${SITE_URL}/mobility-support`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Companion Care',
                url: `${SITE_URL}/companion-care`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Personal Care at Home',
                url: `${SITE_URL}/personal-care`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Physiotherapy at Home',
                url: `${SITE_URL}/physiotherapy`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Nutritionist at Home',
                url: `${SITE_URL}/nutritionist`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Healthcare Referrals',
                url: `${SITE_URL}/referrals`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Hospital Discharge Care Perth',
                url: `${SITE_URL}/hospital-discharge-care-perth`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Support at Home 2026 Guide',
                url: `${SITE_URL}/support-at-home-guide`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Printable Clinical Referral Form (PDF)',
                url: `${SITE_URL}/referrals/print`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Community Nursing and Comprehensive Clinical Assessments',
                url: `${SITE_URL}/community-nursing`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Chronic Disease Management and Health Monitoring',
                url: `${SITE_URL}/registered-nurses-clinical-care-services`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Catheter and Continence Care',
                url: `${SITE_URL}/catheter-care-perth`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Ongoing Clinical Nursing Support for Complex Care Needs',
                url: `${SITE_URL}/your-dedicated-nurse`,
              },
            },
          ],
        },
        founder: [
          {
            '@type': 'Person',
            name: 'Jinu Maecheril Sukumaran',
            jobTitle: 'Registered Nurse (RN)',
            description: 'Founder with 10+ years clinical nursing experience',
            hasCredential: {
              '@type': 'EducationalOccupationalCredential',
              credentialCategory: 'Professional Registration',
              name: 'Registered Nurse',
              recognizedBy: {
                '@type': 'Organization',
                name: 'Australian Health Practitioner Regulation Agency (AHPRA)',
              },
            },
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Care N Cure',
        publisher: {
          '@id': `${SITE_URL}/#medicalorg`,
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── Organization schema ────────────────────────────────────────────────────
export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'CARE N CURE NURSING CARE SERVICES',
    legalName: 'CARE N CURE NURSING CARE SERVICES',
    alternateName: ['Care N Cure Nursing Care Services', 'Care N Cure', 'The Nurse Who Knows You'],
    taxID: '87152479362',
    url: SITE_URL,
    sameAs: [
      GBP_URL,
      'https://www.instagram.com/carencurenursing/',
    ],
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo.png`,
      width: 512,
      height: 512,
    },
    description:
      'Founder-led private nursing practice in Perth, WA headquartered at 2232B Albany Hwy, Gosnells. Registered nurses providing in-home clinical care, aged care at home, post-hospital recovery, wound care, and chronic disease management.',
    telephone: PHONE_SCHEMA,
    email: EMAIL,
    address: {
      '@type': 'PostalAddress',
      ...ADDRESS,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      telephone: PHONE_SCHEMA,
      email: EMAIL,
      availableLanguage: 'English',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── LocalBusiness (Homepage) ───────────────────────────────────────────────
export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'MedicalBusiness'],
    '@id': `${SITE_URL}/#local-business`,
    name: 'CARE N CURE NURSING CARE SERVICES',
    alternateName: ['Care N Cure Nursing Care Services', 'Care N Cure'],
    description:
      'In-home nursing care by AHPRA registered nurses headquartered at 2232B Albany Hwy, Gosnells WA 6110 (office — no walk-ins), visiting all suburbs across Greater Perth, WA (North, South, East, West & Outer Metro). Phone support 24/7.',
    url: SITE_URL,
    hasMap: GBP_URL,
    sameAs: [
      GBP_URL,
      'https://www.instagram.com/carencurenursing/',
    ],
    image: `${SITE_URL}/logo.png`,
    telephone: PHONE_SCHEMA,
    email: EMAIL,
    address: {
      '@type': 'PostalAddress',
      ...ADDRESS,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -32.0713,
      longitude: 116.0021,
    },
    priceRange: '$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Greater Perth, Western Australia',
      },
      {
        '@type': 'State',
        name: 'Western Australia',
        containedInPlace: { '@type': 'Country', name: 'Australia' },
      },
      ...AREA_SERVED.map((area) => ({
        '@type': 'City',
        name: area,
        containedInPlace: { '@type': 'State', name: 'Western Australia' },
      })),
    ],
    contactPoint: PHONE_SUPPORT_CONTACT,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── FAQPage schema (reusable) ──────────────────────────────────────────────
export function FAQPageSchema({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── Person schema (founders) ───────────────────────────────────────────────
export function PersonSchema({
  name,
  jobTitle,
  description,
}: {
  name: string
  jobTitle: string
  description?: string
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle,
    description,
    worksFor: {
      '@type': 'Organization',
      name: 'Care N Cure Nursing Care Services',
      url: SITE_URL,
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Professional Registration',
      name: 'Registered Nurse',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Nursing and Midwifery Board of Australia',
      },
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── MedicalWebPage + MedicalProcedure schema (service pages) ──────────────
export function ServicePageSchema({
  serviceName,
  description,
  url,
  procedureType,
  faqs,
  breadcrumb,
}: {
  serviceName: string
  description: string
  url: string
  procedureType?: string
  faqs?: { question: string; answer: string }[]
  breadcrumb?: { name: string; item: string }[]
}) {
  const pageId = `${SITE_URL}${url}#webpage`
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': pageId,
        url: `${SITE_URL}${url}`,
        name: serviceName,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: {
          '@type': 'MedicalProcedure',
          name: serviceName.split(' | ')[0],
          procedureType: procedureType ?? 'In-Home Nursing Care',
          followup: 'Regular home visits by dedicated nurse coordinator',
          howPerformed:
            'Registered Nurse visits patient at home for clinical assessments, medication management, wound care, and care coordination',
          preparation: 'Contact the registered nurse team to discuss clinical suitability, visit availability and written fees before arranging care',
        },
        ...(faqs && faqs.length > 0
          ? {
              mainEntity: {
                '@type': 'FAQPage',
                mainEntity: faqs.map(({ question, answer }) => ({
                  '@type': 'Question',
                  name: question,
                  acceptedAnswer: { '@type': 'Answer', text: answer },
                })),
              },
            }
          : {}),
        provider: {
          '@id': `${SITE_URL}/#medicalorg`,
        },
      },
      ...(breadcrumb && breadcrumb.length > 0
        ? [
            {
              '@type': 'BreadcrumbList',
              itemListElement: breadcrumb.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.name,
                item: item.item,
              })),
            },
          ]
        : []),
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── HowTo schema (for Google Rich Snippets & Voice Search) ───────────────────
export function HowToSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Book a Private Registered Nurse in Perth',
    description: 'Step-by-step guide to booking an AHPRA-registered nurse for in-home clinical care, post-hospital recovery, or wound management in Perth, WA.',
    totalTime: 'PT5M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Call or Enquire Online',
        text: 'Contact Care N Cure on 1300 919 663 or submit an enquiry online to speak directly with our Registered Nurse founder.',
        url: `${SITE_URL}/contact`,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Free In-Home Care Assessment',
        text: 'A Registered Nurse Coordinator conducts a comprehensive clinical assessment at your home or hospital bedside.',
        url: `${SITE_URL}/your-dedicated-nurse`,
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Receive Your Personalised Care Plan',
        text: 'We design a tailored clinical nursing plan coordinating medication, wound care, and GP handovers.',
        url: `${SITE_URL}/services`,
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Start In-Home Nursing Visits',
        text: 'Your registered nurse commences planned home visits according to your agreed care schedule.',
        url: `${SITE_URL}/private-nursing`,
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── Breadcrumb schema (standalone, reusable) ───────────────────────────────
export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; href: string }[]
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── Suburb LocalBusiness schema (location pages) ───────────────────────────
interface SuburbGeoData {
  lat: number
  lng: number
  postCode: string
  nearbySuburbs: string
}

const suburbGeo: Record<string, SuburbGeoData> = {
  nedlands:        { lat: -31.982,  lng: 115.806,  postCode: '6009', nearbySuburbs: 'Dalkeith, Crawley, Shenton Park' },
  subiaco:         { lat: -31.948,  lng: 115.826,  postCode: '6008', nearbySuburbs: 'Jolimont, West Perth, Daglish' },
  cottesloe:       { lat: -31.993,  lng: 115.756,  postCode: '6011', nearbySuburbs: 'Swanbourne, Peppermint Grove, Mosman Park' },
  gosnells:        { lat: -32.0713, lng: 116.0021, postCode: '6110', nearbySuburbs: 'Maddington, Kenwick, Thornlie' },
  armadale:        { lat: -32.149,  lng: 116.013,  postCode: '6112', nearbySuburbs: 'Kelmscott, Byford, Seville Grove' },
  rockingham:      { lat: -32.280,  lng: 115.729,  postCode: '6168', nearbySuburbs: 'Baldivis, Safety Bay, Port Kennedy' },
  applecross:      { lat: -32.012,  lng: 115.840,  postCode: '6153', nearbySuburbs: 'Mount Pleasant, Ardross, Myaree' },
  'mount-lawley':  { lat: -31.930,  lng: 115.878,  postCode: '6050', nearbySuburbs: 'Highgate, Inglewood, Maylands' },
  fremantle:       { lat: -32.056,  lng: 115.747,  postCode: '6160', nearbySuburbs: 'East Fremantle, South Fremantle, White Gum Valley' },
  'south-perth':   { lat: -31.978,  lng: 115.858,  postCode: '6151', nearbySuburbs: 'Como, Kensington, Victoria Park' },
  claremont:       { lat: -31.981,  lng: 115.783,  postCode: '6010', nearbySuburbs: 'Karrakatta, Mount Claremont, Swanbourne' },
  inglewood:       { lat: -31.919,  lng: 115.876,  postCode: '6052', nearbySuburbs: 'Maylands, Bedford, Mount Lawley' },
  booragoon:       { lat: -32.027,  lng: 115.833,  postCode: '6154', nearbySuburbs: 'Myaree, Kardinya, Bull Creek' },
  'canning-vale':  { lat: -32.079,  lng: 115.933,  postCode: '6155', nearbySuburbs: 'Willetton, Riverton, Thornlie' },
  wembley:         { lat: -31.928,  lng: 115.820,  postCode: '6014', nearbySuburbs: 'Jolimont, Wembley Downs, City Beach' },
  floreat:         { lat: -31.936,  lng: 115.800,  postCode: '6014', nearbySuburbs: 'Perry Lakes, City Beach, Wembley' },
  'mount-pleasant':{ lat: -32.010,  lng: 115.846,  postCode: '6153', nearbySuburbs: 'Brentwood, Applecross, Ardross' },
  leederville:     { lat: -31.927,  lng: 115.843,  postCode: '6007', nearbySuburbs: 'West Leederville, North Perth, Mount Hawthorn' },
  'victoria-park': { lat: -31.978,  lng: 115.884,  postCode: '6100', nearbySuburbs: 'Lathlain, East Victoria Park, Carlisle' },
  joondalup:       { lat: -31.745,  lng: 115.766,  postCode: '6027', nearbySuburbs: 'Edgewater, Kingsley, Beldon' },
  midland:         { lat: -31.889,  lng: 116.002,  postCode: '6056', nearbySuburbs: 'Guildford, Swan Valley, Bassendean' },
  scarborough:     { lat: -31.895,  lng: 115.762,  postCode: '6019', nearbySuburbs: 'Trigg, Doubleview, Wembley Downs' },
  sorrento:        { lat: -31.822,  lng: 115.748,  postCode: '6020', nearbySuburbs: 'Hillarys, Marmion, Duncraig' },
  duncraig:        { lat: -31.827,  lng: 115.777,  postCode: '6023', nearbySuburbs: 'Carine, Greenwood, Padbury' },
  joondanna:       { lat: -31.908,  lng: 115.839,  postCode: '6060', nearbySuburbs: 'Tuart Hill, Yokine, Osborne Park, Coolbinia' },
  karrinyup:       { lat: -31.874,  lng: 115.782,  postCode: '6018', nearbySuburbs: 'Gwelup, Innaloo, Stirling' },
  como:            { lat: -32.001,  lng: 115.864,  postCode: '6152', nearbySuburbs: 'Manning, Salter Point, South Perth' },
  bicton:          { lat: -32.030,  lng: 115.783,  postCode: '6157', nearbySuburbs: 'Palmyra, Attadale, East Fremantle' },
  'east-fremantle':{ lat: -32.035,  lng: 115.761,  postCode: '6158', nearbySuburbs: 'Fremantle, Bicton, Palmyra' },
  'shenton-park':  { lat: -31.961,  lng: 115.803,  postCode: '6008', nearbySuburbs: 'Daglish, Subiaco, Jolimont' },
  dalkeith:        { lat: -32.001,  lng: 115.801,  postCode: '6009', nearbySuburbs: 'Nedlands, Claremont, Crawley' },
  'city-beach':    { lat: -31.936,  lng: 115.761,  postCode: '6015', nearbySuburbs: 'Floreat, Wembley Downs, Scarborough' },
  harrisdale:      { lat: -32.121,  lng: 115.932,  postCode: '6112', nearbySuburbs: 'Piara Waters, Southern River, Canning Vale' },
  byford:          { lat: -32.218,  lng: 116.007,  postCode: '6122', nearbySuburbs: 'Armadale, Cardup, Darling Downs' },
  'piara-waters':  { lat: -32.126,  lng: 115.918,  postCode: '6112', nearbySuburbs: 'Harrisdale, Southern River, Cockburn Central' },
  thornlie:        { lat: -32.059,  lng: 115.959,  postCode: '6108', nearbySuburbs: 'Langford, Canning Vale, Gosnells' },
  'southern-river':{ lat: -32.104,  lng: 115.948,  postCode: '6110', nearbySuburbs: 'Harrisdale, Huntingdale, Gosnells' },
  forrestdale:     { lat: -32.155,  lng: 115.944,  postCode: '6112', nearbySuburbs: 'Piara Waters, Harrisdale, Hilbert' },
  willetton:       { lat: -32.054,  lng: 115.882,  postCode: '6155', nearbySuburbs: 'Riverton, Rossmoyne, Bull Creek' },
  kelmscott:       { lat: -32.117,  lng: 116.013,  postCode: '6111', nearbySuburbs: 'Armadale, Camillo, Champion Lakes' },
  'cockburn-central':{ lat: -32.123, lng: 115.858, postCode: '6164', nearbySuburbs: 'Success, Atwell, Aubin Grove' },
  'bull-creek':    { lat: -32.057,  lng: 115.856,  postCode: '6149', nearbySuburbs: 'Leeming, Bateman, Murdoch' },
  melville:        { lat: -32.041,  lng: 115.805,  postCode: '6156', nearbySuburbs: 'Alfred Cove, Palmyra, Myaree' },
  baldivis:        { lat: -32.336,  lng: 115.811,  postCode: '6171', nearbySuburbs: 'Wellard, Warnbro, Rockingham, Karnup' },
  maddington:      { lat: -32.052,  lng: 115.989,  postCode: '6109', nearbySuburbs: 'Orange Grove, Martin, Kenwick, Gosnells' },
  kenwick:         { lat: -32.036,  lng: 115.975,  postCode: '6107', nearbySuburbs: 'Wattle Grove, Maddington, Beckenham' },
  huntingdale:     { lat: -32.067,  lng: 115.978,  postCode: '6110', nearbySuburbs: 'Southern River, Gosnells, Thornlie' },
  beckenham:       { lat: -32.022,  lng: 115.961,  postCode: '6107', nearbySuburbs: 'Cannington, Kenwick, Langford' },
  langford:        { lat: -32.038,  lng: 115.945,  postCode: '6147', nearbySuburbs: 'Thornlie, Beckenham, Kenwick' },
  bunbury:         { lat: -33.327,  lng: 115.641,  postCode: '6230', nearbySuburbs: 'East Bunbury, Eaton, Australind, Dalyellup' },
  busselton:       { lat: -33.655,  lng: 115.347,  postCode: '6280', nearbySuburbs: 'Dunsborough, Vasse, West Busselton, Geographe' },
  albany:          { lat: -35.027,  lng: 117.884,  postCode: '6330', nearbySuburbs: 'Centennial Park, Middleton Beach, Spencer Park, Lockyer' },
  geraldton:       { lat: -28.777,  lng: 114.614,  postCode: '6530', nearbySuburbs: 'Bluff Point, Beachlands, Wandina, Wonthella' },
}

export function SuburbPageSchema({ suburb, url }: { suburb: string; url: string }) {
  const slug = url.replace('/locations/', '')
  const geo = suburbGeo[slug]

  if (!geo) {
    // Fallback to generic Service schema if suburb not in geo map
    const fallback = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Home Nursing in ${suburb}, Perth`,
      description: `Care N Cure provides in-home nursing care in ${suburb}, Perth WA. Registered nurses for post-hospital recovery, wound care, and medication management.`,
      url: `${SITE_URL}${url}`,
      provider: {
        '@type': 'MedicalOrganization',
        name: 'Care N Cure',
        '@id': `${SITE_URL}/#medicalorg`,
      },
      areaServed: { '@type': 'City', name: suburb, containedInPlace: { '@type': 'City', name: 'Perth' } },
    }
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fallback) }}
      />
    )
  }

  const isRegional = ['bunbury', 'busselton', 'albany', 'geraldton'].includes(slug)
  const regionLabel = isRegional ? `${suburb}, WA` : `${suburb}, Perth WA`

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalOrganization',
        '@id': `${SITE_URL}/#medicalorg`,
        name: 'CARE N CURE NURSING CARE SERVICES',
        legalName: 'CARE N CURE NURSING CARE SERVICES',
        taxID: '87152479362',
        url: SITE_URL,
        hasMap: GBP_URL,
        sameAs: [GBP_URL, 'https://www.instagram.com/carencurenursing/'],
        telephone: PHONE_SCHEMA,
        email: EMAIL,
        address: {
          '@type': 'PostalAddress',
          ...ADDRESS,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -32.0713,
          longitude: 116.0021,
        },
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}${url}#service`,
        name: `In-Home Nursing & Aged Care in ${suburb}`,
        serviceType: ['Private In-Home Nursing Care', 'Aged Care at Home', 'Community Nursing', 'Support at Home Clinical Nursing'],
        url: `${SITE_URL}${url}`,
        description: `AHPRA Registered Nurse home care services in ${regionLabel}. Private nursing, wound care, and medication management with dedicated nurse coordinators serving ${suburb} and nearby ${geo.nearbySuburbs} from our Gosnells WA 6110 headquarters.`,
        provider: {
          '@id': `${SITE_URL}/#medicalorg`,
        },
        areaServed: [
          {
            '@type': 'City',
            name: suburb,
            containedInPlace: { '@type': 'State', name: 'Western Australia' },
          },
          {
            '@type': 'GeoCircle',
            geoMidpoint: {
              '@type': 'GeoCoordinates',
              latitude: geo.lat,
              longitude: geo.lng,
            },
            geoRadius: isRegional ? '25000' : '8000',
            description: `${suburb} (${geo.postCode}), ${geo.nearbySuburbs}`,
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Locations', item: `${SITE_URL}/locations` },
          { '@type': 'ListItem', position: 3, name: suburb, item: `${SITE_URL}${url}` },
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ── Legacy export for any existing imports ─────────────────────────────────
export function ServiceSchema() {
  return null
}
