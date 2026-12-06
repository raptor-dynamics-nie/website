
import { motion, AnimatePresence } from 'framer-motion'
import { createPortal } from 'react-dom'
import ScrollReveal from './ScrollReveal'

import { useState, useRef, useEffect, useCallback } from 'react'

const galleryRow1 = [
  { id: 1, src: `${import.meta.env.BASE_URL}gallery/gallery-img-2.jpeg`, alt: 'Inauguration Day' },
  { id: 2, src: `${import.meta.env.BASE_URL}gallery/gallery-img-1.jpeg`, alt: 'Inauguration Day' },
  { id: 3, src: `${import.meta.env.BASE_URL}gallery/gallery-img-3.jpeg`, alt: 'Inauguration Day' },
  { id: 4, src: `${import.meta.env.BASE_URL}gallery/gallery-img-4.jpeg`, alt: 'Inauguration Day' },
  { id: 5, src: `${import.meta.env.BASE_URL}gallery/orientation.jpeg`, alt: 'Orientation' },
  { id: 6, src: `${import.meta.env.BASE_URL}gallery/orientation1.jpeg`, alt: 'Orientation' },
  { id: 7, src: `${import.meta.env.BASE_URL}gallery/orientation2.jpeg`, alt: 'Orientation' },
  { id: 8, src: `${import.meta.env.BASE_URL}gallery/orientation%20test.jpeg`, alt: 'Orientation' },
  { id: 9, src: `${import.meta.env.BASE_URL}gallery/orientation%20test2.jpeg`, alt: 'Orientation' },
  { id: 10, src: `${import.meta.env.BASE_URL}gallery/drone%20workshop.jpeg`, alt: 'Drone Workshop' },
  { id: 11, src: `${import.meta.env.BASE_URL}gallery/drone%20workshop2.jpeg`, alt: 'Drone Workshop' },
  { id: 12, src: `${import.meta.env.BASE_URL}gallery/cad%20workshop.jpeg`, alt: 'CAD Workshop' },
]

const galleryRow2 = [
  { id: 5, src: `${import.meta.env.BASE_URL}gallery/gallery-img-5.jpeg`, alt: 'Drones' },
  { id: 6, src: `${import.meta.env.BASE_URL}gallery/gallery-img-6.jpeg`, alt: 'Drones' },
  { id: 7, src: `${import.meta.env.BASE_URL}gallery/gallery-img-7.jpeg`, alt: 'Drones' },
  { id: 8, src: `${import.meta.env.BASE_URL}gallery/gallery-img-8.jpeg`, alt: 'Drones' },
]

// Gallery horizontal scrolling row
function GalleryRow({ items, startIndex, onImageClick }) {
  const carouselRef = useRef(null)
  const requestRef = useRef(null)
  const velocityRef = useRef(0)

  const panScroll = useCallback(() => {
    if (carouselRef.current && velocityRef.current !== 0) {
      carouselRef.current.scrollLeft += velocityRef.current
    }

    requestRef.current = requestAnimationFrame(panScroll)
  }, [])

  useEffect(() => {
    requestRef.current = requestAnimationFrame(panScroll)

    return () => {
      if (requestRef.current !== null) {
        cancelAnimationFrame(requestRef.current)
      }
    }
  }, [panScroll])

  const handleMouseMove = useCallback((e) => {
    if (!carouselRef.current) return

    const rect = carouselRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const ratio = x / rect.width

    const threshold = 0.25
    const maxSpeed = 15

    if (ratio < threshold) {
      velocityRef.current = -((threshold - ratio) / threshold) * maxSpeed
    } else if (ratio > 1 - threshold) {
      velocityRef.current = ((ratio - (1 - threshold)) / threshold) * maxSpeed
    } else {
      velocityRef.current = 0
    }
  }, [])

  const handleMouseLeave = useCallback(() => {
    velocityRef.current = 0
  }, [])

  const handleWheel = useCallback((e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault()

      if (carouselRef.current) {
        carouselRef.current.scrollBy({
          left: e.deltaX,
          behavior: 'smooth',
        })
      }
    }
  }, [])

  return (
    <div
      ref={carouselRef}
      className="overflow-x-auto hide-scrollbar pb-4 -mx-6 px-6 md:mx-0 md:px-0"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onWheel={handleWheel}
      style={{ touchAction: 'pan-x' }}
    >
      <div
        className="flex h-[350px] lg:h-[400px] gap-3 w-[250%] sm:w-[175%] md:w-[150%] lg:w-[125%] min-w-[900px]"
      >
        {items.map((item, index) => (
          <AccordionItem
            key={item.id}
            item={item}
            index={startIndex + index}
            onImageClick={onImageClick}
          />
        ))}
      </div>
    </div>
  )
}

// Individual gallery image
function AccordionItem({ item, index, onImageClick }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="relative overflow-hidden rounded-xl bg-white/5 border border-white/10 cursor-pointer group origin-center h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onImageClick(item)}
      animate={{ flex: isHovered ? 3.5 : 1 }}
      transition={{ type: 'spring', bounce: 0.15, duration: 0.7 }}
    >
      <motion.img
        src={item.src}
        alt={item.alt}
        className="absolute inset-0 w-full h-full object-cover origin-center"
        animate={{
          scale: isHovered ? 1.05 : 1,
          filter: isHovered ? 'brightness(1.05)' : 'brightness(0.5)',
        }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />

      {/* Target Box Overlay */}
      <div className="absolute inset-4 border border-[#e8ff00]/0 group-hover:border-[#e8ff00]/30 transition-colors duration-500 pointer-events-none mix-blend-overlay" />

      {/* Info Bar */}
      <motion.div
        className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent flex flex-col justify-end pointer-events-none"
        animate={{
          opacity: isHovered ? 1 : 0,
          y: isHovered ? 0 : 20,
        }}
        transition={{ duration: 0.3, delay: isHovered ? 0.1 : 0 }}
      >
        <p className="text-[#e8ff00] text-[10px] font-mono tracking-widest mb-1">
          ARCHIVE // 0{index + 1}
        </p>

        <p className="text-white font-medium text-lg tracking-widest uppercase">
          {item.alt}
        </p>
      </motion.div>

      {/* Vertical Label */}
      <motion.div
        className="absolute inset-0 flex items-end pb-8 pl-4 pointer-events-none"
        animate={{ opacity: isHovered ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <span className="text-white/30 font-mono text-xs tracking-[0.3em] uppercase -rotate-90 origin-bottom-left whitespace-nowrap">
          {item.alt}
        </span>
      </motion.div>
    </motion.div>
  )
}

// Main Gallery Section
export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null)

  // Close viewer using Escape key and prevent background scrolling
  useEffect(() => {
    if (!selectedImage) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedImage(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedImage])

  return (
    <>
      <section
        id="gallery"
        className="relative py-32 px-6 md:px-12 bg-[#050505] overflow-hidden"
      >

        {/* Background HUD elements */}
        <div className="absolute top-0 right-0 p-8 pointer-events-none opacity-20 hidden md:block">
          <div className="text-[#e8ff00] text-xs font-mono tracking-widest text-right">
            <p>SYS.GALLERY.MOD</p>
            <p>VISUAL_ARCHIVE // ACTIVE</p>
          </div>

          <div className="w-32 h-px bg-[#e8ff00] mt-2 ml-auto" />
        </div>

        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <ScrollReveal variant="slideLeft">
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-8 h-px"
                style={{ background: 'var(--color-accent)' }}
              />

              <span
                className="text-xs tracking-[0.25em] uppercase font-semibold"
                style={{ color: 'var(--color-accent)' }}
              >
                Visual Archive
              </span>
            </div>
          </ScrollReveal>

          {/* Gallery Title and Description */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">

            <ScrollReveal variant="fadeUp" delay={0.1}>
              <motion.h2
                className="font-display leading-[0.9] tracking-tight inline-block cursor-default origin-left"
                style={{
                  fontSize: 'clamp(3rem,8vw,7rem)',
                  color: 'var(--color-text)',
                }}
                whileHover={{ y: -6, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                THE<br />

                <span
                  style={{
                    WebkitTextStroke: '1px rgba(245,245,245,0.25)',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  GALLERY
                </span>
              </motion.h2>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.2} className="max-w-xs">
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'rgba(245,245,245,0.45)' }}
              >
                A curated collection of our flights, events, and milestones.
                Witness the evolution of Raptor Dynamics.
              </p>
            </ScrollReveal>

          </div>

          {/* Gallery Images */}
          <div className="mt-12 flex flex-col gap-6">

            <GalleryRow
              items={galleryRow1}
              startIndex={0}
              onImageClick={setSelectedImage}
            />

            <GalleryRow
              items={galleryRow2}
              startIndex={galleryRow1.length}
              onImageClick={setSelectedImage}
            />

          </div>
        </div>
      </section>

      {/* Full-screen Image Viewer */}
      {createPortal(
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 md:p-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              role="dialog"
              aria-modal="true"
              aria-label="Full-screen image viewer"
            >

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute top-5 right-5 md:top-8 md:right-8 z-20 w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/10 text-white text-3xl hover:bg-[#e8ff00] hover:text-black transition-colors"
                aria-label="Close image viewer"
              >
                ×
              </button>

              {/* Full-size Image */}
              <motion.div
                className="relative flex flex-col items-center justify-center w-full h-full"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-[85vh] object-contain rounded-lg select-none"
                  draggable="false"
                />

                <p className="mt-5 text-[#e8ff00] text-xs tracking-[0.3em] uppercase font-mono">
                  {selectedImage.alt}
                </p>
              </motion.div>

            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}
