import Link from 'next/link'
import { ShieldCheck, Star, Award, MapPin, Phone, ExternalLink } from 'lucide-react'

const GBP_URL = 'https://share.google/TWCuyt9lv2XjOgTxH'

interface TrustCredibilityStripProps {
  compact?: boolean
}

export function TrustCredibilityStrip({ compact = false }: TrustCredibilityStripProps) {
  return (
    <section
      className={`${compact ? 'py-6 bg-surface border border-border rounded-2xl p-5 sm:p-6' : 'py-10 bg-surface border-y border-border'}`}
      aria-label="Clinical credentials and verified trust signals"
    >
      <div className={compact ? '' : 'section-container'}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-6">
          <div>
            <p className="section-label mb-1">Verified Perth Clinical Credentials</p>
            <h2 className="text-navy font-extrabold text-xl sm:text-2xl leading-snug m-0">
              Trusted, Nurse-Led Care You Can Verify Before We Visit
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={GBP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-teal-50 text-navy font-bold text-xs px-3.5 py-2.5 rounded-xl border border-border shadow-xs transition-colors whitespace-nowrap"
            >
              <Star className="w-4 h-4 fill-amber-400 text-amber-500 shrink-0" />
              <span>Google Business Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-teal-text shrink-0" />
            </a>
            <a
              href="tel:1300919663"
              className="inline-flex items-center gap-1.5 bg-navy hover:bg-navy-light text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-teal-accent shrink-0" />
              <span>1300 919 663</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-white p-4 rounded-xl border border-border flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-teal-text shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-navy text-xs sm:text-sm m-0">AHPRA Registered Nurses</p>
              <p className="text-body text-xs mt-0.5 mb-0">Clinical care by licensed RNs — never delegated to unqualified staff.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-border flex items-start gap-3">
            <Award className="w-5 h-5 text-teal-text shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-navy text-xs sm:text-sm m-0">ABN 87 152 479 362</p>
              <p className="text-body text-xs mt-0.5 mb-0">Ask about private nursing and what your provider needs to confirm for funded care.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-border flex items-start gap-3">
            <MapPin className="w-5 h-5 text-teal-text shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-navy text-xs sm:text-sm m-0">Gosnells HQ · Greater Perth &amp; WA</p>
              <p className="text-body text-xs mt-0.5 mb-0">2232B Albany Hwy, Gosnells WA 6110 · Serving Perth Metro &amp; beyond.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-border flex items-start gap-3">
            <Star className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-navy text-xs sm:text-sm m-0">Clinical Governance</p>
              <p className="text-body text-xs mt-0.5 mb-0">
                <Link href="/testimonials" className="text-teal-text font-semibold hover:underline">
                  Read clinical governance
                </Link>{' '}
                or{' '}
                <a href={GBP_URL} target="_blank" rel="noopener noreferrer" className="text-teal-text font-semibold hover:underline">
                  view our business listing
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
