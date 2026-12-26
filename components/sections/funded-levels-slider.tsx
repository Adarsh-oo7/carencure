'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, ArrowRight, CheckCircle2 } from 'lucide-react'
import { FUNDED_LEVEL_SLIDES } from '@/lib/funded-programs-data'

type FilterKey = 'all' | 'sah' | 'ndis' | 'other'

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Levels & Pathways' },
  { key: 'sah', label: 'Support at Home (Levels 1–8)' },
  { key: 'ndis', label: 'NDIS Nursing' },
  { key: 'other', label: 'CHSP, DVA & Insurers' },
]

export function FundedLevelsSlider() {
  const [filter, setFilter] = useState<FilterKey>('all')
  const trackRef = useRef<HTMLDivElement>(null)

  const slides =
    filter === 'all'
      ? FUNDED_LEVEL_SLIDES
      : FUNDED_LEVEL_SLIDES.filter((slide) => slide.category === filter)

  const handleSelectFilter = (next: FilterKey) => {
    setFilter(next)
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' })
    }
  }

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current
    if (!el) return
    const step = Math.max(280, Math.round(el.clientWidth * 0.78))
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' })
  }

  return (
    <div className="mb-10 sm:mb-12" aria-label="Interactive slider for Support at Home levels and NDIS pathways">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter care levels and funding types">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectFilter(tab.key)}
                className={`min-h-0 px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                  active
                    ? 'bg-navy text-white border-navy shadow-xs'
                    : 'bg-white text-navy border-border hover:border-teal-accent hover:text-teal-text'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            aria-label="Scroll funding levels left"
            className="min-h-0 w-9 h-9 rounded-full bg-white border border-border text-navy hover:border-teal-accent hover:text-teal-text flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack('next')}
            aria-label="Scroll funding levels right"
            className="min-h-0 w-9 h-9 rounded-full bg-white border border-border text-navy hover:border-teal-accent hover:text-teal-text flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 scroll-smooth no-scrollbar"
      >
        {slides.map((slide) => (
          <Link
            key={slide.id}
            href={slide.href}
            className="snap-start shrink-0 w-[85%] sm:w-[330px] lg:w-[350px] bg-white rounded-2xl p-5 border border-border hover:border-teal-accent hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full bg-teal-subtle text-teal-text border border-teal-border">
                {slide.badge}
              </span>
              <h4 className="text-navy font-bold text-base leading-snug group-hover:text-teal-text transition-colors">
                {slide.title}
              </h4>
              <p className="text-body text-xs leading-relaxed">
                {slide.summary}
              </p>
              <ul className="space-y-1.5 pt-1">
                {slide.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-1.5 text-[11.5px] text-navy font-medium leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-text shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-teal-text">
              <span>{slide.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>

      <p className="sm:hidden text-[11px] text-center text-muted-brand mt-1">
        Swipe horizontally to browse Support at Home Levels 1–8 &amp; NDIS pathways →
      </p>
    </div>
  )
}
