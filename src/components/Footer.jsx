import React from 'react'
import { ArrowUp } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { NAV_LINKS } from '../data/vendraData'

export function Footer() {
  const scrollTo = (e, href) => {
    e.preventDefault()
    const el = document.getElementById(href.replace('#', ''))
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer
      id="about"
      className="border-t border-white/10 bg-[#0B172B] text-white"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandMark light size="lg" showTag />
            <p className="mt-5 max-w-[390px] text-[14.5px] leading-[1.7] text-white/65">
              AI-assisted procurement intelligence platform for rail manufacturing. Transforms
              supplier quotations into rule-validated, explainable, and human-approved decisions.
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-[4px] border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono text-[10.5px] tracking-[0.12em] text-white/75 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B92142]" />
              <span>Hackathon Concept &amp; Prototype Showcase</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 md:col-start-7">
            <div className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-white/45 uppercase">
              Navigation
            </div>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-[14px] text-white/72 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Event & Team Column */}
          <div className="md:col-span-3">
            <div className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-white/45 uppercase">
              Presented At
            </div>
            <div className="mt-5 space-y-3.5">
              <div>
                <div className="font-display text-[17px] font-bold tracking-[-0.015em] text-white">
                  KSHITIJ 2027
                </div>
                <div className="text-[13.5px] text-white/65">IIT Kharagpur</div>
              </div>
              <div className="border-t border-white/10 pt-3.5">
                <div className="font-mono text-[10px] tracking-[0.14em] text-white/45 uppercase">
                  Team
                </div>
                <div className="mt-1 flex items-center gap-2 text-[15px] font-semibold text-white">
                  <span className="h-2 w-2 rounded-full bg-[#B92142]" />
                  <span>TechTriad</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Illustrative Note Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-mono text-[10.5px] tracking-[0.06em] text-white/50">
              Supplier pricing, dimensional tolerances, and ranking scores shown are illustrative
              demo data from the project presentation—not real-world vendor records.
            </p>
            <p className="text-[12.5px] text-white/45">
              © 2027 VendraIQ · TechTriad · KSHITIJ 2027 | IIT Kharagpur
            </p>
          </div>

          <a
            href="#home"
            onClick={(e) => scrollTo(e, '#home')}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-white/15 text-white/70 transition-colors hover:border-[#B92142] hover:bg-[#B92142] hover:text-white"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
