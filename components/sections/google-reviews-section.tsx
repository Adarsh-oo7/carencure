import Link from 'next/link'
import { ExternalLink, MapPin, Phone, ShieldCheck, UserCheck, Star, ArrowRight } from 'lucide-react'

const GBP_URL = 'https://share.google/TWCuyt9lv2XjOgTxH'
const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=2232B+Albany+Hwy,+Gosnells+WA+6110'

export function GoogleReviewsSection() {
  return (
    <section className="section-py bg-white border-t border-border" aria-labelledby="google-profile-heading">
      <div className="section-container">
        <div className="bg-surface rounded-3xl border border-border p-6 sm:p-10 lg:p-12 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-subtle text-teal-text text-xs font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Gosnells Headquarters · Greater Perth</span>
              </div>

              <h2 id="google-profile-heading" className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                Your Local Nursing Care Team in Gosnells
              </h2>

              <p className="text-body text-sm sm:text-base leading-relaxed">
                <strong>2232B Albany Hwy, Gosnells WA 6110</strong> (ABN: 87 152 479 362). From our South-East Perth clinical base, our AHPRA Registered Nurses visit clients across Gosnells, Maddington, Thornlie, Kenwick, Southern River, Canning Vale, Harrisdale, Armadale, and Greater Perth.
              </p>

              <p className="text-navy font-semibold text-sm flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" aria-hidden="true" />
                <span>Google rating: 5.0 out of 5, based on 22 reviews (as at 2 January 2027).</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-white p-3.5 rounded-xl border border-border flex items-start gap-2.5">
                  <UserCheck className="w-4 h-4 text-teal-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy m-0">1:1 Dedicated RN Coordinator</p>
                    <p className="text-body mt-0.5 mb-0">Same nurse oversees assessments &amp; planned visits.</p>
                  </div>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-border flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-teal-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy m-0">AHPRA Registered Nurses</p>
                    <p className="text-body mt-0.5 mb-0">Phone enquiries 24/7 · Home visits by arrangement.</p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-navy bg-amber-50/80 border border-amber-200/80 rounded-xl px-3.5 py-2.5 leading-relaxed">
                <strong>Visit Notice:</strong> In-home nursing visits are arranged in advance across Greater Perth. Our Gosnells headquarters office does not accept walk-ins.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={GBP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-navy hover:bg-navy-light text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
                >
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" aria-hidden="true" />
                  <span>Google Business Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-teal-50 text-navy font-bold text-xs px-4 py-2.5 rounded-xl border border-border transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-teal-accent shrink-0" aria-hidden="true" />
                  <span>Directions (2232B Albany Hwy)</span>
                </a>
                <a
                  href="tel:1300919663"
                  className="inline-flex items-center gap-1.5 bg-teal-accent hover:bg-teal-dark text-navy font-extrabold text-xs px-4 py-2.5 rounded-xl transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>1300 919 663</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs pt-1">
                <Link href="/locations/gosnells" className="inline-flex items-center gap-1 text-teal-text font-bold hover:underline">
                  <span>Gosnells home nursing</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link href="/about" className="text-teal-text font-semibold hover:underline">
                  Meet our nursing team
                </Link>
                <Link href="/testimonials" className="text-teal-text font-semibold hover:underline">
                  Clinical governance &amp; feedback
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm bg-white">
                <iframe
                  src="https://maps.google.com/maps?q=Care%20N%20Cure%20Nursing%20Care%20Services%2C%202232B%20Albany%20Hwy%2C%20Gosnells%20WA%206110&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="340"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Care N Cure Nursing Care Services Headquarters at 2232B Albany Hwy, Gosnells WA 6110"
                  className="w-full h-[300px] sm:h-[340px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
