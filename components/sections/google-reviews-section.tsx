import Link from 'next/link'
import { Star, ExternalLink, ShieldCheck, Clock, UserCheck, MessageSquare, HeartHandshake, ArrowRight } from 'lucide-react'

const GBP_URL = 'https://share.google/TWCuyt9lv2XjOgTxH'

const ratingPillars = [
  {
    icon: Clock,
    title: '24–48 Hour Nurse Intake',
    detail: 'Rapid home visits scheduled directly by our Gosnells RN coordinators without multi-month waiting lists.',
  },
  {
    icon: UserCheck,
    title: 'One Dedicated Registered Nurse',
    detail: 'Consistent clinical oversight from an AHPRA-registered nurse who knows your health history and family.',
  },
  {
    icon: MessageSquare,
    title: 'Clear GP & Family Handovers',
    detail: 'Structured nursing notes, dressing progression updates, and timely escalation with your treating doctor.',
  },
  {
    icon: HeartHandshake,
    title: '$0 Metro Travel · From $110/hr',
    detail: 'Straightforward pricing with zero travel fees inside our 50km Perth radius and 0% SaH clinical co-pay.',
  },
]

export function GoogleReviewsSection() {
  return (
    <section className="section-py bg-white border-t border-border" aria-labelledby="google-reviews-heading">
      <div className="section-container">
        <div className="bg-surface rounded-3xl border border-border p-6 sm:p-10 lg:p-12 shadow-xs">
          {/* Header & Google Rating Badge */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-8 mb-8 border-b border-border">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold mb-3">
                <span className="inline-flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  ))}
                </span>
                <span>5.0 / 5.0 Verified Google Rating · 12 Independent Reviews</span>
              </div>
              <h2 id="google-reviews-heading" className="text-navy font-extrabold text-2xl sm:text-3xl leading-tight mb-2">
                Independent Google Reviews &amp; Verified Perth Practice Rating
              </h2>
              <p className="text-body text-sm sm:text-base leading-relaxed">
                <strong>CARE N CURE NURSING CARE SERVICES</strong> holds a verified{' '}
                <strong>5.0★ rating on Google</strong> across 12 independent Perth family reviews from our Gosnells hub (2232B Albany Hwy).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <a
                href={GBP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-light text-white font-bold text-sm px-5 py-3 rounded-xl shadow-sm transition-colors whitespace-nowrap min-h-[48px]"
                id="google-reviews-read-btn"
              >
                <span>Read All 12 Reviews on Google</span>
                <ExternalLink className="w-4 h-4 text-teal-accent shrink-0" />
              </a>
              <Link
                href="/review"
                className="inline-flex items-center justify-center gap-2 bg-teal-accent hover:bg-teal-dark text-navy font-extrabold text-sm px-5 py-3 rounded-xl shadow-xs transition-colors whitespace-nowrap min-h-[48px]"
                id="google-reviews-leave-btn"
              >
                <span>Share Feedback on Google</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 4 Verified Service Experience Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
            {ratingPillars.map(({ icon: Icon, title, detail }) => (
              <div key={title} className="bg-white rounded-2xl p-5 border border-border shadow-xs flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-teal-subtle flex items-center justify-center text-teal-text shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <h3 className="text-navy font-bold text-base leading-snug">{title}</h3>
                <p className="text-body text-xs sm:text-sm leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>

          {/* AHPRA Section 133 Compliance Disclosure */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-teal-border/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-teal-text shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-body leading-relaxed">
                <strong>AHPRA Regulatory Note:</strong> Under Section 133 of the{' '}
                <em>Health Practitioner Regulation National Law</em>, regulated nursing practices do not reproduce patient clinical testimonials on our own website. Verified independent reviews are hosted publicly on our Google Business Profile.
              </p>
            </div>
            <Link
              href="/testimonials"
              className="text-xs font-bold text-teal-text hover:underline whitespace-nowrap shrink-0"
            >
              View Clinical Standards →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
