import React, { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ProblemSection } from './components/ProblemSection'
import { WhyVendraIQSection } from './components/WhyVendraIQSection'
import { WorkflowSection } from './components/WorkflowSection'
import { ExplainableIntelligenceSection } from './components/ExplainableIntelligenceSection'
import { HumanInTheLoopSection } from './components/HumanInTheLoopSection'
import { ArchitectureSection } from './components/ArchitectureSection'
import { FinalCTASection } from './components/FinalCTASection'
import { Footer } from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F2EB] text-[#14294B]">
        <Navbar />
        <main>
          <HeroSection />
          <ProblemSection />
          <WhyVendraIQSection />
          <WorkflowSection />
          <ExplainableIntelligenceSection />
          <HumanInTheLoopSection />
          <ArchitectureSection />
          <FinalCTASection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
