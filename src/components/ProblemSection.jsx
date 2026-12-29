import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AlertTriangle, CheckCircle2, Ruler, Scale, ShieldAlert } from 'lucide-react'
import { PROBLEM_SPEC } from '../data/vendraData'
import steelInspectionImg from '../assets/steel-inspection.jpg'
import { DUR_BASE, DUR_SLOW, EASE_GSAP, SCROLL_START } from '../utils/motion'

gsap.registerPlugin(ScrollTrigger)

export function ProblemSection() {
  const sectionRef = useRef(null)
  const inspectionImgRef = useRef(null)
  const [viewMode, setViewMode] = useState('verified') // 'price' | 'verified'

  const toPercent = (mm) => {
    const { scaleMin, scaleMax } = PROBLEM_SPEC
    return Math.max(0, Math.min(100, ((mm - scaleMin) / (scaleMax - scaleMin)) * 100))
  }

  const bandStart = toPercent(PROBLEM_SPEC.requiredMin)
  const bandEnd = toPercent(PROBLEM_SPEC.requiredMax)
  const bandWidth = bandEnd - bandStart
  const vendorCPos = toPercent(PROBLEM_SPEC.vendorC.thickness)

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Horizontal clip-path reveal on headline (distinct from Hero's vertical mask)
        gsap.fromTo(
          '.prob-headline-clip',
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: DUR_SLOW,
            ease: EASE_GSAP,
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: SCROLL_START,
              once: true,
            },
          }
        )

        gsap.from('.prob-intro-fade', {
          y: 16,
          opacity: 0,
          duration: DUR_BASE,
          stagger: 0.08,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: SCROLL_START,
            once: true,
          },
        })

        // Left comparison card settles cleanly
        gsap.from('.tolerance-chart-card', {
          x: -20,
          opacity: 0,
          duration: DUR_BASE,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.tolerance-chart-card',
            start: SCROLL_START,
            once: true,
          },
        })

        // Vertical shutter clip reveal on steel inspection photo (solid opacity — no ghost flash)
        gsap.fromTo(
          '.prob-image-mask',
          { clipPath: 'inset(10% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: DUR_SLOW,
            ease: EASE_GSAP,
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: '.prob-image-mask',
              start: SCROLL_START,
              once: true,
            },
          }
        )

        // Restrained scroll parallax on inspection photo inner image
        gsap.fromTo(
          inspectionImgRef.current,
          { yPercent: -5, scale: 1.09 },
          {
            yPercent: 5,
            scale: 1.09,
            ease: 'none',
            scrollTrigger: {
              trigger: '.prob-image-mask',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          }
        )

        gsap.from('.prob-quote-card', {
          x: 18,
          opacity: 0,
          duration: DUR_BASE,
          delay: 0.08,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.prob-quote-card',
            start: SCROLL_START,
            once: true,
          },
        })

        gsap.from('.tolerance-bar-fill', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: DUR_SLOW,
          delay: 0.08,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.tolerance-chart-card',
            start: SCROLL_START,
            once: true,
          },
        })

        gsap.from('.vendor-c-stem', {
          scaleY: 0,
          transformOrigin: 'top center',
          duration: 0.42,
          delay: 0.18,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.tolerance-chart-card',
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

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="bg-cad-light relative overflow-hidden border-b border-[#D8CFC1] bg-[#F7F2EB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="prob-intro-fade mb-5 inline-flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#B92142]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#B92142] uppercase">
                01 / The Procurement Trap
              </span>
            </div>
            <h2 className="prob-headline-clip font-display text-[clamp(2.15rem,4.3vw,3.6rem)] leading-[1.06] font-extrabold tracking-[-0.032em] text-[#14294B]">
              The Lowest Price Isn&apos;t Always{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#B92142]">the Right Choice.</span>
              </span>
            </h2>
          </div>

          <div className="prob-intro-fade lg:col-span-4 lg:pb-1">
            <p className="text-[15.5px] leading-[1.68] text-[#526075]">
              When supplier comparison stops at unit price, critical specification misses hide in
              PDF tables. In rail manufacturing, a fraction of a millimeter separates compliance
              from failure.
            </p>
          </div>
        </div>

        {/* Split Editorial Layout */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Interactive Tolerance Verification Module */}
          <div className="tolerance-chart-card flex flex-col justify-between rounded-[6px] border border-[#D8CFC1] bg-white p-6 shadow-[0_18px_50px_-28px_rgba(20,41,75,0.22)] sm:p-8 lg:col-span-7">
            <div>
              {/* Top Meta & View Toggle */}
              <div className="flex flex-col justify-between gap-4 border-b border-[#EFE8DD] pb-5 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-[10.5px] tracking-[0.16em] text-[#526075] uppercase">
                    {PROBLEM_SPEC.rfqRef}
                  </span>
                  <h3 className="mt-1 text-[18px] font-bold tracking-[-0.015em] text-[#14294B]">
                    {PROBLEM_SPEC.component}
                  </h3>
                </div>

                <div
                  className="inline-flex rounded-[4px] border border-[#D8CFC1] bg-[#F7F2EB] p-1"
                  role="tablist"
                  aria-label="Comparison lens"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'price'}
                    onClick={() => setViewMode('price')}
                    className={`rounded-[3px] px-3 py-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] uppercase transition-colors ${
                      viewMode === 'price'
                        ? 'bg-[#14294B] text-white'
                        : 'text-[#526075] hover:text-[#14294B]'
                    }`}
                  >
                    Price Only
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'verified'}
                    onClick={() => setViewMode('verified')}
                    className={`rounded-[3px] px-3 py-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] uppercase transition-colors ${
                      viewMode === 'verified'
                        ? 'bg-[#B92142] text-white'
                        : 'text-[#526075] hover:text-[#14294B]'
                    }`}
                  >
                    Spec Check
                  </button>
                </div>
              </div>

              {/* Dynamic Status Banner */}
              <div className="mt-6">
                <AnimatePresence mode="wait">
                  {viewMode === 'price' ? (
                    <motion.div
                      key="price-lens"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-[#D8CFC1] bg-[#F7F2EB] px-4 py-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <Scale className="h-5 w-5 text-[#14294B]" />
                        <div>
                          <div className="text-[13.5px] font-semibold text-[#14294B]">
                            Sorted by Price Alone: Vendor C Appears #1
                          </div>
                          <div className="text-[12.5px] text-[#526075]">
                            A manual lowest-bid sort overlooks technical thickness compliance.
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[15px] font-semibold text-[#14294B] tabular-nums">
                        ₹270 lakh
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="verified-lens"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-[#B92142]/30 bg-[#B92142]/[0.05] px-4 py-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <ShieldAlert className="h-5 w-5 text-[#B92142]" />
                        <div>
                          <div className="text-[13.5px] font-semibold text-[#B92142]">
                            Rule Gate Triggered: Vendor C Disqualified
                          </div>
                          <div className="text-[12.5px] text-[#526075]">
                            Quoted 9.0 mm plate thickness falls 0.8 mm below required 9.8 mm min.
                          </div>
                        </div>
                      </div>
                      <span className="rounded-[3px] bg-[#B92142] px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-white uppercase">
                        Ineligible
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Engineering Tolerance Caliper Diagram */}
              <div className="mt-10">
                <div className="mb-3 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.04em] text-[#14294B] uppercase">
                    <Ruler className="h-3.5 w-3.5 text-[#B92142]" />
                    Plate Thickness Tolerance Scale (mm)
                  </div>
                  <span className="font-mono text-[11px] text-[#526075] tabular-nums">
                    Required: 9.8 – 10.2 mm
                  </span>
                </div>

                {/* Caliper container */}
                <div className="relative pt-14 pb-10">
                  {/* Vendor C pin marker (badge handled solely by Motion; stem by GSAP — no conflict) */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: viewMode === 'verified' ? 1 : 0.76,
                      scale: viewMode === 'verified' ? 1 : 0.96,
                    }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-0 left-0 z-20 sm:left-[20%] sm:-translate-x-1/2"
                  >
                    <div
                      className={`rounded-[3px] border px-2.5 py-1 text-center shadow-sm ${
                        viewMode === 'verified'
                          ? 'border-[#B92142] bg-[#B92142] text-white'
                          : 'border-[#14294B] bg-[#14294B] text-white'
                      }`}
                    >
                      <div className="font-mono text-[10px] leading-none font-semibold whitespace-nowrap uppercase">
                        Vendor C · 9.0 mm
                      </div>
                    </div>
                  </motion.div>
                  {/* Exact-aligned stem line connecting to 9.0 mm needle */}
                  <div
                    className={`vendor-c-stem absolute top-[26px] z-10 h-[30px] w-[2px] -translate-x-1/2 ${
                      viewMode === 'verified' ? 'bg-[#B92142]' : 'bg-[#14294B]'
                    }`}
                    style={{ left: `${vendorCPos}%` }}
                    aria-hidden="true"
                  />

                  {/* Required band floating badge */}
                  <div
                    className="absolute top-2 z-10 -translate-x-1/2"
                    style={{ left: `${bandStart + bandWidth / 2}%` }}
                  >
                    <div className="rounded-[3px] border border-[#14294B]/20 bg-[#14294B]/6 px-2.5 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-[#14294B] uppercase">
                      Spec Band
                    </div>
                    <div className="mx-auto h-3 w-px bg-[#14294B]/35" />
                  </div>

                  {/* Rail Gauge Track */}
                  <div className="relative h-10 w-full rounded-[3px] border border-[#D8CFC1] bg-[#F7F2EB]">
                    {/* Non-compliant zone (hatched) */}
                    <div
                      className="bg-hatch-red tolerance-bar-fill absolute inset-y-0 left-0 overflow-hidden rounded-l-[2px] border-r border-dashed border-[#B92142]/45 transition-opacity duration-300"
                      style={{
                        width: `${bandStart}%`,
                        opacity: viewMode === 'verified' ? 1 : 0.25,
                      }}
                    />

                    {/* Verified compliance zone */}
                    <div
                      className="tolerance-bar-fill absolute inset-y-0 border-x-2 border-[#14294B] bg-[#14294B]"
                      style={{ left: `${bandStart}%`, width: `${bandWidth}%` }}
                    >
                      <div className="flex h-full items-center justify-center">
                        <span className="font-mono text-[9.5px] font-semibold tracking-[0.06em] whitespace-nowrap text-white uppercase">
                          9.8–10.2
                        </span>
                      </div>
                    </div>

                    {/* Vendor C vertical measurement needle */}
                    <div
                      className={`absolute inset-y-0 z-10 w-[3px] -translate-x-1/2 transition-colors ${
                        viewMode === 'verified' ? 'bg-[#B92142]' : 'bg-[#14294B]'
                      }`}
                      style={{ left: `${vendorCPos}%` }}
                    />

                    {/* Deflection gap indicator between 9.0 and 9.8 */}
                    {viewMode === 'verified' && (
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                        style={{
                          left: `${vendorCPos}%`,
                          width: `${bandStart - vendorCPos}%`,
                          transformOrigin: 'right center',
                        }}
                        className="absolute top-1/2 z-20 flex h-[2px] -translate-y-1/2 items-center justify-center bg-[#B92142]"
                      >
                        <span className="absolute -bottom-6 rounded-[3px] border border-[#B92142]/25 bg-white px-2 py-0.5 font-mono text-[9.5px] font-bold whitespace-nowrap text-[#B92142] shadow-xs tabular-nums">
                          -0.8 mm deficit
                        </span>
                      </motion.div>
                    )}
                  </div>

                  {/* Exact-aligned tick ruler */}
                  <div className="relative mt-9 h-7 w-full font-mono text-[10.5px] text-[#526075] tabular-nums">
                    {[8.6, 9.0, 9.4, 9.8, 10.2, 10.6].map((tick) => (
                      <div
                        key={tick}
                        className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
                        style={{ left: `${toPercent(tick)}%` }}
                      >
                        <span
                          className={`mb-1 h-2 w-px ${
                            tick >= 9.8 && tick <= 10.2
                              ? 'bg-[#14294B]'
                              : tick === 9.0
                                ? 'bg-[#B92142]'
                                : 'bg-[#C7BDAD]'
                          }`}
                        />
                        <span
                          className={
                            tick === 9.0 && viewMode === 'verified'
                              ? 'font-bold text-[#B92142]'
                              : tick >= 9.8 && tick <= 10.2
                                ? 'font-semibold text-[#14294B]'
                                : ''
                          }
                        >
                          {tick.toFixed(1)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Dual Metric Cards */}
            <div className="grid grid-cols-1 gap-4 border-t border-[#EFE8DD] pt-6 sm:grid-cols-2">
              <div className="rounded-[4px] border border-[#B92142]/25 bg-[#B92142]/[0.035] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] tracking-[0.12em] text-[#B92142] uppercase">
                    Vendor C Quote
                  </span>
                  <AlertTriangle className="h-4 w-4 text-[#B92142]" />
                </div>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="font-display text-2xl font-extrabold text-[#14294B] tabular-nums">
                    ₹270 lakh
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#B92142] tabular-nums">
                    9.0 mm
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] text-[#526075]">
                  Technically ineligible · below 9.8 mm threshold
                </p>
              </div>

              <div className="rounded-[4px] border border-[#14294B]/18 bg-[#14294B]/[0.03] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] tracking-[0.12em] text-[#14294B] uppercase">
                    Required Spec
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-[#14294B]" />
                </div>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="font-display text-2xl font-extrabold text-[#14294B] tabular-nums">
                    9.8–10.2
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#526075]">
                    mm
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] text-[#526075]">
                  Mandatory tolerance enforced before ranking
                </p>
              </div>
            </div>

            <p className="mt-4 font-mono text-[10px] tracking-[0.06em] text-[#6E7C91] uppercase">
              * Illustrative demo scenario from VendraIQ presentation — not real-world supplier data.
            </p>
          </div>

          {/* Right: Editorial Steel Inspection Visual + Insight */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="prob-image-mask group relative overflow-hidden rounded-[6px] border border-[#D8CFC1] bg-[#0B172B]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  ref={inspectionImgRef}
                  src={steelInspectionImg}
                  alt="Precision caliper inspecting a machined steel rail fastening plate with red laser alignment"
                  className="h-full w-full object-cover will-change-transform"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,23,43,0.0) 50%, rgba(11,23,43,0.88) 100%)',
                }}
              />
              <div className="absolute right-0 bottom-0 left-0 p-5 text-white">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[#F7F2EB]/75 uppercase">
                  Tolerance Verification
                </div>
                <div className="mt-1 text-[15px] font-semibold">
                  Price comparisons only work after engineering specs are cleared.
                </div>
              </div>
            </div>

            <div className="prob-quote-card flex flex-1 flex-col justify-between rounded-[6px] border border-[#14294B] bg-[#14294B] p-6 text-white sm:p-7">
              <div>
                <div className="font-mono text-[10.5px] tracking-[0.16em] text-[#B92142] uppercase">
                  Why This Matters
                </div>
                <blockquote className="mt-3 font-display text-[22px] leading-[1.32] font-bold tracking-[-0.02em] text-white sm:text-[24px]">
                  &ldquo;The cheapest supplier isn&apos;t always the right supplier.&rdquo;
                </blockquote>
                <p className="mt-4 text-[14.5px] leading-[1.68] text-white/75">
                  Manual quote reviews expose rail manufacturers to missed clauses, inconsistent
                  units, and unflagged dimensional gaps. VendraIQ separates{' '}
                  <span className="font-medium text-white">technical eligibility</span> from{' '}
                  <span className="font-medium text-white">commercial scoring</span>—so low-cost
                  non-compliant bids never distort procurement rankings.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-white/12 pt-4 font-mono text-[10.5px] tracking-[0.1em] text-white/65 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B92142]" />
                <span>Hard Engineering Rules First · Ranking Second</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
