import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowRight,
  ClipboardList,
  FileBadge,
  FileSpreadsheet,
  ScanText,
  SlidersHorizontal,
  TerminalSquare,
  UserCheck,
} from 'lucide-react'
import { ARCHITECTURE_STAGES } from '../data/vendraData'
import { DUR_BASE, EASE_GSAP, EASE_MOTION, SCROLL_START, TRANSITION_UI } from '../utils/motion'

gsap.registerPlugin(ScrollTrigger)

const ICON_MAP = {
  ClipboardList,
  FileSpreadsheet,
  ScanText,
  TerminalSquare,
  SlidersHorizontal,
  UserCheck,
  FileBadge,
}

const TYPE_STYLE = {
  Input: 'border-white/25 text-white/80',
  Structuring: 'border-white/25 text-white/80',
  'AI Layer': 'border-[#B92142]/60 bg-[#B92142]/18 text-[#FFD2DC]',
  Deterministic: 'border-[#7FA6E0]/55 bg-[#7FA6E0]/15 text-[#DCEBFF]',
  Scoring: 'border-white/25 text-white/85',
  Governance: 'border-[#B92142]/60 bg-[#B92142]/18 text-[#FFD2DC]',
  Output: 'border-white/30 bg-white/10 text-white',
}

export function ArchitectureSection() {
  const sectionRef = useRef(null)
  const [selectedId, setSelectedId] = useState('checker')

  const selectedStage =
    ARCHITECTURE_STAGES.find((s) => s.id === selectedId) || ARCHITECTURE_STAGES[0]

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.arch-header', {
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

        gsap.from('.arch-node', {
          y: 16,
          opacity: 0,
          duration: DUR_BASE,
          stagger: 0.065,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.arch-pipeline',
            start: SCROLL_START,
            once: true,
          },
        })

        gsap.from('.arch-console', {
          y: 14,
          opacity: 0,
          duration: DUR_BASE,
          delay: 0.14,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.arch-console',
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
      id="technology"
      ref={sectionRef}
      className="bg-cad-dark relative overflow-hidden bg-[#0B172B] py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="arch-header flex flex-col justify-between gap-6 border-b border-white/12 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-[740px]">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#B92142]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#F7F2EB]/75 uppercase">
                06 / Technology &amp; Architecture
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.06] font-extrabold tracking-[-0.032em] text-white">
              Hybrid AI + Deterministic{' '}
              <span className="text-[#B92142]">Pipeline.</span>
            </h2>
          </div>

          <p className="max-w-[400px] text-[15px] leading-[1.68] text-white/70">
            AI excels at reading messy quotations. Python rules excel at enforcing engineering
            tolerances. Click any stage below to inspect its architectural role.
          </p>
        </div>

        {/* Interactive Legend */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10.5px] tracking-[0.12em] uppercase">
          <span className="flex items-center gap-2 text-white/65">
            <span className="h-2 w-2 rounded-full bg-[#B92142]" />
            AI / Governance Gate
          </span>
          <span className="flex items-center gap-2 text-white/65">
            <span className="h-2 w-2 rounded-full bg-[#7FA6E0]" />
            Deterministic Python Engine
          </span>
          <span className="flex items-center gap-2 text-white/65">
            <span className="h-2 w-2 rounded-full bg-white/60" />
            Structured Data Flow
          </span>
        </div>

        {/* Enterprise Pipeline Diagram */}
        <div className="arch-pipeline relative mt-8">
          {/* Desktop 7-stage horizontal flow */}
          <div className="relative hidden xl:block">
            {/* Animated rail line centered with node arrows */}
            <div
              className="pointer-events-none absolute top-1/2 right-[3%] left-[3%] h-[2px] -translate-y-1/2 overflow-hidden bg-white/12"
              aria-hidden="true"
            >
              <motion.div
                animate={{ x: ['-100%', '400%'] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="h-full w-1/4 bg-gradient-to-r from-transparent via-[#B92142]/70 to-transparent"
              />
            </div>

            <div className="grid grid-cols-7 items-stretch gap-3.5">
              {ARCHITECTURE_STAGES.map((stage, idx) => {
                const Icon = ICON_MAP[stage.icon]
                const isSelected = stage.id === selectedId
                return (
                  <div key={stage.id} className="arch-node relative flex items-center">
                    <motion.button
                      type="button"
                      onClick={() => setSelectedId(stage.id)}
                      whileHover={{ y: -3 }}
                      transition={TRANSITION_UI}
                      className={`group relative z-10 flex h-full w-full flex-col items-start rounded-[6px] border p-3.5 text-left transition-colors duration-250 focus-visible:border-[#B92142] focus-visible:bg-[#14294B] focus-visible:ring-2 focus-visible:ring-[#B92142]/50 focus-visible:outline-none ${
                        isSelected
                          ? 'border-[#B92142] bg-[#14294B]'
                          : 'border-white/14 bg-[#11223E]/90 hover:border-white/35 hover:bg-[#14294B]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="arch-active-bar"
                          transition={{ duration: 0.26, ease: EASE_MOTION }}
                          className="absolute top-0 right-0 left-0 h-[2px] rounded-t-[6px] bg-[#B92142]"
                          aria-hidden="true"
                        />
                      )}
                      <div className="flex w-full items-center justify-between">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-[4px] border transition-colors ${
                            isSelected
                              ? 'border-[#B92142] bg-[#B92142] text-white'
                              : 'border-white/15 bg-[#0B172B] text-white/80 group-hover:text-white'
                          }`}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.9} />
                        </div>
                        <span className="font-mono text-[10px] text-white/45">
                          {stage.index}
                        </span>
                      </div>

                      <div className="mt-4 font-display text-[13.5px] leading-[1.28] font-bold text-white">
                        {stage.title}
                      </div>
                      <div className="mt-1 font-mono text-[9.5px] tracking-[0.06em] text-white/55">
                        {stage.role}
                      </div>
                      <span
                        className={`mt-3 rounded-[2px] border px-1.5 py-0.5 font-mono text-[8.5px] tracking-[0.08em] uppercase ${
                          TYPE_STYLE[stage.type]
                        }`}
                      >
                        {stage.type}
                      </span>
                    </motion.button>

                    {idx < ARCHITECTURE_STAGES.length - 1 && (
                      <ArrowRight
                        className="pointer-events-none absolute top-1/2 -right-[14px] z-20 h-3.5 w-3.5 -translate-y-1/2 text-[#B92142]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Tablet / Mobile Vertical-Responsive Pipeline */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:hidden">
            {ARCHITECTURE_STAGES.map((stage, idx) => {
              const Icon = ICON_MAP[stage.icon]
              const isSelected = stage.id === selectedId
              return (
                <div
                  key={stage.id}
                  className={`arch-node relative flex flex-col ${
                    idx === ARCHITECTURE_STAGES.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(stage.id)}
                    className={`flex items-start gap-4 rounded-[6px] border p-4 text-left transition-colors focus-visible:border-[#B92142] focus-visible:bg-[#14294B] focus-visible:outline-none ${
                      isSelected
                        ? 'border-[#B92142] bg-[#14294B]'
                        : 'border-white/14 bg-[#11223E]/85 hover:border-white/30'
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border ${
                        isSelected
                          ? 'border-[#B92142] bg-[#B92142] text-white'
                          : 'border-white/15 bg-[#0B172B] text-white/85'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-white/50">
                          Stage {stage.index}
                        </span>
                        <span
                          className={`rounded-[2px] border px-1.5 py-0.5 font-mono text-[8.5px] uppercase ${
                            TYPE_STYLE[stage.type]
                          }`}
                        >
                          {stage.type}
                        </span>
                      </div>
                      <div className="mt-1 font-display text-[15.5px] font-bold text-white">
                        {stage.title}
                      </div>
                      <p className="mt-1 text-[12.5px] leading-[1.55] text-white/65">
                        {stage.description}
                      </p>
                    </div>
                  </button>
                  {idx < ARCHITECTURE_STAGES.length - 1 && (
                    <div className="flex justify-center py-1 sm:hidden" aria-hidden="true">
                      <ArrowDown className="h-3.5 w-3.5 text-[#B92142]" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Selected Stage Inspection Console */}
          <div className="arch-console mt-7 overflow-hidden rounded-[6px] border border-white/14 bg-[#14294B]/65 p-6 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedStage.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col justify-between gap-6 md:flex-row md:items-center"
              >
                <div className="max-w-[740px]">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#B92142] uppercase">
                      Stage {selectedStage.index} / 07
                    </span>
                    <span className="text-white/25">|</span>
                    <span
                      className={`rounded-[2px] border px-2 py-0.5 font-mono text-[9.5px] uppercase ${
                        TYPE_STYLE[selectedStage.type]
                      }`}
                    >
                      {selectedStage.type}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[25px]">
                    {selectedStage.title} —{' '}
                    <span className="font-normal text-white/70">{selectedStage.role}</span>
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.68] text-white/78">
                    {selectedStage.description}
                  </p>
                </div>

                <div className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-white/50">
                  <div className="rounded-[4px] border border-white/12 bg-[#0B172B]/80 px-4 py-3">
                    <div className="text-[9.5px] text-white/40 uppercase">System Status</div>
                    <div className="mt-1 flex items-center gap-2 text-white/85">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B92142]" />
                      <span>Proposed Architecture</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
