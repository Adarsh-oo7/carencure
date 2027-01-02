import Link from 'next/link'
import { UserCheck, Clock, DollarSign, MapPin, AlertCircle } from 'lucide-react'

export function CtaUncertaintyReducer() {
  return (
    <div className="bg-teal-50/70 border border-teal-border rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="border-b border-teal-200/60 pb-3">
        <h3 className="text-navy font-bold text-lg">
          What to expect when you contact Care N Cure
        </h3>
        <p className="text-body text-xs mt-1">
          Honest, transparent clinical care with no hidden surprises.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-white border border-teal-border flex items-center justify-center text-teal-text shrink-0 shadow-xs">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-navy font-bold text-sm">Who will I speak to?</p>
            <p className="text-body text-xs leading-relaxed mt-1">
              You will connect directly with a qualified Registered Nurse coordinator who understands clinical care, not an off-site call centre.
            </p>
          </div>
        </div>

        <div className="flex gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-white border border-teal-border flex items-center justify-center text-teal-text shrink-0 shadow-xs">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-navy font-bold text-sm">What happens next?</p>
            <p className="text-body text-xs leading-relaxed mt-1">
              We offer a free initial clinical assessment across Perth, subject to clinical suitability and availability. We review history and medications and discuss the care plan. Subsequent care and applicable travel fees are confirmed in writing.
            </p>
          </div>
        </div>

        <div className="flex gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-white border border-teal-border flex items-center justify-center text-teal-text shrink-0 shadow-xs">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <p className="text-navy font-bold text-sm">How much does it cost?</p>
            <p className="text-body text-xs leading-relaxed mt-1">
              Registered Nursing visits start from $80*. Final quotes depend on visit duration, clinical complexity, timing, and suburb.{' '}
              <Link href="/pricing" className="text-teal-text underline font-semibold hover:text-navy">
                View pricing schedule
              </Link>.
            </p>
          </div>
        </div>

        <div className="flex gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-white border border-teal-border flex items-center justify-center text-teal-text shrink-0 shadow-xs">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <p className="text-navy font-bold text-sm">Where do you visit?</p>
            <p className="text-body text-xs leading-relaxed mt-1">
              We visit throughout Greater Perth—including North, South, Western Suburbs, and Armadale—plus surrounding WA regions by arrangement, with visit and travel terms confirmed upfront.
            </p>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-teal-200/60 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="font-semibold text-navy">Helpful Patient & Provider Links:</span>
        <div className="flex flex-wrap gap-3">
          <Link href="/aged-care-at-home-perth" className="text-teal-text font-bold hover:underline">
            Aged Care at Home (For Families) →
          </Link>
          <Link href="/referrals" className="text-teal-text font-bold hover:underline">
            GP & Hospital Referrals →
          </Link>
          <Link href="/testimonials" className="text-teal-text font-bold hover:underline">
            Clinical Standards & Reviews →
          </Link>
        </div>
      </div>

      <div className="flex items-start gap-2.5 pt-2 border-t border-teal-200/50 text-xs text-navy/80 bg-white/80 p-3 rounded-xl">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p>
          <strong>Medical Notice:</strong> This practice is not an emergency medical service. In a medical emergency or life-threatening situation, immediately call <strong>000</strong>.
        </p>
      </div>
    </div>
  )
}
