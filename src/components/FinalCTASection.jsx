import React, { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { DUR_BASE, DUR_SLOW, EASE_GSAP, SCROLL_START, TRANSITION_UI } from '../utils/motion'

gsap.registerPlugin(ScrollTrigger)

export function FinalCTASection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.cta-rail-rule', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: DUR_SLOW,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: SCROLL_START,
            once: true,
          },
        })

        gsap.from('.cta-line-inner', {
          yPercent: 108,
          duration: 0.68,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: SCROLL_START,
            once: true,
          },
        })

        gsap.from('.cta-reveal', {
          y: 16,
          opacity: 0,
          duration: DUR_BASE,
          stagger: 0.08,
          delay: 0.08,
          ease: EASE_GSAP,
          scrollTrigger: {
            trigger: sectionRef.current,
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

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#14294B] py-24 text-white sm:py-32"
    >
      {/* Clean geometric architectural steel rails motif (non-blob, restrained) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(247,242,235,0.12) 1px, transparent 1px)',
            backgroundSize: '120px 100%',
          }}
        />
        <div className="absolute -right-24 bottom-0 h-full w-[420px] -skew-x-12 border-l border-[#B92142]/35 bg-[#B92142]/[0.07]" />
        <div className="cta-rail-rule absolute top-0 right-0 left-0 h-[3px] bg-gradient-to-r from-[#B92142] via-[#B92142]/60 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="cta-reveal mb-6 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#B92142]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#F7F2EB]/80 uppercase">
                Built for Safer Rail Supply Chains
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.03] font-extrabold tracking-[-0.036em] text-white">
              <span className="block overflow-hidden pb-1">
                <span className="cta-line-inner block">
                  Make Every Procurement Decision{' '}
                  <span className="text-[#B92142]">Count.</span>
                </span>
              </span>
            </h2>

            <p className="cta-reveal mt-6 max-w-[590px] text-[17.5px] leading-[1.68] text-white/78 sm:text-[19px]">
              Bring intelligence, transparency and engineering confidence to railway procurement.
            </p>
          </div>

          <div className="cta-reveal flex flex-col gap-3.5 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            <motion.button
              type="button"
              onClick={() => scrollTo('problem')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              transition={TRANSITION_UI}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#B92142] px-7 py-4 text-[15px] font-semibold text-white shadow-[0_16px_38px_-14px_rgba(185,33,66,0.75)] transition-colors hover:bg-[#9E1B37] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#14294B] focus-visible:outline-none sm:w-auto lg:w-full lg:max-w-[260px]"
            >
              <span>Explore VendraIQ</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollTo('technology')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              transition={TRANSITION_UI}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-[4px] border border-white/25 bg-white/5 px-7 py-3.5 text-[14px] font-medium text-white transition-colors hover:border-white/55 hover:bg-white/10 focus-visible:border-white/75 focus-visible:bg-white/12 focus-visible:outline-none sm:w-auto lg:w-full lg:max-w-[260px]"
            >
              <span>Review Architecture</span>
              <ArrowUpRight className="h-4 w-4 text-white/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
