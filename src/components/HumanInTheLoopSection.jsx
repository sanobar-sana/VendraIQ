import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AlertCircle, CheckCircle2, FileCheck2, History, Stamp } from 'lucide-react'
import { HUMAN_PILLARS } from '../data/vendraData'
import humanReviewImg from '../assets/human-review-ops.jpg'
import { DUR_BASE, DUR_SLOW, EASE_GSAP, EASE_MOTION, SCROLL_START } from '../utils/motion'

gsap.registerPlugin(ScrollTrigger)

const ICON_MAP = {
  FileCheck2,
  AlertCircle,
  History,
  Stamp,
}

const CHECKLIST = [
  'Spec tolerance (9.8–10.2 mm) verified via rule log',
  'Non-compliant bid (Vendor C · 9.0 mm) documented',
  'Missing commercial fields reviewed & flagged',
]

export function HumanInTheLoopSection() {
  const sectionRef = useRef(null)
  const opsImgRef = useRef(null)
  const [checkedItems, setCheckedItems] = useState([true, true, false])
  const allChecked = checkedItems.every(Boolean)

  const toggleItem = (idx) => {
    setCheckedItems((prev) => prev.map((v, i) => (i === idx ? !v : v)))
  }

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hitl-header', {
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

        // Distinct horizontal curtain clip-path reveal (solid opacity — zero flash)
        gsap.fromTo(
          '.hitl-photo-mask',
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: DUR_SLOW,
            ease: EASE_GSAP,
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: '.hitl-photo-mask',
              start: SCROLL_START,
              once: true,
            },
          }
        )

        // Subtle restrained scroll parallax on inner image
        gsap.fromTo(
          opsImgRef.current,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hitl-photo-mask',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          }
        )

        gsap.from('.hitl-checklist-card', {
          y: 16,
          opacity: 0,
          duration: DUR_BASE,
          delay: 0.08,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.hitl-checklist-card',
            start: SCROLL_START,
            once: true,
          },
        })

        gsap.from('.hitl-pillar-shell', {
          y: 18,
          opacity: 0,
          duration: DUR_BASE,
          stagger: 0.075,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.hitl-pillars-grid',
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
      id="governance"
      ref={sectionRef}
      className="relative border-b border-[#D8CFC1] bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="hitl-header max-w-[740px]">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#B92142]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#B92142] uppercase">
              05 / Human-in-the-Loop Governance
            </span>
          </div>
          <h2 className="font-display text-[clamp(2.15rem,4.2vw,3.5rem)] leading-[1.06] font-extrabold tracking-[-0.032em] text-[#14294B]">
            AI Recommends.{' '}
            <span className="text-[#B92142]">Humans Decide.</span>
          </h2>
          <p className="mt-5 max-w-[610px] text-[15.5px] leading-[1.7] text-[#526075]">
            Safety-critical railway procurement cannot run on autopilot. VendraIQ accelerates
            analysis and exposes every gap—while managers retain complete authority over final
            supplier selection.
          </p>
        </div>

        {/* Split Showcase */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Editorial Photo + Interactive Sign-Off Preview */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="hitl-photo-mask group relative overflow-hidden rounded-[6px] border border-[#D8CFC1] bg-[#0B172B]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  ref={opsImgRef}
                  src={humanReviewImg}
                  alt="Engineering leaders reviewing railway bogie technical drawings and procurement documentation overlooking an assembly hall"
                  className="h-full w-full object-cover object-center will-change-transform"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,23,43,0) 58%, rgba(11,23,43,0.82) 100%)',
                }}
              />
              <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between p-5 text-white">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-white/70 uppercase">
                    Decision Accountability
                  </span>
                  <p className="mt-1 text-[14.5px] font-semibold">
                    Engineering &amp; procurement sign-off on one traceable record.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Sign-Off Preview Widget */}
            <div className="hitl-checklist-card rounded-[6px] border border-[#D8CFC1] bg-[#F7F2EB] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8CFC1] pb-3.5">
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#14294B] uppercase">
                  Illustrative Manager Sign-Off Gate
                </span>
                <span
                  className={`rounded-[3px] px-2.5 py-1 font-mono text-[9.5px] font-bold tracking-[0.08em] uppercase transition-colors ${
                    allChecked
                      ? 'bg-[#14294B] text-white'
                      : 'border border-[#B92142]/35 bg-[#B92142]/10 text-[#B92142]'
                  }`}
                >
                  {allChecked ? 'Ready for Human Approval' : 'Awaiting Review'}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {CHECKLIST.map((item, idx) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(idx)}
                    className={`flex w-full items-center gap-3 rounded-[4px] border px-3.5 py-2.5 text-left text-[13.5px] transition-colors focus-visible:border-[#14294B] focus-visible:ring-2 focus-visible:ring-[#B92142]/45 focus-visible:outline-none ${
                      checkedItems[idx]
                        ? 'border-[#14294B]/20 bg-white text-[#14294B]'
                        : 'border-[#D8CFC1] bg-white/55 text-[#526075] hover:border-[#14294B]/40'
                    }`}
                  >
                    <motion.span
                      animate={{ scale: checkedItems[idx] ? [1, 1.15, 1] : 1 }}
                      transition={{ duration: 0.24, ease: 'easeOut' }}
                      className="inline-flex shrink-0"
                    >
                      <CheckCircle2
                        className={`h-4 w-4 transition-colors ${
                          checkedItems[idx] ? 'text-[#B92142]' : 'text-[#A0AEBF]'
                        }`}
                      />
                    </motion.span>
                    <span className={checkedItems[idx] ? 'font-medium' : ''}>{item}</span>
                  </button>
                ))}
              </div>
              <p className="mt-3 font-mono text-[10px] tracking-[0.06em] text-[#6E7C91] uppercase">
                Click items above to simulate manager verification before award.
              </p>
            </div>
          </div>

          {/* Right: 4 Governance Pillars */}
          <div className="hitl-pillars-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            {HUMAN_PILLARS.map((pillar, idx) => {
              const Icon = ICON_MAP[pillar.icon]
              return (
                <div key={pillar.title} className="hitl-pillar-shell h-full">
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.24, ease: EASE_MOTION }}
                    className="group flex h-full flex-col justify-between rounded-[6px] border border-[#E2DACD] bg-[#F7F2EB]/55 p-6 transition-[background-color,border-color,box-shadow] duration-250 hover:border-[#14294B]/35 hover:bg-white hover:shadow-[0_18px_40px_-26px_rgba(20,41,75,0.2)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-[5px] border border-[#14294B]/12 bg-white text-[#14294B] transition-colors duration-300 group-hover:border-[#14294B] group-hover:bg-[#14294B] group-hover:text-white">
                          <Icon
                            className="h-5 w-5 transition-transform duration-300 group-hover:scale-105"
                            strokeWidth={1.85}
                          />
                        </div>
                        <span className="font-mono text-[11px] text-[#8A97AB] transition-colors group-hover:text-[#B92142]">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-6 font-display text-[18px] leading-[1.28] font-bold tracking-[-0.018em] text-[#14294B]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.65] text-[#526075]">
                        {pillar.description}
                      </p>
                    </div>
                    <div
                      className="mt-6 h-[2px] w-10 origin-left bg-[#B92142]/70 transition-transform duration-300 group-hover:scale-x-125"
                      aria-hidden="true"
                    />
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
