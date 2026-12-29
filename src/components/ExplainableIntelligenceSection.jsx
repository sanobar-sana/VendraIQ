import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, Ban, CheckCircle2, Info } from 'lucide-react'
import {
  DISQUALIFIED_VENDOR,
  SCORING_FACTORS,
  SUPPLIER_SCORES,
} from '../data/vendraData'
import { DUR_BASE, DUR_SLOW, EASE_GSAP, EASE_MOTION, SCROLL_START } from '../utils/motion'

gsap.registerPlugin(ScrollTrigger)

function AnimatedScore({ value, decimals = 2, trigger }) {
  const [display, setDisplay] = useState(0)
  const prevValueRef = useRef(0)
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!trigger || prefersReduced) return
    const obj = { val: prevValueRef.current }
    const tween = gsap.to(obj, {
      val: value,
      duration: 0.65,
      ease: EASE_GSAP,
      onUpdate: () => setDisplay(obj.val),
      onComplete: () => {
        prevValueRef.current = value
      },
    })
    return () => {
      prevValueRef.current = obj.val
      tween.kill()
    }
  }, [value, trigger, prefersReduced])

  const rendered = prefersReduced ? value : display
  return <span className="tabular-nums">{rendered.toFixed(decimals)}</span>
}

export function ExplainableIntelligenceSection() {
  const sectionRef = useRef(null)
  const [activeFactor, setActiveFactor] = useState('overall')
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '.scoring-board',
        start: SCROLL_START,
        once: true,
        onEnter: () => setInView(true),
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.exp-narrative', {
          x: -20,
          opacity: 0,
          duration: DUR_BASE,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: SCROLL_START,
            once: true,
          },
        })

        gsap.from('.scoring-board', {
          x: 20,
          opacity: 0,
          duration: DUR_BASE,
          delay: 0.06,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.scoring-board',
            start: SCROLL_START,
            once: true,
          },
        })

        gsap.from('.exp-criteria-pill', {
          y: 14,
          opacity: 0,
          duration: 0.48,
          stagger: 0.06,
          delay: 0.1,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.exp-criteria-grid',
            start: SCROLL_START,
            once: true,
          },
        })

        gsap.from('.exp-excluded-row', {
          y: 12,
          opacity: 0,
          duration: 0.48,
          delay: 0.16,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.scoring-board',
            start: SCROLL_START,
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  const getValue = (supplier) => {
    if (activeFactor === 'overall') return supplier.overall
    return supplier.factors[activeFactor]
  }

  return (
    <section
      id="intelligence"
      ref={sectionRef}
      className="bg-cad-light relative border-b border-[#D8CFC1] bg-[#F7F2EB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative Column */}
          <div className="exp-narrative flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="mb-5 inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#B92142]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#B92142] uppercase">
                  04 / Explainable Intelligence
                </span>
              </div>

              <h2 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.06] font-extrabold tracking-[-0.032em] text-[#14294B]">
                Every Recommendation Has a{' '}
                <span className="text-[#B92142]">Reason.</span>
              </h2>

              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#526075]">
                Once engineering rules filter out ineligible bids, VendraIQ scores remaining
                suppliers across four balanced criteria—never hiding rankings behind an opaque
                black-box number.
              </p>

              {/* Criteria pills */}
              <div className="exp-criteria-grid mt-8 grid grid-cols-2 gap-3">
                {[
                  { title: 'Cost', desc: 'Commercial competitiveness' },
                  { title: 'Delivery', desc: 'Lead time alignment' },
                  { title: 'Quality', desc: 'Spec margin & assurance' },
                  { title: 'Reliability', desc: 'Compliance & fulfillment' },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="exp-criteria-pill rounded-[5px] border border-[#D8CFC1] bg-white px-4 py-3.5"
                  >
                    <div className="text-[14px] font-bold text-[#14294B]">{c.title}</div>
                    <div className="mt-0.5 text-[12px] text-[#526075]">{c.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-[5px] border border-[#D8CFC1] bg-[#EFE8DD]/75 p-4">
              <div className="flex items-start gap-2.5 text-[12.5px] leading-[1.55] text-[#526075]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#14294B]" />
                <span>
                  <strong className="font-semibold text-[#14294B]">Illustrative Demo Data:</strong>{' '}
                  Vendor B (97.71) and Vendor A (85.90) reflect the project presentation&apos;s
                  example scoring output. Individual dimension bars illustrate relative criteria
                  balance for walkthrough clarity.
                </span>
              </div>
            </div>
          </div>

          {/* Right Dashboard-Style Scoring Visualization */}
          <div className="scoring-board rounded-[6px] border border-[#D8CFC1] bg-white p-6 shadow-[0_22px_55px_-30px_rgba(20,41,75,0.24)] sm:p-8 lg:col-span-7">
            {/* Top Bar + Interactive Factor Switch */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#EFE8DD] pb-6 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-[10.5px] tracking-[0.16em] text-[#526075] uppercase">
                  Eligible Supplier Ranking · Out of 100
                </span>
                <h3 className="mt-1 text-[19px] font-bold tracking-[-0.015em] text-[#14294B]">
                  Multi-Factor Score Comparison
                </h3>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#14294B]/15 bg-[#F7F2EB] px-3 py-1.5 font-mono text-[10.5px] font-medium text-[#14294B] uppercase">
                <Award className="h-3.5 w-3.5 text-[#B92142]" />
                <span>2 Eligible · 1 Excluded</span>
              </div>
            </div>

            {/* Interactive Dimension Tabs with shared active pill */}
            <div
              className="mt-5 flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Scoring factor filter"
            >
              {SCORING_FACTORS.map((factor) => {
                const isActive = activeFactor === factor.id
                return (
                  <button
                    key={factor.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFactor(factor.id)}
                    className={`relative rounded-[4px] border px-3 py-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] uppercase transition-colors focus-visible:ring-2 focus-visible:ring-[#B92142]/60 focus-visible:ring-offset-1 focus-visible:outline-none ${
                      isActive
                        ? 'border-[#14294B] text-white'
                        : 'border-[#D8CFC1] bg-[#F7F2EB]/60 text-[#526075] hover:border-[#14294B]/40 hover:text-[#14294B] focus-visible:border-[#14294B]/55 focus-visible:text-[#14294B]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="scoring-factor-pill"
                        transition={{ duration: 0.24, ease: EASE_MOTION }}
                        className="absolute inset-0 rounded-[3px] bg-[#14294B]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{factor.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Supplier Score Rows */}
            <div className="mt-7 space-y-5">
              {SUPPLIER_SCORES.map((vendor, i) => {
                const value = getValue(vendor)
                const isTop = i === 0
                return (
                  <div
                    key={vendor.id}
                    className={`rounded-[5px] border p-5 transition-colors ${
                      isTop
                        ? 'border-[#14294B]/28 bg-[#14294B]/[0.025]'
                        : 'border-[#E2DACD] bg-[#F7F2EB]/45'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-[4px] font-mono text-[11px] font-bold ${
                            isTop ? 'bg-[#14294B] text-white' : 'bg-[#EFE8DD] text-[#14294B]'
                          }`}
                        >
                          {vendor.rank}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display text-[19px] font-bold text-[#14294B]">
                              {vendor.name}
                            </span>
                            {isTop && (
                              <span className="rounded-[3px] bg-[#B92142] px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.08em] text-white uppercase">
                                Top Ranked
                              </span>
                            )}
                          </div>
                          <div className="text-[12px] text-[#526075]">{vendor.status}</div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-display text-[34px] leading-none font-extrabold tracking-[-0.03em] text-[#14294B]">
                          <AnimatedScore
                            value={value}
                            decimals={activeFactor === 'overall' ? 2 : 0}
                            trigger={inView}
                          />
                          <span className="ml-1 text-[13px] font-medium text-[#8A97AB]">/100</span>
                        </div>
                        <div className="mt-1 font-mono text-[9.5px] tracking-[0.12em] text-[#526075] uppercase">
                          {activeFactor === 'overall'
                            ? 'Composite Score'
                            : `${activeFactor} Index (Illustrative)`}
                        </div>
                      </div>
                    </div>

                    {/* Animated Progress Bar */}
                    <div className="mt-5 h-3.5 w-full overflow-hidden rounded-[3px] bg-[#EFE8DD]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: inView ? `${value}%` : 0 }}
                        transition={{ duration: DUR_SLOW, ease: EASE_MOTION, delay: i * 0.08 }}
                        className={`h-full rounded-[3px] ${
                          isTop
                            ? 'bg-gradient-to-r from-[#14294B] to-[#1D3C6E]'
                            : 'bg-[#6A7B96]'
                        }`}
                      />
                    </div>

                    {/* Compact Factor Breakdown (visible on Overall) */}
                    {activeFactor === 'overall' && (
                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E2DACD] pt-3.5 sm:grid-cols-4 sm:gap-2">
                        {Object.entries(vendor.factors).map(([k, v]) => (
                          <div key={k}>
                            <div className="font-mono text-[9.5px] tracking-[0.08em] text-[#6E7C91] uppercase">
                              {k}
                            </div>
                            <div className="mt-0.5 font-mono text-[12.5px] font-semibold text-[#14294B] tabular-nums">
                              {v}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Reasoning line */}
                    <div className="mt-3.5 flex items-start gap-2 text-[12.5px] text-[#526075]">
                      <CheckCircle2
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          isTop ? 'text-[#B92142]' : 'text-[#526075]'
                        }`}
                      />
                      <span>{vendor.summary}</span>
                    </div>
                  </div>
                )
              })}

              {/* Score Differential Callout */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[#D8CFC1] bg-[#F7F2EB] px-4 py-3 font-mono text-[11px] text-[#14294B]">
                <span className="tracking-[0.06em] text-[#526075] uppercase">
                  Illustrative Lead Margin (Vendor B vs Vendor A)
                </span>
                <span className="font-bold whitespace-nowrap text-[#14294B] tabular-nums">
                  +11.81 pts
                </span>
              </div>

              {/* Excluded Vendor Row */}
              <div className="exp-excluded-row bg-hatch-red flex flex-col justify-between gap-3 rounded-[5px] border border-dashed border-[#B92142]/45 px-5 py-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B92142]/12 text-[#B92142]">
                    <Ban className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-[15px] font-bold text-[#14294B] line-through decoration-[#B92142]/70">
                        {DISQUALIFIED_VENDOR.name}
                      </span>
                      <span className="font-mono text-[11px] text-[#526075] tabular-nums">
                        {DISQUALIFIED_VENDOR.price} · {DISQUALIFIED_VENDOR.measured}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#526075]">{DISQUALIFIED_VENDOR.reason}</p>
                  </div>
                </div>
                <span className="self-start rounded-[3px] border border-[#B92142]/40 bg-white px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.08em] whitespace-nowrap text-[#B92142] uppercase sm:self-center">
                  Disqualified
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
