import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ResponsiveImage from './ResponsiveImage'
import { IMG } from '../lib/images'
import { WHATSAPP_URL } from '../lib/contact'
import { usePrefersReducedMotion } from '../lib/useReducedMotion'

const PROJECTS = [
  { id: IMG.palisadeWide, label: 'Durban North — Palisade Installation', height: 420 },
  { id: IMG.electric, label: 'Umhlanga — Electric Fence Upgrade', height: 260 },
  { id: IMG.wooden, label: 'Kloof — Garden Boundary Fencing', height: 340 },
  { id: IMG.clearvu, label: 'Westville — ClearVu Estate Perimeter', height: 300 },
  { id: IMG.boundaryWall, label: 'Berea — Precast Boundary Wall', height: 380 },
  { id: IMG.aerialEstate, label: 'Hillcrest — Full Estate Perimeter', height: 260 },
]

function GalleryTile({ item, index }: { item: (typeof PROJECTS)[number]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduced = usePrefersReducedMotion()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: reduced ? 0 : index * 0.1 }}
      className="gallery-item mb-4 break-inside-avoid"
      style={{ height: item.height }}
    >
      <ResponsiveImage id={item.id} alt={item.label} sizes="33vw" />
      <div className="gallery-overlay">
        <span className="font-heading text-lg font-bold uppercase text-white">{item.label}</span>
      </div>
    </motion.div>
  )
}

function GalleryTileMobile({ item, index }: { item: (typeof PROJECTS)[number]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduced = usePrefersReducedMotion()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: reduced ? 0 : index * 0.08 }}
      className="relative h-[200px] overflow-hidden"
    >
      <ResponsiveImage id={item.id} alt={item.label} className="h-full w-full object-cover" sizes="50vw" />
      <span
        className="absolute bottom-2 left-2 rounded-full px-3 py-1 font-heading text-[11px] font-bold uppercase"
        style={{ backgroundColor: 'var(--accent)', color: 'var(--bg)' }}
      >
        {item.label}
      </span>
    </motion.div>
  )
}

export default function Gallery() {
  return (
    <section id="projects" className="px-5 py-24 md:px-10 lg:px-16" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="section-label mb-3">Our Work</p>
          <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
            Built Across Durban and Surrounds
          </h2>
        </div>

        {/* Mobile: 2-column, equal heights, permanent labels */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {PROJECTS.map((item, i) => (
            <GalleryTileMobile key={item.label} item={item} index={i} />
          ))}
        </div>

        {/* Desktop: masonry via CSS columns, hover overlays */}
        <div className="hidden md:block md:columns-3 md:gap-4">
          {PROJECTS.map((item, i) => (
            <GalleryTile key={item.label} item={item} index={i} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-heading text-lg font-semibold uppercase tracking-wide"
            style={{ color: 'var(--accent)' }}
          >
            Every project is different. Tell us about yours →
          </a>
        </div>
      </div>
    </section>
  )
}
