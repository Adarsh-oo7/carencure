import type { Metadata } from 'next'
import Link from 'next/link'
import { buildSocialMeta } from '@/lib/seo'
import { PageHeader } from '@/components/page-header'
import { SuburbCard } from '@/components/suburb-card'
import { CTASection } from '@/components/sections/cta'
import { LocalBusinessSchema, FAQPageSchema } from '@/components/schema'
import { Building2, Stethoscope, Landmark, HeartHandshake } from 'lucide-react'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'

export const metadata: Metadata = {
  title: { absolute: 'Perth Home Nursing Service Areas | Care N Cure' },
  description: 'Arrange registered nurse home visits across north, south, east and west Greater Perth, and enquire about surrounding WA. Call 1300 919 663 for availability.',
  keywords: [
    'care n cure service areas',
    'aged care service areas perth',
    'in home nursing locations wa',
    'perth suburbs home nursing coverage',
    'regional wa home nursing bunbury busselton albany geraldton',
  ],
  alternates: { canonical: 'https://carencure.com.au/locations' },
  ...buildSocialMeta({
    title: 'Perth Home Nursing Service Areas | Care N Cure',
    description:
      'Arrange registered nurse home visits across north, south, east and west Greater Perth, and enquire about surrounding WA. Call 1300 919 663 for availability.',
    path: '/locations',
  }),
}

// Home-base corridor — closest to 2232B Albany Hwy, Gosnells (strongest local relevance & fastest intake)
const homeBaseSuburbs = [
  { name: 'City of Gosnells', href: '/locations/gosnells', description: 'Our nursing office and headquarters are at 2232B Albany Hwy, Gosnells WA 6110. The office is not a walk-in clinic; contact us to arrange home nursing.', distance: 'Home Base / HQ' },
  { name: 'Thornlie', href: '/locations/thornlie', description: 'Community nursing care and elderly home care in Thornlie, Langford and Crestwood.', distance: 'Perth Metro' },
  { name: 'Maddington', href: '/locations/maddington', description: 'Aged care at home, wound care and medication checks along Albany Hwy in Maddington, Orange Grove and Martin.', distance: 'Perth Metro' },
  { name: 'Huntingdale', href: '/locations/huntingdale', description: 'Registered nurse visits and aged care at home for Huntingdale families, bordering Gosnells.', distance: 'Perth Metro' },
  { name: 'Kenwick', href: '/locations/kenwick', description: 'Injections, wound care and community nursing in Kenwick and Wattle Grove.', distance: 'Perth Metro' },
  { name: 'Langford', href: '/locations/langford', description: 'Elderly home nursing and medication management in Langford, between Thornlie and Beckenham.', distance: 'Perth Metro' },
  { name: 'Beckenham & Cannington', href: '/locations/beckenham', description: 'Hospital discharge nursing and aged care at home in Beckenham and Cannington.', distance: 'Perth Metro' },
  { name: 'Harrisdale', href: '/locations/harrisdale', description: 'Dedicated registered nurse visits, complex wound care, and in-home aged care support.', distance: 'Perth Metro' },
  { name: 'Piara Waters', href: '/locations/piara-waters', description: 'Aged care at home and registered nurse visits, by arrangement.', distance: 'Perth Metro' },
  { name: 'Southern River', href: '/locations/southern-river', description: 'Local aged care, sterile wound dressings and medication checks for Southern River families.', distance: 'Perth Metro' },
  { name: 'Canning Vale', href: '/locations/canning-vale', description: 'Community nursing care, wound dressings and chronic disease monitoring in Canning Vale.', distance: 'Perth Metro' },
  { name: 'Willetton', href: '/locations/willetton', description: 'Aged care at home & clinical nursing for Willetton, Riverton and Rossmoyne seniors.', distance: 'Perth Metro' },
  { name: 'Cockburn Central', href: '/locations/cockburn-central', description: 'Post-discharge nursing near Fiona Stanley for Success, Atwell, Cockburn and Aubin Grove.', distance: 'Perth Metro' },
  { name: 'Bull Creek', href: '/locations/bull-creek', description: 'In-home aged care and clinical recovery in Bull Creek, Leeming and Bateman.', distance: 'Perth Metro' },
  { name: 'City of Armadale', href: '/locations/armadale', description: 'Registered nurse visits for post-hospital recovery and chronic condition management in Armadale.', distance: 'Perth Metro' },
  { name: 'Kelmscott', href: '/locations/kelmscott', description: 'Community nursing and aged care at home in Kelmscott, Camillo and Champion Lakes.', distance: 'Perth Metro' },
  { name: 'Byford', href: '/locations/byford', description: 'In-home aged care nursing for Byford and the Serpentine-Jarrahdale corridor.', distance: 'Perth Metro' },
  { name: 'Forrestdale', href: '/locations/forrestdale', description: 'Dedicated registered nurse visits for Forrestdale, Hilbert and Haynes residents.', distance: 'Perth Metro' },
]

// Priority Metro Hubs — High client demand and proven search volume
const priorityMetroHubs = [
  { name: 'Rockingham', href: '/locations/rockingham', description: 'Dedicated home nursing, sterile wound dressings, and medication management across Rockingham & Safety Bay.', distance: 'South Coastal Hub' },
  { name: 'Baldivis', href: '/locations/baldivis', description: 'Community nursing care and aged care at home across Baldivis, Wellard and Warnbro.', distance: 'South Metro Hub' },
  { name: 'Melville', href: '/locations/melville', description: 'Ask about home nursing and aged care in Melville, Alfred Cove and Myaree.', distance: 'Melville Area' },
  { name: 'Applecross', href: '/locations/applecross', description: 'In-home private nursing visits and post-surgical recovery around Melville, Mount Pleasant and Applecross.', distance: 'Inner South' },
  { name: 'Booragoon', href: '/locations/booragoon', description: 'Post-surgical recovery and wound care near Garden City, Booragoon and Brentwood.', distance: 'Melville Area' },
  { name: 'Fremantle', href: '/locations/fremantle', description: 'Post-hospital transitions and chronic condition management for the Fremantle harbour region.', distance: 'Fremantle Area' },
  { name: 'East Fremantle', href: '/locations/east-fremantle', description: 'Private nursing and post-hospital care in East Fremantle and Bicton. Dedicated RN.', distance: 'Fremantle Area' },
  { name: 'Mount Pleasant', href: '/locations/mount-pleasant', description: 'Ask about clinical nursing, medication support and post-hospital home visits in Mount Pleasant and Brentwood.', distance: 'Inner South' },
  { name: 'South Perth', href: '/locations/south-perth', description: 'Companion care, respite nursing, and active medication reconciliation in South Perth & Como.', distance: 'Inner South' },
  { name: 'Como', href: '/locations/como', description: 'Ask about aged care at home, nursing visits and medication support in Como and Manning.', distance: 'Inner South' },
  { name: 'Bicton', href: '/locations/bicton', description: 'Discuss home nursing, wound care and post-hospital support in Bicton and nearby Fremantle suburbs.', distance: 'Fremantle Area' },
]

// Western & Northern Corridors
const northernAndWesternSuburbs = [
  { name: 'Joondalup', href: '/locations/joondalup', description: 'Professional in-home nursing across Joondalup, Edgewater, Currambine and Ocean Reef.', distance: 'Northern Hub' },
  { name: 'Mount Lawley', href: '/locations/mount-lawley', description: 'Ask about registered nurse home visits, wound care and clinical monitoring in Mount Lawley.', distance: 'Inner North' },
  { name: 'Inglewood', href: '/locations/inglewood', description: 'Clinical nursing and planned home visits in Inglewood and Bedford.', distance: 'Inner North' },
  { name: 'Leederville', href: '/locations/leederville', description: 'Discuss home nursing and aged care enquiries in Leederville and North Perth.', distance: 'Inner North' },
  { name: 'Joondanna', href: '/locations/joondanna', description: 'Community nursing care, wound dressings & aged care in Joondanna, Tuart Hill & Yokine.', distance: 'Inner North Hub' },
  { name: 'Claremont', href: '/locations/claremont', description: 'In-home nursing and aged care in Claremont, Karrakatta, and Mount Claremont.', distance: 'Western Suburbs' },
  { name: 'Nedlands', href: '/locations/nedlands', description: 'Clinical nursing recovery care near Sir Charles Gairdner Hospital and Hollywood Private in Nedlands & Dalkeith.', distance: 'Western Suburbs' },
  { name: 'Subiaco', href: '/locations/subiaco', description: 'Sterile wound dressings and medication management for Subiaco, Jolimont and West Perth residents.', distance: 'Western Suburbs' },
  { name: 'Cottesloe', href: '/locations/cottesloe', description: 'Nursing-led companion care and mobility support for seniors in beachside Cottesloe & Swanbourne.', distance: 'Western Suburbs' },
  { name: 'Wembley', href: '/locations/wembley', description: 'Private home nursing care across Wembley, Wembley Downs and West Leederville.', distance: 'Western Suburbs' },
  { name: 'Floreat', href: '/locations/floreat', description: 'Clinical nursing and post-hospital support in Floreat and Perry Lakes.', distance: 'Western Suburbs' },
  { name: 'Duncraig', href: '/locations/duncraig', description: 'In-home clinical nursing care in Duncraig, Carine, and Greenwood.', distance: 'Northern Suburbs' },
  { name: 'Karrinyup', href: '/locations/karrinyup', description: 'Registered nurse home care in Karrinyup, Gwelup, and Innaloo. Post-surgical care.', distance: 'Northern Suburbs' },
  { name: 'Sorrento', href: '/locations/sorrento', description: 'Private nursing and registered nurse home visits across Sorrento, Hillarys, and Marmion.', distance: 'Northern Suburbs' },
  { name: 'Scarborough', href: '/locations/scarborough', description: 'In-home registered nurse visits in Scarborough, Trigg, and City Beach.', distance: 'Coastal North' },
  { name: 'City Beach', href: '/locations/city-beach', description: 'Home visit enquiries for wound dressings, medication support and support after hospital.', distance: 'Western Coastal' },
  { name: 'Dalkeith', href: '/locations/dalkeith', description: 'Discuss registered nurse visits and aged care at home in Dalkeith and nearby Nedlands.', distance: 'Western Suburbs' },
  { name: 'Shenton Park', href: '/locations/shenton-park', description: 'Ask about planned nursing visits after hospital and ongoing clinical care in Shenton Park.', distance: 'Western Suburbs' },
]

// Existing eastern metropolitan service-area pages, not separate office locations.
const easternSuburbs = [
  { name: 'Midland', href: '/locations/midland', description: 'Ask about registered nurse visits after hospital, wound dressings and ongoing clinical care in Midland and Guildford.', distance: 'Eastern Corridor' },
  { name: 'Victoria Park', href: '/locations/victoria-park', description: 'Private nursing, wound care and medication support in Victoria Park and East Victoria Park.', distance: 'Inner East' },
]

// Regional Western Australia enquiries: availability by arrangement.
const regionalWAHubs = [
  { name: 'Bunbury', href: '/locations/bunbury', description: 'Enquire about nursing visit availability in the Bunbury area before booking.', distance: 'Regional enquiries' },
  { name: 'Busselton', href: '/locations/busselton', description: 'Enquire about nursing visit availability in the Busselton area before booking.', distance: 'Regional enquiries' },
  { name: 'Albany', href: '/locations/albany', description: 'Enquire about nursing visit availability in the Albany area before booking.', distance: 'Regional enquiries' },
  { name: 'Geraldton', href: '/locations/geraldton', description: 'Enquire about nursing visit availability in the Geraldton area before booking.', distance: 'Regional enquiries' },
]

const hospitalPartners = [
  { name: 'Fiona Stanley Hospital', location: 'Murdoch', icon: Building2, desc: 'Ask about home nursing after treatment in the south metro area.' },
  { name: 'Sir Charles Gairdner Hospital', location: 'Nedlands', icon: Stethoscope, desc: 'Ask about home recovery support in the western suburbs.' },
  { name: 'Royal Perth Hospital', location: 'Perth CBD', icon: Landmark, desc: 'Ask about planned post-hospital care in central and eastern Perth.' },
  { name: 'Rockingham General Hospital', location: 'Rockingham', icon: HeartHandshake, desc: 'Ask about planned home nursing and wound care in the southern corridor.' },
]

const locationFaqs = [
  {
    question: 'Which Perth suburbs do you visit and how are visit fees quoted?',
    answer:
      'From our practice headquarters at 2232B Albany Hwy, Gosnells WA 6110, we visit homes across Greater Perth—North & South of the River, Western Suburbs, and outer corridors including Harrisdale, Piara Waters, Canning Vale, Southern River, Armadale, Byford, Fremantle, South Perth, Subiaco, Nedlands, and Joondalup—plus surrounding WA regions by arrangement. Registered Nursing visits start from $80*, and all visit, duration, and travel terms are confirmed in a written quote before care starts.',
  },
  {
    question: 'How fast can a Registered Nurse visit my Perth home?',
    answer:
      'Phone and nursing support is available 24/7. We discuss your suburb, care needs, staffing and requested date before agreeing a home assessment anywhere across Greater Perth. For a medical emergency, call 000.',
  },
  {
    question: 'Can I use Support at Home or Plan-Managed NDIS in any of these suburbs?',
    answer:
      'Ask your registered aged care provider to confirm approved Support at Home clinical nursing and whether an associated-provider arrangement with Care N Cure can be agreed. We are not a registered Support at Home provider or an NDIS plan manager. Plan-managed and self-managed NDIS participants should confirm their plan coverage and billing terms before booking.',
  },
  {
    question: 'Do you service regional WA towns like Bunbury, Busselton, Albany and Geraldton?',
    answer:
      'We maintain dedicated regional enquiry pages for Bunbury, Busselton, Albany, and Geraldton to help families plan hospital discharge transitions and check nurse scheduling availability. Call 1300 919 663 to confirm regional coverage dates before booking.',
  },
]

export default function LocationsPage() {
  return (
    <>
      <LocalBusinessSchema />
      <FAQPageSchema faqs={locationFaqs} />

      <PageHeader
        title="Aged Care & Home Nursing Across Perth"
        subtitle="Home nursing and aged care visits across Greater Perth, including north, south, east and west, plus surrounding WA by arrangement."
        breadcrumbItems={[{ name: 'Locations', href: '/locations' }]}
        label="Perth Metropolitan & WA Coverage"
      />

      {/* Immediate Client Intake Callout */}
      <section className="bg-gradient-to-r from-navy via-navy-light to-navy text-white py-6 border-b border-teal-500/30">
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <span className="inline-block px-3 py-1 bg-teal-accent/20 text-teal-accent rounded-full text-xs font-bold uppercase tracking-wider mb-1">
                Direct Nurse Intake Hotline
              </span>
              <h3 className="text-lg md:text-xl font-bold text-white">Need an At-Home Nurse or Aged Care in Your Suburb?</h3>
              <p className="text-xs md:text-sm text-slate-300">
                AHPRA Registered Nurses visit your home directly. Private enquiries welcome · RN visits starting $80* · assessment by arrangement.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="tel:1300919663"
                className="inline-flex items-center gap-2 bg-teal-accent hover:bg-teal-dark text-navy font-bold px-5 py-2.5 rounded-xl shadow-md transition-all text-sm"
              >
                Call 1300 919 663
              </a>
              <a
                href="https://wa.me/61481748516"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-2.5 rounded-xl border border-white/20 transition-all text-sm"
              >
                WhatsApp RN
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Government Funding Banner across all locations */}
      <section className="bg-teal-subtle/50 py-5 border-b border-teal-border">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-navy">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-border">
              <span className="p-2 bg-teal-subtle text-teal-text rounded-lg font-bold shrink-0">Aged Care</span>
              <div>
                <p className="font-bold text-sm">Support at Home (Formerly Home Care Packages)</p>
                <p className="text-body mt-0.5">Clinical nursing has $0 client contribution under Support at Home. Ask your registered provider which clinical services are approved and whether they can arrange a nursing visit in your suburb.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-border">
              <span className="p-2 bg-teal-subtle text-teal-text rounded-lg font-bold shrink-0">NDIS Care</span>
              <div>
                <p className="font-bold text-sm">In-Home NDIS Nursing (Plan & Self-Managed)</p>
                <p className="text-body mt-0.5">AHPRA Registered Nurses for catheter care, PEG feeding, complex wound dressings and medication management with direct billing to your Plan Manager.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Priority Tier 1: Home-Base South-East Corridor */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
              <span>South-East Perth · Gosnells Office & Headquarters</span>
            </div>
            <h2 className="text-navy font-bold text-2xl md:text-3xl">Home Nursing in Perth&apos;s South-East</h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed">
              Our office and headquarters are at <strong>2232B Albany Hwy, Gosnells WA 6110</strong>. We arrange visits in nearby Maddington, Thornlie, Kenwick, Huntingdale, Southern River, Harrisdale, Canning Vale, Piara Waters, Armadale and Kelmscott, as well as throughout Greater Perth. Our office does not accept walk-ins; contact us to arrange home visits. Phone enquiries and nursing support are available <strong>24/7</strong>. Visit timing depends on assessment and availability.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {homeBaseSuburbs.map((suburb) => (
              <SuburbCard
                key={suburb.name}
                name={suburb.name}
                href={suburb.href}
                description={suburb.description}
                distance={suburb.distance}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Priority Tier 2: High-Demand Metro & Coastal Corridors */}
      <section className="section-py bg-surface">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold uppercase tracking-wider mb-3">
              <span>South & Coastal Metro</span>
            </div>
            <h2 className="text-navy font-bold text-2xl md:text-3xl">Southern Corridor & Fremantle Region</h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed">
              Ask about registered nurse home visits across Rockingham, Baldivis, Fremantle, Melville and the inner-south riverside suburbs. Funded care must be approved and arranged through your registered provider.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {priorityMetroHubs.map((suburb) => (
              <SuburbCard
                key={suburb.name}
                name={suburb.name}
                href={suburb.href}
                description={suburb.description}
                distance={suburb.distance}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Priority Tier 3: Western & Northern Corridors */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-3">
              <span>🩺 North & West Perth · Western Suburbs & North Metro</span>
            </div>
            <h2 className="text-navy font-bold text-2xl md:text-3xl">Northern Corridor & Western Suburbs</h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed">
              Ask about post-hospital nursing, sterile wound dressings and aged care support at home across{' '}
              <Link href="/home-care-north-of-the-river" className="text-teal-text font-bold underline hover:text-navy">
                North of the River Perth
              </Link>{' '}
              and the western coastal suburbs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {northernAndWesternSuburbs.map((suburb) => (
              <SuburbCard
                key={suburb.name}
                name={suburb.name}
                href={suburb.href}
                description={suburb.description}
                distance={suburb.distance}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="east-perth-service-areas" className="section-py bg-surface border-t border-border">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <p className="section-label">Eastern metropolitan Perth</p>
            <h2 className="text-navy font-bold text-2xl md:text-3xl">Home nursing in Perth’s eastern suburbs</h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed">From Midland and Guildford to Victoria Park and the inner east, ask about clinical home visits, wound care and planned support after hospital. Our practice base is in Gosnells; these are service areas, not additional offices.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {easternSuburbs.map((suburb) => <SuburbCard key={suburb.href} {...suburb} />)}
          </div>
        </div>
      </section>

      {/* Regional Western Australia Enquiries */}
      <section className="section-py bg-surface border-t border-border">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-accent/15 border border-teal-accent/30 text-teal-dark text-xs font-bold uppercase tracking-wider mb-3">
              <span>🌏 Check Regional Availability</span>
            </div>
            <h2 className="text-navy font-bold text-2xl md:text-3xl">Regional Western Australia Enquiries</h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed">
              Our primary service area is Greater Perth. We also discuss surrounding WA visits by arrangement. These regional enquiry pages help you check whether a visit can be arranged. They do not represent staffed local offices or confirmed service availability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {regionalWAHubs.map((suburb) => (
              <SuburbCard
                key={suburb.name}
                name={suburb.name}
                href={suburb.href}
                description={suburb.description}
                distance={suburb.distance}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Hospital Discharges and Partnerships */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <p className="section-label mb-2">Hospital Integration</p>
              <h2 className="text-navy text-3xl font-bold">Home recovery after a Perth hospital stay</h2>
              <div className="section-divider" />
              <p className="text-body text-sm leading-relaxed">
                A seamless discharge relies on clear communication. Jinu has spent over a decade working in hospital settings and knows exactly how to manage medical handovers. Where appropriate and with consent, we can coordinate with your treating team to plan home support.
              </p>
              <p className="text-body text-sm font-semibold text-navy">
                We can discuss discharge instructions and liaise with the treating team with consent. Hospital names indicate local geography, not formal partnerships.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {hospitalPartners.map((hospital) => {
                  const Icon = hospital.icon
                  return (
                    <div key={hospital.name} className="card-base p-6 flex flex-col gap-3">
                      <div className="w-10 h-10 bg-surface rounded-lg flex items-center justify-center text-teal-accent flex-shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-navy font-bold text-sm">{hospital.name}</h4>
                        <p className="text-xs font-semibold text-teal-text">{hospital.location}</p>
                        <p className="text-body text-xs mt-2 leading-relaxed">{hospital.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Perth Home Nursing Eligibility, Travel Fees & Local FAQs */}
      <section className="section-py bg-surface border-t border-border">
        <div className="section-container max-w-5xl space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="section-label">Greater Perth &amp; Surrounding WA Coverage</p>
              <h2 className="text-navy text-2xl sm:text-3xl font-bold">
                How In-Home Nursing &amp; Funded Care Work Across Perth &amp; WA
              </h2>
              <p className="text-body text-sm leading-relaxed">
                From our office at <strong>2232B Albany Hwy, Gosnells WA 6110</strong> (no walk-ins; visits by arrangement), we assign a dedicated registered nurse coordinator across <strong>all suburbs and regions of Greater Perth</strong>—North, South, East, West, Foothills, and Coastal (including Bayswater, Morley, Belmont, Stirling, Wanneroo, Kalamunda, Kwinana, and Mandurah), as well as <Link href="/locations/harrisdale" className="text-teal-text font-semibold underline">Harrisdale</Link>, <Link href="/locations/canning-vale" className="text-teal-text font-semibold underline">Canning Vale</Link>, <Link href="/locations/piara-waters" className="text-teal-text font-semibold underline">Piara Waters</Link>, <Link href="/locations/southern-river" className="text-teal-text font-semibold underline">Southern River</Link>, Fremantle, Cottesloe, and Joondalup—confirming care needs, availability, and your written quote before booking.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { label: 'Support at Home Perth', href: '/support-at-home' },
                  { label: 'Plan & Partner-Managed SaH', href: '/support-at-home/plan-managed' },
                  { label: 'Plan-Managed NDIS Nursing', href: '/ndis-nursing/plan-managed' },
                  { label: 'Wound Care at Home', href: '/wound-care' },
                  { label: 'Medication Management', href: '/medication-management' },
                  { label: 'Post-Hospital Care', href: '/post-hospital-care' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-3 py-1.5 rounded-lg bg-white border border-border text-xs font-semibold text-navy hover:border-teal-accent hover:text-teal-text transition-colors"
                  >
                    {item.label} →
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              {locationFaqs.map((faq) => (
                <div key={faq.question} className="bg-white p-5 rounded-2xl border border-border">
                  <h3 className="text-navy font-bold text-sm sm:text-base mb-1.5">{faq.question}</h3>
                  <p className="text-body text-xs sm:text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TrustCredibilityStrip />

      <CTASection
        title="Don't see your suburb listed? We likely still cover it."
        description="Call us directly to confirm our availability in your area and discuss your home nursing needs."
        secondaryLink={{ text: 'Send an enquiry', href: '/contact' }}
      />
    </>
  )
}
