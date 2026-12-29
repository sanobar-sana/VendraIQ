import React, { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  FileSearch,
  ShieldCheck,
  BarChart3,
  GitCompareArrows,
  UserCheck,
  ArrowUpRight,
} from 'lucide-react'
import { FEATURES } from '../data/vendraData'
import { DUR_BASE, DUR_SLOW, EASE_GSAP, EASE_MOTION, SCROLL_START } from '../utils/motion'

gsap.registerPlugin(ScrollTrigger)

const ICON_MAP = {
  FileSearch,
  ShieldCheck,
  BarChart3,
  GitCompareArrows,
  UserCheck,
}

export function WhyVendraIQSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.why-header', {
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

        // Architectural hairline divider draws cleanly left-to-right
        gsap.from('.why-divider-rule', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: DUR_SLOW,
          delay: 0.08,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: SCROLL_START,
            once: true,
          },
        })

        // Staggered card entrances (zero transform conflict with Motion hover)
        gsap.from('.feature-card-shell', {
          y: 20,
          opacity: 0,
          duration: DUR_BASE,
          stagger: 0.075,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: '.feature-grid',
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
      id="platform"
      ref={sectionRef}
      className="relative border-b border-[#D8CFC1] bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="why-header relative flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
          <span
            className="why-divider-rule pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-[#EFE8DD]"
            aria-hidden="true"
          />
          <div className="max-w-[720px]">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#B92142]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#B92142] uppercase">
                02 / Why VendraIQ
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.06] font-extrabold tracking-[-0.032em] text-[#14294B]">
              Built for Engineering Rigor,{' '}
              <span className="font-bold text-[#526075]">Not Just Speed.</span>
            </h2>
          </div>

          <p className="max-w-[390px] text-[15px] leading-[1.68] text-[#526075]">
            Five coordinated platform pillars designed to convert scattered supplier quotes into
            verified, defensible railway procurement decisions.
          </p>
        </div>

        {/* Architectural Feature Grid — 3 top, 2 wide bottom */}
        <div className="feature-grid mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {FEATURES.map((feature, idx) => {
            const Icon = ICON_MAP[feature.icon]
            const isWide = idx >= 3
            return (
              <div
                key={feature.id}
                className={`feature-card-shell ${
                  isWide ? 'lg:col-span-3' : 'lg:col-span-2'
                } ${idx === 4 ? 'md:col-span-2 lg:col-span-3' : ''}`}
              >
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.24, ease: EASE_MOTION }}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[6px] border border-[#E2DACD] bg-[#F7F2EB]/65 p-7 transition-[background-color,border-color,box-shadow] duration-250 hover:border-[#14294B]/38 hover:bg-white hover:shadow-[0_18px_44px_-28px_rgba(20,41,75,0.22)] ${
                    isWide ? 'lg:p-8' : ''
                  }`}
                >
                  {/* Hover top accent bar */}
                  <span
                    className="absolute top-0 right-0 left-0 h-[3px] origin-left scale-x-0 bg-[#B92142] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-[5px] border border-[#14294B]/12 bg-white text-[#14294B] transition-colors duration-300 group-hover:border-[#B92142] group-hover:bg-[#B92142] group-hover:text-white">
                        <Icon
                          className="h-5 w-5 transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3"
                          strokeWidth={1.9}
                        />
                      </div>
                      <span className="font-mono text-[12px] font-medium tracking-[0.12em] text-[#8A97AB] transition-colors duration-300 group-hover:text-[#B92142]">
                        {feature.index}
                      </span>
                    </div>

                    <div className="mt-7 font-mono text-[10.5px] tracking-[0.14em] text-[#B92142] uppercase">
                      {feature.subtitle}
                    </div>
                    <h3 className="mt-2 font-display text-[21px] leading-[1.24] font-bold tracking-[-0.02em] text-[#14294B]">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.68] text-[#526075]">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#E2DACD] pt-4">
                    <span className="text-[12.5px] font-medium text-[#14294B]/85">
                      {feature.detail}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8A97AB] transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B92142]" />
                  </div>
                </motion.article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
