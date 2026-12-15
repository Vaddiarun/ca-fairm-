import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Vision from './components/Vision'
import WhatWeDo from './components/WhatWeDo'
import Work from './components/Work'
import Briefs from './components/Briefs'
import SkillPool from './components/SkillPool'
import BusinessServices from './components/BusinessServices'
import Approach from './components/Approach'
import Company from './components/Company'
import Partners from './components/Partners'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Robot from './components/Robot'
import Intro from './components/Intro'
import { useEffect } from 'react'

const TITLE = 'JSK Associates Consulting | Software, AI Agents & Automation – Hyderabad'

export default function JskHome() {
  useEffect(() => { document.title = TITLE }, [])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Vision />
        <WhatWeDo />
        <Work />
        <Briefs />
        <SkillPool />
        <BusinessServices />
        <Approach />
        <Partners />
        <Company />
        <Contact />
      </main>
      <Footer />
      <Robot />
      <Intro />
    </>
  )
}
