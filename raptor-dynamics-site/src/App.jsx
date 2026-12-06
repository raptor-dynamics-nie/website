
import { lazy, Suspense, useEffect, useState } from 'react'
import Lenis from 'lenis'
import './index.css'
import GlobalBackground from './components/GlobalBackground'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import SkeletonSection from './components/SkeletonSection'
import InaugurationScreen from './components/InaugurationScreen'
import { AnimatePresence } from 'framer-motion'

// Lazy-load sections below the hero
const AboutSection = lazy(() => import('./components/AboutSection'))
const DomainsSection = lazy(() => import('./components/DomainsSection'))
const EventsSection = lazy(() => import('./components/EventsSection'))
const MissionSection = lazy(() => import('./components/MissionSection'))
const TeamSection = lazy(() => import('./components/TeamSection'))
const ContactSection = lazy(() => import('./components/ContactSection'))
const GallerySection = lazy(() => import('./components/GallerySection'))
const Footer = lazy(() => import('./components/Footer'))

// Fallback displayed while a section loads
function SectionFallback() {
  return <SkeletonSection />
}

export default function App() {
  const [hasLaunched, setHasLaunched] = useState(false)

  // Initialize Lenis smooth scrolling after the inauguration screen
  useEffect(() => {
    if (!hasLaunched) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    })

    // Allow Navbar to access Lenis
    window.__lenis = lenis

    let rafId

    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()

      if (window.__lenis === lenis) {
        window.__lenis = null
      }
    }
  }, [hasLaunched])

  // Prevent scrolling until the site launches
  useEffect(() => {
    if (!hasLaunched) {
      document.body.style.overflow = 'hidden'
      window.scrollTo(0, 0)
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [hasLaunched])

  return (
    <div className="relative">
      <AnimatePresence>
        {!hasLaunched && (
          <InaugurationScreen onLaunch={() => setHasLaunched(true)} />
        )}
      </AnimatePresence>

      {/* Global animated background */}
      <GlobalBackground />

      {/* Navigation */}
      <Navbar />

      <main>
        {/* Main hero section */}
        <HeroSection />

        {/* Remaining page sections */}
        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <DomainsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <EventsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <MissionSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <TeamSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <GallerySection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ContactSection />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  )
}
