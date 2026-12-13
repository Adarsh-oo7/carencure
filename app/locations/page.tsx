import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { SuburbCard } from '@/components/suburb-card'
import { CTASection } from '@/components/sections/cta'
import { LocalBusinessSchema, FAQPageSchema } from '@/components/schema'
import { Building2, Stethoscope, Landmark, HeartHandshake } from 'lucide-react'
import { TrustCredibilityStrip } from '@/components/sections/trust-credibility-strip'

export const metadata: Metadata = {
  title: { absolute: 'Perth Home Nursing Locations | ★5.0 · $0 Travel WA' },
  description: 'Explore Perth home nursing & Support at Home locations across 52+ WA suburbs including Gosnells, Harrisdale, Canning Vale, Piara Waters, Armadale, Byford & Southern River. $0 travel within 50km. Call 1300 919 663.',
  keywords: [
    'care n cure service areas',
    'aged care service areas perth',
    'in home nursing locations wa',
    'perth suburbs home nursing coverage',
    'regional wa home nursing bunbury busselton albany geraldton',
  ],
  alternates: { canonical: 'https://carencure.com.au/locations' },
  openGraph: {
    title: 'Perth Service Areas & Regional WA Hubs | Care N Cure Locations',
    description: 'AHPRA Registered Nurses delivering in-home clinical care across 52+ Perth suburbs & regional WA. $0 travel surcharge within 50km of Gosnells HQ. Call 1300 919 663.',
    url: 'https://carencure.com.au/locations',
    type: 'website',
  },
}

// Home-base corridor — closest to 2232B Albany Hwy, Gosnells (strongest local relevance & fastest intake)
const homeBaseSuburbs = [
  { name: 'City of Gosnells', href: '/locations/gosnells', description: 'Our practice headquarters at 2232B Albany Hwy. Immediate same-day response for aged care, wound care and clinical nurse visits.', distance: 'Home Base / HQ' },
  { name: 'Thornlie', href: '/locations/thornlie', description: 'Community nursing care and elderly home care in Thornlie, Langford and Crestwood.', distance: '5 mins from base' },
  { name: 'Maddington', href: '/locations/maddington', description: 'Aged care at home, wound care and medication checks along Albany Hwy in Maddington, Orange Grove and Martin.', distance: '5 mins from base' },
  { name: 'Huntingdale', href: '/locations/huntingdale', description: 'Registered nurse visits and aged care at home for Huntingdale families, bordering Gosnells.', distance: '5–8 mins from base' },
  { name: 'Kenwick', href: '/locations/kenwick', description: 'Injections, wound care and community nursing in Kenwick and Wattle Grove.', distance: '8–10 mins from base' },
  { name: 'Langford', href: '/locations/langford', description: 'Elderly home nursing and medication management in Langford, between Thornlie and Beckenham.', distance: '10 mins from base' },
  { name: 'Beckenham & Cannington', href: '/locations/beckenham', description: 'Hospital discharge nursing and aged care at home in Beckenham and Cannington.', distance: '10–12 mins from base' },
  { name: 'Harrisdale', href: '/locations/harrisdale', description: 'Dedicated registered nurse visits, complex wound care, and in-home aged care support.', distance: '10 mins from base' },
  { name: 'Piara Waters', href: '/locations/piara-waters', description: 'Aged care at home and registered nurse visits, about 10 minutes from our base.', distance: '10 mins from base' },
  { name: 'Southern River', href: '/locations/southern-river', description: 'Local aged care, sterile wound dressings and medication checks for Southern River families.', distance: '8 mins from base' },
  { name: 'Canning Vale', href: '/locations/canning-vale', description: 'Community nursing care, wound dressings and chronic disease monitoring in Canning Vale.', distance: '10 mins from base' },
  { name: 'Willetton', href: '/locations/willetton', description: 'Aged care at home & clinical nursing for Willetton, Riverton and Rossmoyne seniors.', distance: '15 mins from base' },
  { name: 'Cockburn Central', href: '/locations/cockburn-central', description: 'Post-discharge nursing near Fiona Stanley for Success, Atwell, Cockburn and Aubin Grove.', distance: '15 mins from base' },
  { name: 'Bull Creek', href: '/locations/bull-creek', description: 'In-home aged care and clinical recovery in Bull Creek, Leeming and Bateman.', distance: '15 mins from base' },
  { name: 'City of Armadale', href: '/locations/armadale', description: 'Registered nurse visits for post-hospital recovery and chronic condition management in Armadale.', distance: '12 mins from base' },
  { name: 'Kelmscott', href: '/locations/kelmscott', description: 'Community nursing and aged care at home in Kelmscott, Camillo and Champion Lakes.', distance: '10 mins from base' },
  { name: 'Byford', href: '/locations/byford', description: 'In-home aged care nursing for Byford and the Serpentine-Jarrahdale corridor.', distance: '18 mins from base' },
  { name: 'Forrestdale', href: '/locations/forrestdale', description: 'Dedicated registered nurse visits for Forrestdale, Hilbert and Haynes residents.', distance: '12 mins from base' },
]

// Priority Metro Hubs — High client demand and proven search volume
const priorityMetroHubs = [
  { name: 'Rockingham', href: '/locations/rockingham', description: 'Dedicated home nursing, sterile wound dressings, and medication management across Rockingham & Safety Bay.', distance: 'South Coastal Hub' },
  { name: 'Baldivis', href: '/locations/baldivis', description: 'Community nursing care and aged care at home across Baldivis, Wellard and Warnbro.', distance: 'South Metro Hub' },
  { name: 'Melville', href: '/locations/melville', description: 'Support at Home nursing, HCP management and aged care in Melville, Alfred Cove and Myaree.', distance: 'Melville Area' },
  { name: 'Applecross', href: '/locations/applecross', description: 'In-home private nursing visits and post-surgical recovery around Melville, Mount Pleasant and Applecross.', distance: 'Inner South' },
  { name: 'Booragoon', href: '/locations/booragoon', description: 'Post-surgical recovery and wound care near Garden City, Booragoon and Brentwood.', distance: 'Melville Area' },
  { name: 'Fremantle', href: '/locations/fremantle', description: 'Post-hospital transitions and chronic condition management for the Fremantle harbour region.', distance: 'Fremantle Area' },
  { name: 'East Fremantle', href: '/locations/east-fremantle', description: 'Private nursing and post-hospital care in East Fremantle and Bicton. Dedicated RN.', distance: 'Fremantle Area' },
  { name: 'South Perth', href: '/locations/south-perth', description: 'Companion care, respite nursing, and active medication reconciliation in South Perth & Como.', distance: 'Inner South' },
  { name: 'Victoria Park', href: '/locations/victoria-park', description: 'Private nursing, wound care, and medication management in Victoria Park & Burswood.', distance: 'Inner East' },
]

// Western & Northern Corridors
const northernAndWesternSuburbs = [
  { name: 'Joondalup', href: '/locations/joondalup', description: 'Professional in-home nursing across Joondalup, Edgewater, Currambine and Ocean Reef.', distance: 'Northern Hub' },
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
  { name: 'Midland', href: '/locations/midland', description: 'Registered nurse home visits in Midland, Middle Swan, and Guildford.', distance: 'Eastern Corridor' },
]

// Regional Western Australia Hubs — High client demand and hospital catchment coverage
const regionalWAHubs = [
  { name: 'Bunbury', href: '/locations/bunbury', description: 'Comprehensive in-home nursing, aged care support & Bunbury Hospital discharge care across Bunbury, Eaton, Australind and Dalyellup.', distance: 'South West Hub' },
  { name: 'Busselton', href: '/locations/busselton', description: 'In-home clinical care, wound dressings & Support at Home nursing across Busselton, Dunsborough and Geographe Bay.', distance: 'South West Hub' },
  { name: 'Albany', href: '/locations/albany', description: 'AHPRA registered nurse home care, chronic disease management & Albany Health Campus discharge care in the Great Southern.', distance: 'Great Southern Hub' },
  { name: 'Geraldton', href: '/locations/geraldton', description: 'Clinical nursing care, sterile wound care & aged care at home across Geraldton, Bluff Point and Wandina.', distance: 'Mid West Hub' },
]

const hospitalPartners = [
  { name: 'Fiona Stanley Hospital', location: 'Murdoch', icon: Building2, desc: 'Coordinating safe discharges for south metro surgical and medical patients.' },
  { name: 'Sir Charles Gairdner Hospital', location: 'Nedlands', icon: Stethoscope, desc: 'Liaising with western suburbs discharge teams for orthopaedic and cardiac care.' },
  { name: 'Royal Perth Hospital', location: 'Perth CBD', icon: Landmark, desc: 'Transition support for central and eastern Perth post-surgical recovery.' },
  { name: 'Rockingham General Hospital', location: 'Rockingham', icon: HeartHandshake, desc: 'Home visits and wound care for discharged southern corridor patients.' },
]

const locationFaqs = [
  {
    question: 'Do you charge extra travel fees across Perth suburbs?',
    answer:
      'No. From our practice headquarters at 2232B Albany Hwy, Gosnells WA 6110, we provide $0 travel surcharge visits within a 50km metropolitan Perth radius — including Harrisdale, Piara Waters, Canning Vale, Southern River, Armadale, Byford, Fremantle, South Perth, Subiaco, Nedlands, and Joondalup.',
  },
  {
    question: 'How fast can a Registered Nurse visit my Perth home?',
    answer:
      'In our priority South-East Gosnells corridor (Gosnells, Thornlie, Harrisdale, Canning Vale, Piara Waters, Southern River, Armadale, and Byford), urgent same-day or next-day assessments are frequently available. Across wider Perth Metro, initial RN assessments and care typically begin within 24 to 48 hours.',
  },
  {
    question: 'Can I use Support at Home or Plan-Managed NDIS in any of these suburbs?',
    answer:
      'Yes. For Support at Home, Care N Cure delivers Registered Nurse care as an associated provider through your registered aged care provider (both Partner/Provider-Managed and Self-Managed options like Trilogy Care) with 0% participant co-payment on clinical nursing. Plan-Managed and Self-Managed NDIS participants across Perth receive direct NDIS-compliant Plan Manager invoicing with $0 out-of-pocket gap fees.',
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
        subtitle="A local Gosnells & Perth nursing practice providing aged care at home and registered nurse visits across 52+ WA suburbs and regional hubs."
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
                AHPRA Registered Nurses visit your home directly. No GP referral needed · Zero travel fees within 50km · 24–48h assessment.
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
              <span>⚡ Priority Area 1 · Head Office Catchment</span>
            </div>
            <h2 className="text-navy font-bold text-2xl md:text-3xl">Immediate Care Corridor: Perth&apos;s South-East</h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed">
              Based at <strong>2232B Albany Hwy, Gosnells</strong>, our Registered Nurses live and operate right in this corridor. Families in these suburbs receive <strong>same-day / 24-hour intake</strong>, maximum schedule flexibility, and zero travel surcharges.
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
              <span>🌊 Priority Area 2 · South & Coastal Metro</span>
            </div>
            <h2 className="text-navy font-bold text-2xl md:text-3xl">Southern Corridor & Fremantle Region</h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed">
              Active nursing coverage for high-density patient communities across Rockingham, Baldivis, Fremantle, and the City of Melville. Comprehensive Support at Home packages, complex wound care, and clinical nursing.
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
              <span>🩺 Priority Area 3 · Western Suburbs & North Metro</span>
            </div>
            <h2 className="text-navy font-bold text-2xl md:text-3xl">Northern Corridor & Western Suburbs</h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed">
              Clinical post-operative surgical nursing, hospital transitions from SCGH, Osborne Park, Joondalup Health Campus &amp; Hollywood Private, sterile wound care, and companion elderly care across{' '}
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

      {/* Regional Western Australia Hubs */}
      <section className="section-py bg-surface border-t border-border">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-accent/15 border border-teal-accent/30 text-teal-dark text-xs font-bold uppercase tracking-wider mb-3">
              <span>🌏 Regional Western Australia Care Network</span>
            </div>
            <h2 className="text-navy font-bold text-2xl md:text-3xl">Regional Western Australia Hubs</h2>
            <div className="section-divider mx-auto" />
            <p className="text-body text-base leading-relaxed">
              Extending professional in-home clinical nursing, Support at Home coordination, and post-hospital recovery care to Western Australia&apos;s primary regional health centres.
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
              <h2 className="text-navy text-3xl font-bold">Coordinating with Perth&apos;s leading hospitals</h2>
              <div className="section-divider" />
              <p className="text-body text-sm leading-relaxed">
                A seamless discharge relies on clear communication. Jinu has spent over a decade working in hospital settings and knows exactly how to manage medical handovers. We speak directly to hospital coordinators to make sure everything is in place before you arrive home.
              </p>
              <p className="text-body text-sm font-semibold text-navy">
                We coordinate transitions with all public and private Perth hospitals.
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
              <p className="section-label">50km Zero-Travel Zone · Perth WA</p>
              <h2 className="text-navy text-2xl sm:text-3xl font-bold">
                How In-Home Nursing &amp; Funded Care Work Across Perth Suburbs
              </h2>
              <p className="text-body text-sm leading-relaxed">
                Every suburb in our metropolitan network receives one named AHPRA Registered Nurse Coordinator rather than rotating agency casuals. Whether your loved one lives 10 minutes from our Gosnells hub in <Link href="/locations/harrisdale" className="text-teal-text font-semibold underline">Harrisdale</Link>, <Link href="/locations/canning-vale" className="text-teal-text font-semibold underline">Canning Vale</Link>, <Link href="/locations/piara-waters" className="text-teal-text font-semibold underline">Piara Waters</Link>, or <Link href="/locations/southern-river" className="text-teal-text font-semibold underline">Southern River</Link>, or coastal in Fremantle, Cottesloe, and Joondalup, clinical quality and hourly rates remain identical with <strong>$0 travel surcharge</strong> within 50km.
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
