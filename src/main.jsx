import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import {
  About, Contact, DestinationSection, Faq, FloatingWhatsApp, Footer, Gallery, Hero, Modal, Navigation,
  Packages, Services, Statistics, Team, Testimonials, WhyChooseUs, Ziyarat,
} from './components'
import { gallery } from './content'
import './styles.css'

function App() {
  const [inquiry, setInquiry] = useState(null)
  const [modal, setModal] = useState(null)

  function plan(details = {}) {
    setInquiry(details)
    setModal(null)
    requestAnimationFrame(() => {
      const heading = document.querySelector('#contact h2')
      heading?.setAttribute('tabindex', '-1')
      heading?.focus({ preventScroll: true })
      document.getElementById('contact')?.scrollIntoView()
    })
  }

  const moveGallery = (amount) => setModal(current => ({
    ...current, index: (current.index + amount + gallery.length) % gallery.length,
  }))

  return <MotionConfig reducedMotion="user">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Navigation onPlan={plan} />
    <main id="main-content" tabIndex="-1">
      <Hero onPlan={plan} />
      <Statistics />
      <About />
      <Services onExplore={setModal} />
      <Packages onPlan={plan} />
      <DestinationSection onExplore={setModal} />
      <DestinationSection isDomestic onPlan={plan} />
      <Ziyarat onExplore={setModal} onPlan={plan} />
      <WhyChooseUs />
      <Team />
      <Testimonials />
      <Gallery onOpen={index => setModal({ mode: 'gallery', index })} />
      <Faq />
      <Contact inquiry={inquiry} />
    </main>
    <Footer onPlan={plan} />
    <FloatingWhatsApp />
    <Modal content={modal} close={() => setModal(null)} updateGallery={moveGallery} onPlan={plan} />
  </MotionConfig>
}

createRoot(document.getElementById('root')).render(<App />)
