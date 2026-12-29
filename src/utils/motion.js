// Shared industrial-precision motion grammar for VendraIQ
// Matches weighted mechanical deceleration across both GSAP and Motion.

export const EASE_GSAP = 'power3.out'
export const EASE_MOTION = [0.22, 1, 0.36, 1]

export const DUR_FAST = 0.24
export const DUR_BASE = 0.56
export const DUR_SLOW = 0.78

export const SCROLL_START = 'top 88%'

export const TRANSITION_UI = {
  duration: DUR_FAST,
  ease: EASE_MOTION,
}

export const TRANSITION_PANEL = {
  duration: 0.3,
  ease: EASE_MOTION,
}
