'use client'

import Link from 'next/link'
import { Phone, ArrowRight, ShieldCheck, UserCheck, Clock, MapPin } from 'lucide-react'
import { trackPhoneClick, trackConsultationRequest } from '@/lib/analytics'

const PHONE_HREF = 'tel:1300919663'

interface HeroProps {
  headline: string;
  subheadline: React.ReactNode;
  ctaPrimary?: { text: string; href: string; isPhone?: boolean };
  ctaSecondary?: { text: string; href: string; isPhone?: boolean };
  ctaTertiary?: { text: string; href: string };
  badge?: string;
  locationAddress?: {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    areaNote?: string;
    href?: string;
  };
  abn?: string;
}

export function HeroSection({
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  ctaTertiary,
  badge,
  locationAddress,
  abn,
}: HeroProps) {
  return (
    <section
      className="relative overflow-hidden min-h-0 lg:min-h-[min(640px,calc(100svh-96px))] flex items-start lg:items-center"
      style={{ background: '#091E30' }}
      aria-labelledby="hero-heading"
      itemScope
      itemType="https://schema.org/MedicalBusiness"
    >
      {/* ── Background image — responsive WebP (lightweight 43KB mobile / 60KB desktop) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <picture className="block w-full h-full">
          <source media="(max-width: 639px)" srcSet="/herobg-mobile.webp" type="image/webp" />
          <img
            src="/herobg.webp"
            alt="Australian Registered Nurse providing warm, dedicated in-home nursing care in Perth, WA — Care N Cure"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            width={1376}
            height={768}
            className="w-full h-full object-cover object-center sm:object-[68%_22%]"
          />
        </picture>

        {/* Mobile overlay: legible contrast while keeping RN and older client visible */}
        <div
          className="absolute inset-0 block sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,30,48,0.88) 0%, rgba(9,30,48,0.82) 58%, rgba(9,30,48,0.70) 100%)',
          }}
        />

        {/* Desktop overlay — dark navy left legibility with sunlit RN scene bright on right */}
        <div
          className="absolute inset-0 hidden sm:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(9,30,48,0.94) 0%, rgba(9,30,48,0.84) 44%, rgba(9,30,48,0.22) 72%, rgba(9,30,48,0.06) 100%)',
          }}
        />
      </div>

      {/* Subtle medical grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(197,238,228,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(197,238,228,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      {/* ── Content Container ── */}
      <div className="relative section-container w-full pt-8 pb-14 sm:pt-11 sm:pb-16 lg:pt-12 lg:pb-16 z-10">
        <div className="max-w-[650px] animate-fade-in">

          {/* Credential Badge */}
          {badge && (
            <div className="inline-flex items-center gap-2 max-w-full px-3 py-1 rounded-full bg-teal-accent/20 border border-teal-accent/40 text-teal-accent text-[11px] sm:text-xs font-bold tracking-wide uppercase mb-2.5 sm:mb-3 backdrop-blur-md shadow-sm leading-snug">
              <span className="w-2 h-2 rounded-full bg-teal-accent animate-pulse shrink-0" />
              <span>{badge}</span>
            </div>
          )}

          {/* Main SEO H1 */}
          <h1
            id="hero-heading"
            className="text-white mb-2.5 sm:mb-3 tracking-tight font-extrabold"
            itemProp="name"
            style={{
              fontSize: 'clamp(1.42rem, 2.7vw, 2.3rem)',
              lineHeight: 1.14,
              textShadow: '0 2px 20px rgba(0,0,0,0.85)',
            }}
          >
            {headline}
          </h1>

          {/* Subheadline & Value Prop */}
          <div
            className="mb-4 sm:mb-5 text-white/95 text-[14px] sm:text-[15px] md:text-[16px] leading-relaxed"
            itemProp="description"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.7)' }}
          >
            {subheadline}
          </div>

          {/* CTA Actions Group — Single-line crisp across mobile, tablet & desktop */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-3">
            {ctaPrimary && (
              <a
                href={PHONE_HREF}
                itemProp="telephone"
                onClick={() => trackPhoneClick('hero_primary')}
                className="inline-flex btn-phone cursor-pointer items-center justify-center gap-2 h-[46px] sm:h-[48px] text-[14px] sm:text-[15px] font-extrabold px-4 sm:px-5 rounded-xl shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-95 whitespace-nowrap"
                id="hero-call-cta"
                aria-label={ctaPrimary.text}
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 text-navy" />
                {ctaPrimary.isPhone ? (
                  <span>
                    <span className="hidden min-[410px]:inline">Call Nurse Desk: </span>
                    <span className="min-[410px]:hidden">Call: </span>
                    1300 919 663
                  </span>
                ) : (
                  <span>{ctaPrimary.text}</span>
                )}
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse shrink-0" />
              </a>
            )}

            {ctaSecondary && (
              <Link
                href={ctaSecondary.href}
                onClick={() => trackConsultationRequest('hero_secondary')}
                className="inline-flex items-center justify-center gap-2 h-[46px] sm:h-[48px] text-[13.5px] sm:text-[15px] font-bold px-4 sm:px-5 rounded-xl shadow-xl transition-all duration-200 bg-white text-navy hover:bg-teal-50 hover:shadow-2xl hover:scale-[1.02] active:scale-95 border-2 border-white cursor-pointer whitespace-nowrap"
                id="hero-secondary-cta"
                aria-label={ctaSecondary.text}
              >
                <span>{ctaSecondary.text}</span>
                <ArrowRight className="w-4 h-4 text-navy shrink-0" />
              </Link>
            )}
            {ctaTertiary && (
              <a
                href={ctaTertiary.href}
                className="inline-flex items-center justify-center gap-1.5 h-[44px] sm:h-[48px] text-[13px] sm:text-[14px] font-bold px-4 rounded-xl transition-all duration-200 bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm whitespace-nowrap"
                id="hero-tertiary-cta"
              >
                <span>{ctaTertiary.text}</span>
                <ArrowRight className="w-4 h-4 text-teal-accent shrink-0" />
              </a>
            )}
          </div>

          <p className="text-[11.5px] sm:text-xs text-teal-100/90 font-medium mb-3.5 sm:mb-4 leading-snug">
            Private enquiries accepted · Speak with a Registered Nurse ·{' '}
            <a
              href="https://wa.me/61481748516?text=Hi%20Care%20N%20Cure%2C%20I%20would%20like%20to%20enquire%20about%20in-home%20nursing%20care%20in%20Perth."
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-teal-accent hover:text-white font-semibold whitespace-nowrap"
            >
              Chat on WhatsApp →
            </a>
          </p>

          {/* Reassurance Grid — Top 4 Client & Pricing Proof Points */}
          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/20 max-w-[540px]">
            <div className="flex items-center gap-2 min-w-0 bg-white/12 backdrop-blur-md px-2.5 sm:px-3.5 py-2 rounded-xl border border-white/20 text-white text-[11px] sm:text-xs font-semibold shadow-xs leading-tight">
              <ShieldCheck className="w-4 h-4 text-teal-accent shrink-0" />
              <span>RN Visits Starting $80*</span>
            </div>
            <div className="flex items-center gap-2 min-w-0 bg-white/12 backdrop-blur-md px-2.5 sm:px-3.5 py-2 rounded-xl border border-white/20 text-white text-[11px] sm:text-xs font-semibold shadow-xs leading-tight">
              <UserCheck className="w-4 h-4 text-teal-accent shrink-0" />
              <span>1 Dedicated AHPRA RN</span>
            </div>
            <div className="flex items-center gap-2 min-w-0 bg-white/12 backdrop-blur-md px-2.5 sm:px-3.5 py-2 rounded-xl border border-white/20 text-white text-[11px] sm:text-xs font-semibold shadow-xs leading-tight">
              <Clock className="w-4 h-4 text-teal-accent shrink-0" />
              <span>Visits by Arrangement</span>
            </div>
            <div className="flex items-center gap-2 min-w-0 bg-white/12 backdrop-blur-md px-2.5 sm:px-3.5 py-2 rounded-xl border border-white/20 text-white text-[11px] sm:text-xs font-semibold shadow-xs leading-tight">
              <MapPin className="w-4 h-4 text-teal-accent shrink-0" />
              <span>Funding guidance</span>
            </div>
          </div>

          {/* Verified Practice HQ Address & ABN (Credibility + Local SEO Microdata) */}
          {(locationAddress || abn) && (
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 px-3 py-2 rounded-xl bg-navy-dark/80 border border-white/15 backdrop-blur-md text-[11px] sm:text-xs text-white/95 max-w-[540px] shadow-xs">
              {locationAddress && (
                <Link
                  href={locationAddress.href || '/locations'}
                  className="inline-flex items-center gap-1.5 hover:text-teal-accent transition-colors font-medium min-w-0"
                  itemProp="address"
                  itemScope
                  itemType="https://schema.org/PostalAddress"
                >
                  <MapPin className="w-3.5 h-3.5 text-teal-accent shrink-0" />
                  <span>
                    <span itemProp="streetAddress">{locationAddress.street}</span>,{' '}
                    <span itemProp="addressLocality">{locationAddress.locality}</span>{' '}
                    <span itemProp="addressRegion">{locationAddress.region}</span>{' '}
                    <span itemProp="postalCode">{locationAddress.postalCode}</span>
                    {locationAddress.areaNote && (
                      <span className="text-white/75"> · {locationAddress.areaNote}</span>
                    )}
                  </span>
                </Link>
              )}
              {locationAddress && abn && (
                <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
              )}
              {abn && (
                <span className="inline-flex items-center gap-1.5 font-semibold text-teal-accent whitespace-nowrap">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    ABN: <span itemProp="taxID">{abn}</span>
                  </span>
                </span>
              )}
            </div>
          )}

        </div>
      </div>

      {/* Bottom wave transition into page content */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-0" aria-hidden="true">
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ display: 'block', width: '100%', height: '48px' }}
        >
          <path
            d="M0 48L1440 48L1440 16C1080 48 720 0 0 24L0 48Z"
            fill="var(--surface)"
          />
        </svg>
      </div>
    </section>
  )
}