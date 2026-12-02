import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../animations/gsap.js'

const desktop = '(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)'

export default function useCollectionMotion(sectionRef, stageRef, trackRef, count, lenisRef) {
  const controller = useRef(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const track = trackRef.current
    const media = gsap.matchMedia()

    media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop }, ({ conditions }) => {
      if (!conditions.motion) return

      const images = Array.from(track.querySelectorAll('.timepiece-image-reveal'))
      const reveals = conditions.desktop ? images.slice(0, 1) : images
      reveals.forEach((image) => {
        gsap.from(image, {
          opacity: 0,
          y: 20,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: image, start: 'top 94%', once: true },
        })
      })
    }, section)

    media.add(desktop, () => {
      stage.dataset.pinned = 'true'
      const panels = Array.from(track.children)
      let current = -1
      function activate(index) {
        if (current === index) return
        current = index
        panels.forEach((panel, panelIndex) => { panel.inert = panelIndex !== index })
        setActive(index)
      }
      activate(0)

      const distance = () => track.scrollWidth - stage.clientWidth
      const movement = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        onUpdate() {
          activate(Math.round(this.progress() * (count - 1)))
        },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      })
      controller.current = movement
      return () => {
        delete stage.dataset.pinned
        panels.forEach((panel) => { panel.inert = false })
        controller.current = null
        setActive(0)
      }
    })

    return () => media.revert()
  }, [sectionRef, stageRef, trackRef, count])

  function goTo(index) {
    const trigger = controller.current?.scrollTrigger
    if (!trigger) return
    const top = trigger.start + (trigger.end - trigger.start) * index / (count - 1)
    if (lenisRef.current) {
      lenisRef.current.scrollTo(top, { duration: 0.85 })
    } else {
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return { active, goTo }
}
