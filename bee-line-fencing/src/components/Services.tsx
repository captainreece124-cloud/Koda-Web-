import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ResponsiveImage from './ResponsiveImage'
import { PalisadeIcon, LightningIcon, BrickWallIcon, WoodPlankIcon, MeshIcon } from './Icons'
import { IMG } from '../lib/images'
import { WHATSAPP_URL } from '../lib/contact'
import { usePrefersReducedMotion } from '../lib/useReducedMotion'

const SERVICES = [
  {
    id: IMG.palisadeCloseUp,
    Icon: PalisadeIcon,
    title: 'Palisade Fencing',
    body: 'The most widely used security fencing in South Africa. We install mild steel and galvanised palisade for homes, businesses, and large perimeter applications.',
  },
  {
    id: IMG.electric,
    Icon: LightningIcon,
    title: 'Electric Fencing',
    body: 'Energised perimeter security that acts as both a deterrent and an alarm. We install, certify, and maintain electric fencing systems for residential and commercial properties.',
  },
  {
    id: IMG.boundaryWall,
    Icon: BrickWallIcon,
    title: 'Boundary Walls',
    body: 'Precast and brick boundary walls that define your perimeter with permanence. Suitable for all property types and compliant with local building regulations.',
  },
  {
    id: IMG.wooden,
    Icon: WoodPlankIcon,
    title: 'Wooden & Garden Fencing',
    body: 'Timber and wooden panel fencing for garden boundaries, privacy screens, and residential aesthetics. Treated for durability in the KwaZulu-Natal climate.',
  },
  {
    id: IMG.clearvu,
    Icon: MeshIcon,
    title: 'ClearVu & Mesh Fencing',
    body: 'High-security welded mesh fencing with maximum visibility. Preferred for estates, schools, and commercial sites where both security and sightlines matter.',
  },
]

function ServiceCard({ service, index }: { service: (typeof SERVICES)[number]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduced = usePrefersReducedMotion()
  const { Icon } = service

  return (
    <motion.div
      ref={ref}
      className="svc-card w-full"
      initial={{ opacity: 0, y: reduced ? 0 : 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: reduced ? 0 : index * 0.1, ease: 'easeOut' }}
    >
      <div className="svc-card-img-wrap">
        <ResponsiveImage
          id={service.id}
          alt={service.title}
          className="svc-card-img"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Icon className="mb-4 h-6 w-6" />
        <h3 className="font-heading text-xl font-bold uppercase text-white sm:text-2xl">{service.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          {service.body}
        </p>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="svc-card-cta mt-5 inline-block text-sm font-semibold">
          Learn more →
        </a>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const [first, second, third, fourth, fifth] = SERVICES

  return (
    <section id="services" className="px-5 py-24 md:px-10 lg:px-16" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="section-label mb-3">What We Do</p>
          <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
            Every Fence. Every Scale.
          </h2>
          <p className="mt-4 text-base" style={{ color: 'var(--muted)' }}>
            Whatever your fencing need — we've built it before.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard service={first} index={0} />
          <ServiceCard service={second} index={1} />
          <ServiceCard service={third} index={2} />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:flex lg:justify-center">
          <div className="lg:basis-[calc((100%-3rem)/3)] lg:flex-none">
            <ServiceCard service={fourth} index={3} />
          </div>
          <div className="lg:basis-[calc((100%-3rem)/3)] lg:flex-none">
            <ServiceCard service={fifth} index={4} />
          </div>
        </div>
      </div>

      <div className="mt-20 -mx-5 px-5 py-16 text-center md:-mx-10 md:px-10 lg:-mx-16 lg:px-16" style={{ backgroundColor: '#081422' }}>
        <h3 className="font-heading text-2xl font-bold uppercase text-white sm:text-3xl">
          Need something not listed here?
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-base" style={{ color: 'var(--muted)' }}>
          Bee Line Fencing handles all fencing requirements — from custom installations to repairs
          and upgrades. If it involves fencing, we can do it.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[var(--accent)] px-8 font-heading text-sm font-semibold uppercase tracking-wide text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--bg)]"
        >
          Talk to Us
        </a>
      </div>
    </section>
  )
}
