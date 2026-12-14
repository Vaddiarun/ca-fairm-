import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Vision from './components/Vision'
import Capabilities from './components/Capabilities'
import Work from './components/Work'
import Briefs from './components/Briefs'
import SkillPool from './components/SkillPool'
import Approach from './components/Approach'
import Company from './components/Company'
import Partners from './components/Partners'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Robot from './components/Robot'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Vision />
        <Capabilities />
        <Work />
        <Briefs />
        <SkillPool />
        <Approach />
        <Partners />
        <Company />
        <Contact />
      </main>
      <Footer />
      <Robot />
    </>
  )
}
