import Link from 'next/link'
import { MapPin, ArrowRight, ShieldCheck, Navigation } from 'lucide-react'

const suburbs = [
  { name: 'Gosnells (HQ)', href: '/locations/gosnells' },
  { name: 'Maddington', href: '/locations/maddington' },
  { name: 'Kenwick', href: '/locations/kenwick' },
  { name: 'Huntingdale', href: '/locations/huntingdale' },
  { name: 'Beckenham', href: '/locations/beckenham' },
  { name: 'Langford', href: '/locations/langford' },
  { name: 'Harrisdale', href: '/locations/harrisdale' },
  { name: 'Piara Waters', href: '/locations/piara-waters' },
  { name: 'Southern River', href: '/locations/southern-river' },
  { name: 'Forrestdale', href: '/locations/forrestdale' },
  { name: 'Thornlie', href: '/locations/thornlie' },
  { name: 'Kelmscott', href: '/locations/kelmscott' },
  { name: 'Byford', href: '/locations/byford' },
  { name: 'Armadale', href: '/locations/armadale' },
  { name: 'Willetton', href: '/locations/willetton' },
  { name: 'Cockburn Central', href: '/locations/cockburn-central' },
  { name: 'Bull Creek', href: '/locations/bull-creek' },
  { name: 'Melville', href: '/locations/melville' },
  { name: 'Baldivis', href: '/locations/baldivis' },
  { name: 'Rockingham', href: '/locations/rockingham' },
  { name: 'Nedlands', href: '/locations/nedlands' },
  { name: 'Subiaco', href: '/locations/subiaco' },
  { name: 'Cottesloe', href: '/locations/cottesloe' },
  { name: 'Claremont', href: '/locations/claremont' },
  { name: 'Mount Lawley', href: '/locations/mount-lawley' },
  { name: 'Inglewood', href: '/locations/inglewood' },
  { name: 'Applecross', href: '/locations/applecross' },
  { name: 'Booragoon', href: '/locations/booragoon' },
  { name: 'Canning Vale', href: '/locations/canning-vale' },
  { name: 'Fremantle', href: '/locations/fremantle' },
  { name: 'South Perth', href: '/locations/south-perth' },
  { name: 'Wembley', href: '/locations/wembley' },
  { name: 'Floreat', href: '/locations/floreat' },
  { name: 'Mount Pleasant', href: '/locations/mount-pleasant' },
  { name: 'Leederville', href: '/locations/leederville' },
  { name: 'Victoria Park', href: '/locations/victoria-park' },
  { name: 'Joondalup', href: '/locations/joondalup' },
  { name: 'Joondanna', href: '/locations/joondanna' },
  { name: 'Midland', href: '/locations/midland' },
  { name: 'Scarborough', href: '/locations/scarborough' },
  { name: 'Sorrento', href: '/locations/sorrento' },
  { name: 'Duncraig', href: '/locations/duncraig' },
  { name: 'Karrinyup', href: '/locations/karrinyup' },
  { name: 'Como', href: '/locations/como' },
  { name: 'Bicton', href: '/locations/bicton' },
  { name: 'East Fremantle', href: '/locations/east-fremantle' },
  { name: 'Shenton Park', href: '/locations/shenton-park' },
  { name: 'Dalkeith', href: '/locations/dalkeith' },
  { name: 'City Beach', href: '/locations/city-beach' },
  { name: 'Bunbury', href: '/locations/bunbury' },
  { name: 'Busselton', href: '/locations/busselton' },
  { name: 'Albany', href: '/locations/albany' },
  { name: 'Geraldton', href: '/locations/geraldton' },
]

export function ServiceAreas() {
  return (
    <section className="section-py" style={{ background: 'var(--navy)' }} aria-labelledby="areas-heading">
      <div className="section-container">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-3" style={{ background: 'rgba(45, 212, 191, 0.15)', border: '1px solid rgba(45, 212, 191, 0.3)' }}>
            <Navigation className="w-4 h-4 text-teal-accent" />
            <span className="text-sm font-bold uppercase tracking-wider text-teal-accent">
              Greater Perth &amp; Surrounding WA Coverage
            </span>
          </div>
          <h2 id="areas-heading" className="text-white text-3xl font-bold mb-4">Perth Home Nursing Service Areas &amp; Regional WA Enquiries</h2>
          <div className="w-12 h-1 rounded-full mx-auto mb-5" style={{ background: 'var(--teal-accent)' }} />
          <p style={{ color: 'rgba(255,255,255,0.85)' }} className="max-w-2xl mx-auto text-lg leading-relaxed">
            Care N Cure provides registered nurse home visits across <strong>North of the River</strong> (Joondalup, Joondanna, Scarborough), <strong>Western Suburbs</strong>, <strong>South-East &amp; Coastal Perth</strong>, <strong>Eastern Perth</strong> (Midland and Victoria Park), and <strong>surrounding Western Australian regions</strong> from our Gosnells office and headquarters (<strong>2232B Albany Hwy, Gosnells WA 6110</strong>), with transparent visit and travel terms confirmed upfront.
          </p>
        </div>

        {/* Corridor Hub Quick Cards with Direct Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {[
            {
              title: 'South-East Perth',
              suburbs: 'Gosnells · Maddington · Thornlie · Kenwick · Huntingdale · Southern River · Harrisdale · Canning Vale · Piara Waters · Armadale · Kelmscott',
              href: '/locations/gosnells',
            },
            {
              title: 'North of the River Perth',
              suburbs: 'Joondanna · Stirling · Scarborough · Duncraig · Joondalup',
              href: '/home-care-north-of-the-river',
            },
            {
              title: 'Western Suburbs & Coastal',
              suburbs: 'Nedlands · Subiaco · Cottesloe · Claremont · City Beach',
              href: '/locations/nedlands',
            },
            {
              title: 'Inner Metro & River Corridor',
              suburbs: 'South Perth · Applecross · Melville · Victoria Park · Como',
              href: '/locations/south-perth',
            },
            {
              title: 'Southern Coastal & Peel',
              suburbs: 'Baldivis · Rockingham · Cockburn Central · Fremantle',
              href: '/locations/rockingham',
            },
            {
              title: 'Eastern Perth & Hills',
              suburbs: 'Midland · Guildford · Victoria Park · Kalamunda · Morley · Bayswater · Belmont — enquiries by arrangement',
              href: '/locations#east-perth-service-areas',
            },
          ].map((corridor) => (
            <Link
              key={corridor.title}
              href={corridor.href}
              className="rounded-2xl p-4 sm:p-5 bg-white/10 hover:bg-white/15 border border-white/15 transition-all group block"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h3 className="text-white font-bold text-base leading-snug group-hover:text-teal-accent transition-colors">
                  {corridor.title}
                </h3>
                <ArrowRight className="w-4 h-4 text-teal-accent shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-teal-100/80 text-xs leading-relaxed">{corridor.suburbs}</p>
            </Link>
          ))}
        </div>

        {/* Embedded Interactive Google Map — Verified Gosnells HQ */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
          <iframe
            src="https://maps.google.com/maps?q=Care%20N%20Cure%20Nursing%20Care%20Services%2C%202232B%20Albany%20Hwy%2C%20Gosnells%20WA%206110&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="420"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Care N Cure Nursing Care Services — 2232B Albany Hwy, Gosnells WA 6110 · Serving Greater Perth & WA"
            className="w-full h-[380px] md:h-[450px]"
          />
        </div>

        {/* Suburb Pills */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-10">
          {suburbs.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              className="suburb-pill hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'rgba(255,255,255,0.9)',
                borderRadius: '9999px',
                padding: '0.45rem 1.1rem',
                fontSize: '0.875rem',
                fontWeight: 500,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                transition: 'all 0.2s ease',
              }}
            >
              <MapPin className="w-3.5 h-3.5 text-teal-accent" />
              {name}
            </Link>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="text-center space-y-4 pt-4 border-t border-white/10">
          <p className="text-white/80 text-sm font-medium">
            ✨ <strong>Greater Perth &amp; WA Reach:</strong> Dedicated registered nurse home visits across Perth North, South &amp; surrounding WA regions — visits by arrangement from 2232B Albany Hwy, Gosnells.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/locations"
              className="inline-flex items-center justify-center gap-2 font-semibold text-[14px] sm:text-base px-4 sm:px-6 py-3 rounded-xl transition-all shadow-lg hover:brightness-110 whitespace-nowrap"
              style={{ background: 'var(--teal-accent)', color: 'var(--navy-dark)', minHeight: 48 }}
            >
              <span>Explore All Perth Locations</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            </Link>
            <Link
              href="/home-care-north-of-the-river"
              className="inline-flex items-center justify-center gap-2 font-semibold text-[14px] sm:text-base px-4 sm:px-5 py-3 rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-all whitespace-nowrap"
              style={{ minHeight: 48 }}
            >
              <span>North of the River Hub</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
            <a
              href="https://share.google/TWCuyt9lv2XjOgTxH"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 font-semibold text-[14px] sm:text-base px-4 sm:px-5 py-3 rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-all whitespace-nowrap"
              style={{ minHeight: 48 }}
              id="service-areas-gbp-link"
            >
              <span>Google Business Profile</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
