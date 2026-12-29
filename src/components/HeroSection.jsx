import React, { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, ChevronDown } from 'lucide-react'
import heroFactoryImg from '../assets/hero-rail-factory.jpg'
import { EASE_GSAP, EASE_MOTION, DUR_BASE } from '../utils/motion'

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const heroImgRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Restrained initial settle on factory image (starts readable, never dark-flashes)
        gsap.fromTo(
          heroImgRef.current,
          { scale: 1.05, opacity: 0.9 },
          { scale: 1, opacity: 1, duration: 0.9, ease: EASE_GSAP, clearProps: 'transform,opacity' }
        )

        // Subtle scroll parallax on background wrapper
        gsap.to(bgRef.current, {
          yPercent: 12,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.35,
          },
        })

        // Gentle lift and subtle dim on hero typography while scrolling away
        gsap.to(contentRef.current, {
          y: -36,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.3,
          },
        })

        // Crisp, fast entrance — headline & CTAs immediately accessible within ~0.78s
        const tl = gsap.timeline({ defaults: { ease: EASE_GSAP } })
        tl.from('.hero-eyebrow-rule', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.38,
        }, 0.04)
          .from('.hero-eyebrow-text', { x: -8, opacity: 0, duration: 0.4 }, 0.08)
          .from('.hero-line-inner', { yPercent: 108, duration: 0.64, stagger: 0.08 }, 0.08)
          .from('.hero-subtitle', { y: 14, opacity: 0, duration: DUR_BASE }, 0.26)
          .from('.hero-cta-item', { y: 12, opacity: 0, duration: 0.46, stagger: 0.07 }, 0.34)
          .from('.hero-footer-strip', { y: 10, opacity: 0, duration: 0.46 }, 0.42)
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
      id="home"
      ref={sectionRef}
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-[#0B172B] pt-[72px] text-white"
    >
      {/* Background image with parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          ref={bgRef}
          className="absolute inset-0 -top-[4%] h-[112%] w-full will-change-transform"
        >
          <img
            ref={heroImgRef}
            src={heroFactoryImg}
            alt="Modern railway steel manufacturing plant with precision rail tracks and bogie assemblies"
            className="h-full w-full object-cover object-center"
          />
        </div>
        {/* Deep navy directional scrims for crisp editorial contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(11,23,43,0.96) 0%, rgba(16,33,61,0.90) 46%, rgba(20,41,75,0.46) 76%, rgba(11,23,43,0.68) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,23,43,0.55) 0%, rgba(11,23,43,0.12) 40%, rgba(11,23,43,0.88) 100%)',
          }}
        />
        {/* Subtle vertical engineering registration lines */}
        <div className="mx-auto hidden h-full max-w-[1320px] grid-cols-4 border-x border-white/[0.06] lg:grid">
          <div className="border-r border-white/[0.06]" />
          <div className="border-r border-white/[0.06]" />
          <div className="border-r border-white/[0.06]" />
        </div>
      </div>

      {/* Main editorial content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-16"
      >
        <div className="max-w-[780px]">
          <div className="hero-eyebrow mb-7 inline-flex items-center gap-3">
            <span className="hero-eyebrow-rule h-[2px] w-8 bg-[#B92142]" aria-hidden="true" />
            <span className="hero-eyebrow-text font-mono text-[11px] font-medium tracking-[0.2em] text-[#F7F2EB]/90 uppercase sm:text-[12px]">
              AI-Powered Procurement for Rail Manufacturing
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.8rem,6.5vw,5.65rem)] leading-[1.01] font-extrabold tracking-[-0.038em] text-white">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">
                <span className="text-[#B92142]">Smarter</span> Procurement.
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">
                Stronger <span className="text-[#F7F2EB]/95">Railways</span>
                <span className="text-[#B92142]">.</span>
              </span>
            </span>
          </h1>

          <p className="hero-subtitle mt-7 max-w-[590px] text-[17px] leading-[1.65] font-normal text-[#D6DCE6] sm:text-[19px]">
            AI-powered procurement intelligence that transforms supplier quotations into
            engineering-verified decisions.
          </p>

          <div className="hero-actions mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <motion.button
              type="button"
              onClick={() => scrollTo('platform')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.2, ease: EASE_MOTION }}
              className="hero-cta-item group inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#B92142] px-7 py-4 text-[14.5px] font-semibold tracking-[0.01em] text-white shadow-[0_14px_34px_-12px_rgba(185,33,66,0.7)] transition-colors hover:bg-[#9E1B37] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B172B] focus-visible:outline-none"
            >
              <span>Discover VendraIQ</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollTo('workflow')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.2, ease: EASE_MOTION }}
              className="hero-cta-item group inline-flex items-center justify-center gap-2.5 rounded-[4px] border border-white/25 bg-[#14294B]/45 px-7 py-4 text-[14.5px] font-medium text-white backdrop-blur-sm transition-colors hover:border-white/55 hover:bg-white/10 focus-visible:border-white/75 focus-visible:bg-white/12 focus-visible:outline-none"
            >
              <span>Explore How It Works</span>
              <ChevronDown className="h-4 w-4 text-white/75 transition-transform duration-200 group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Bottom editorial specification strip + scroll indicator */}
      <div className="hero-footer-strip relative z-10 border-t border-white/12 bg-[#0B172B]/55 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B92142]" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.14em] text-white/70 uppercase">
                Core Principle
              </span>
              <span className="text-[13px] font-medium text-white">
                The cheapest supplier isn&apos;t always the right supplier.
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollTo('problem')}
            className="group inline-flex items-center gap-3 self-start font-mono text-[11px] tracking-[0.18em] text-white/75 uppercase transition-colors hover:text-white sm:self-auto"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 3.5, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-[#B92142] group-hover:text-[#B92142] group-focus-visible:border-[#B92142] group-focus-visible:text-[#B92142]"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  )
}
