import Link from 'next/link'
import { ExternalLink, MapPin } from 'lucide-react'

export function GoogleReviewsSection() {
  return (
    <section className="section-py bg-white border-t border-border" aria-labelledby="google-profile-heading">
      <div className="section-container">
        <div className="bg-surface rounded-3xl border border-border p-6 sm:p-10 lg:p-12 shadow-xs">
          <MapPin className="w-6 h-6 text-teal-accent mb-3" aria-hidden="true" />
          <h2 id="google-profile-heading" className="text-2xl font-bold text-navy">Care N Cure’s Google Business Profile</h2>
          <p className="text-body mt-3">We provide nursing at home across Greater Perth by arrangement. Phone enquiries and nursing support are available 24/7. The Gosnells office does not accept walk-ins.</p>
          <p className="text-navy font-semibold mt-3">Google rating: 5.0 out of 5, based on 22 reviews (as at 2 January 2027).</p>
          <div className="flex flex-wrap items-center gap-4 mt-5">
            <a href="https://share.google/TWCuyt9lv2XjOgTxH" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-teal-text font-semibold hover:underline">
              View our Google Business Profile <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link href="/locations" className="text-teal-text font-semibold hover:underline">Check Perth service areas</Link>
            <Link href="/testimonials" className="text-teal-text font-semibold hover:underline">Clinical quality and feedback</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
