import { ArrowUpRight } from 'lucide-react'
import { m, useMotionValue, useSpring } from 'framer-motion'
import { followRoute } from '../navigation.js'

export default function MagneticButton({ href, reducedMotion }) {
  const offsetX = useMotionValue(0)
  const offsetY = useMotionValue(0)
  const x = useSpring(offsetX, { stiffness: 230, damping: 21 })
  const y = useSpring(offsetY, { stiffness: 230, damping: 21 })

  return (
    <m.a
      href={href}
      className="explore-button"
      style={reducedMotion ? undefined : { x, y }}
      onClick={(event) => followRoute(event)}
      onPointerMove={(event) => {
        if (reducedMotion || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        offsetX.set((event.clientX - rect.left - rect.width / 2) * 0.17)
        offsetY.set((event.clientY - rect.top - rect.height / 2) * 0.23)
      }}
      onPointerLeave={() => {
        offsetX.set(0)
        offsetY.set(0)
      }}
    >
      Explore Collection <span><ArrowUpRight size={17} aria-hidden="true" /></span>
    </m.a>
  )
}
