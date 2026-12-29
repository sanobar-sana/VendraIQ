import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { NAV_LINKS } from '../data/vendraData'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80
      if (nearBottom) {
        setActiveHref('#about')
        return
      }

      const sections = NAV_LINKS.map((l) => l.href.replace('#', ''))
      let current = '#home'
      for (const id of sections) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 140) current = `#${id}`
      }
      setActiveHref(current)
    }

    onScroll()
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#0B172B]/92 backdrop-blur-md shadow-[0_8px_28px_rgba(0,0,0,0.2)]'
            : 'border-b border-white/10 bg-[#0B172B]/40 backdrop-blur-[2px]'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <a
            href="#home"
            onClick={(e) => scrollTo(e, '#home')}
            aria-label="VendraIQ Home"
            className="focus-visible:outline-offset-4"
          >
            <BrandMark light />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className={`relative px-4 py-2 text-[13.5px] font-medium tracking-[0.01em] transition-colors ${
                    isActive ? 'text-white' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rail"
                      className="absolute right-4 bottom-0.5 left-4 h-[2px] bg-[#B92142]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </a>
              )
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <motion.a
              href="#platform"
              onClick={(e) => scrollTo(e, '#platform')}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-[4px] border border-[#B92142]/80 bg-[#B92142] px-4 py-2.5 text-[13px] font-semibold tracking-[0.01em] text-white transition-colors hover:bg-[#9E1B37]"
            >
              <span>Explore Platform</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-white/20 text-white lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-x-0 top-[72px] z-40 border-b border-white/15 bg-[#0B172B] px-6 py-6 shadow-2xl lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-white/10" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className={`flex items-center justify-between py-3.5 text-base font-medium ${
                    activeHref === link.href ? 'text-white' : 'text-white/75'
                  }`}
                >
                  <span>{link.label}</span>
                  {activeHref === link.href && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B92142]" />
                  )}
                </a>
              ))}
            </nav>
            <a
              href="#platform"
              onClick={(e) => scrollTo(e, '#platform')}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#B92142] px-5 py-3 text-sm font-semibold text-white"
            >
              <span>Explore Platform</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
