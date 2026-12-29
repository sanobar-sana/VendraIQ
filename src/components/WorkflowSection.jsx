import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, ChevronRight } from 'lucide-react'
import { WORKFLOW_STEPS } from '../data/vendraData'
import { DUR_BASE, EASE_GSAP, EASE_MOTION, SCROLL_START, TRANSITION_PANEL } from '../utils/motion'

gsap.registerPlugin(ScrollTrigger)

export function WorkflowSection() {
  const sectionRef = useRef(null)
  const scrubRailRef = useRef(null)
  const mobileRailRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const activeStep = WORKFLOW_STEPS[activeIndex]

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.wf-header', {
          y: 18,
          opacity: 0,
          duration: DUR_BASE,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: SCROLL_START,
            once: true,
          },
        })

        // Progressive scrubbed ambient rail draw (separate from interactive red active rail)
        if (scrubRailRef.current) {
          gsap.fromTo(
            scrubRailRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: 'left center',
              ease: 'none',
              scrollTrigger: {
                trigger: '.wf-timeline',
                start: SCROLL_START,
                end: 'center 54%',
                scrub: 0.4,
              },
            }
          )
        }

        // Progressive vertical rail draw on mobile/tablet
        if (mobileRailRef.current) {
          gsap.fromTo(
            mobileRailRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: 'top center',
              ease: 'none',
              scrollTrigger: {
                trigger: '.wf-mobile-timeline',
                start: SCROLL_START,
                end: 'bottom 70%',
                scrub: 0.4,
              },
            }
          )
        }

        // Sequential reveal across desktop step nodes
        gsap.from('.wf-step-node', {
          y: 18,
          opacity: 0,
          duration: DUR_BASE,
          stagger: 0.085,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.wf-timeline',
            start: SCROLL_START,
            once: true,
          },
        })

        gsap.from('.wf-mobile-node', {
          x: -12,
          opacity: 0,
          duration: DUR_BASE,
          stagger: 0.075,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.wf-mobile-timeline',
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
      id="workflow"
      ref={sectionRef}
      className="bg-cad-dark relative overflow-hidden bg-[#14294B] py-24 text-white sm:py-32"
    >
      {/* Subtle architectural accent bar at top */}
      <div
        className="pointer-events-none absolute top-0 left-0 h-[3px] w-40 bg-[#B92142]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="wf-header flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#B92142]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#F7F2EB]/75 uppercase">
                03 / How It Works
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.06] font-extrabold tracking-[-0.032em] text-white">
              Five Disciplined Steps from{' '}
              <span className="text-[#B92142]">RFQ</span> to Approved Award.
            </h2>
          </div>
          <p className="max-w-[390px] text-[15px] leading-[1.68] text-white/70">
            Select any stage along the workflow rail to inspect what VendraIQ structures, checks,
            and hands off to human reviewers.
          </p>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="wf-timeline mt-16 hidden lg:block">
          <div className="relative">
            {/* Base rail track */}
            <div
              className="absolute top-[22px] right-[10%] left-[10%] h-[2px] bg-white/10"
              aria-hidden="true"
            />
            {/* Scroll-scrubbed progressive rail draw */}
            <div
              ref={scrubRailRef}
              className="absolute top-[22px] right-[10%] left-[10%] h-[2px] bg-white/35 will-change-transform"
              aria-hidden="true"
            />
            {/* Active interactive rail fill tied to selected step */}
            <motion.div
              initial={false}
              animate={{ scaleX: activeIndex / (WORKFLOW_STEPS.length - 1) }}
              transition={{ duration: 0.42, ease: EASE_MOTION }}
              style={{ transformOrigin: 'left center' }}
              className="absolute top-[22px] right-[10%] left-[10%] h-[2px] bg-[#B92142]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-5 gap-4">
              {WORKFLOW_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex
                const isPast = idx < activeIndex
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="wf-step-node group relative flex flex-col items-center rounded-[4px] py-1 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B92142]"
                  >
                    <motion.div
                      animate={{
                        scale: isActive ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.28, ease: EASE_MOTION }}
                      className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 font-mono text-[12px] font-bold transition-colors ${
                        isActive
                          ? 'border-[#B92142] bg-[#B92142] text-white shadow-[0_0_0_6px_rgba(185,33,66,0.2)]'
                          : isPast
                            ? 'border-[#B92142] bg-[#0B172B] text-white group-focus-visible:border-white'
                            : 'border-white/30 bg-[#14294B] text-white/75 group-hover:border-white/70 group-hover:text-white group-focus-visible:border-white/80 group-focus-visible:text-white'
                      }`}
                    >
                      {isPast ? <Check className="h-4 w-4 text-[#B92142]" /> : step.step}
                    </motion.div>

                    <span
                      className={`mt-5 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                        isActive
                          ? 'text-[#B92142]'
                          : 'text-white/45 group-hover:text-white/75 group-focus-visible:text-white/85'
                      }`}
                    >
                      {step.shortLabel}
                    </span>
                    <span
                      className={`mt-1.5 text-[15px] font-bold tracking-[-0.015em] transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-white/75 group-hover:text-white group-focus-visible:text-white'
                      }`}
                    >
                      {step.title}
                    </span>
                    <span
                      className={`mt-4 h-[2px] w-12 transition-opacity duration-250 ${
                        isActive ? 'bg-[#B92142] opacity-100' : 'bg-white/0 opacity-0'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Interactive Detail Panel */}
          <div className="mt-8 overflow-hidden rounded-[6px] border border-white/14 bg-[#0B172B]/80">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.step}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={TRANSITION_PANEL}
                className="grid grid-cols-12 gap-8 p-9"
              >
                <div className="col-span-7 pr-4">
                  <div className="flex items-center gap-3">
                    <span className="rounded-[3px] bg-[#B92142] px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.1em] text-white uppercase">
                      Step {activeStep.step}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.12em] text-white/55 uppercase">
                      {activeStep.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[28px] font-bold tracking-[-0.025em] text-white">
                    {activeStep.title}
                  </h3>
                  <p className="mt-3 max-w-[580px] text-[15.5px] leading-[1.7] text-white/75">
                    {activeStep.summary}
                  </p>
                  <div className="mt-6 flex items-center gap-2.5 font-mono text-[11px] text-[#F7F2EB]/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B92142]" />
                    <span>{activeStep.note}</span>
                  </div>
                </div>

                <div className="col-span-5 flex flex-col justify-between border-l border-white/12 pl-8">
                  <div>
                    <div className="font-mono text-[10.5px] tracking-[0.15em] text-white/50 uppercase">
                      Key Outputs
                    </div>
                    <ul className="mt-4 space-y-3">
                      {activeStep.outputs.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[14px] text-white/88">
                          <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#B92142]/60 bg-[#B92142]/20 text-[#F7F2EB]">
                            <Check className="h-2.5 w-2.5" strokeWidth={2.6} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-[11px] text-white/45 tabular-nums">
                      {activeIndex + 1} / {WORKFLOW_STEPS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => (prev + 1) % WORKFLOW_STEPS.length)}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-white uppercase transition-colors hover:text-[#B92142]"
                    >
                      <span>
                        {activeIndex < WORKFLOW_STEPS.length - 1 ? 'Next Stage' : 'Restart Tour'}
                      </span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="wf-mobile-timeline relative mt-12 space-y-6 lg:hidden">
          {/* Base vertical rail track */}
          <div
            className="absolute top-5 bottom-5 left-[21px] w-[2px] bg-white/12"
            aria-hidden="true"
          />
          {/* Scroll-scrubbed vertical rail progress */}
          <div
            ref={mobileRailRef}
            className="absolute top-5 bottom-5 left-[21px] w-[2px] bg-[#B92142]/80 will-change-transform"
            aria-hidden="true"
          />

          {WORKFLOW_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex
            return (
              <div key={step.step} className="wf-mobile-node relative pl-14">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className="w-full rounded-[6px] border border-white/12 bg-[#0B172B]/75 p-5 text-left transition-colors hover:border-white/30 focus-visible:border-[#B92142] focus-visible:outline-none"
                >
                  <div
                    className={`absolute top-5 left-0 flex h-11 w-11 items-center justify-center rounded-full border-2 font-mono text-[12px] font-bold ${
                      isActive
                        ? 'border-[#B92142] bg-[#B92142] text-white'
                        : 'border-white/30 bg-[#14294B] text-white/80'
                    }`}
                  >
                    {step.step}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[#B92142] uppercase">
                    {step.shortLabel}
                  </div>
                  <h3 className="mt-1 text-[18px] font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-white/75">{step.summary}</p>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="mt-4 space-y-2 overflow-hidden border-t border-white/10 pt-3"
                      >
                        {step.outputs.map((out) => (
                          <li
                            key={out}
                            className="flex items-center gap-2.5 text-[12.5px] text-white/85"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B92142]" />
                            <span>{out}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
