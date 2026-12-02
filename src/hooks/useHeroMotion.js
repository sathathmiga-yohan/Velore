import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from '../animations/gsap.js'
import Lenis from 'lenis'
import useShoppingBag from './useShoppingBag.js'

export default function useHeroMotion(heroRef, stageRef, reducedMotion, lenisRef) {
  const { drawer } = useShoppingBag()
  const scrollLocked = drawer !== 'closed'

  useLayoutEffect(() => {
    if (reducedMotion) return undefined

    const stage = stageRef.current
    const lenis = new Lenis()
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const update = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(update)

    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.landscape-reveal', { scale: 1.08, opacity: 0.35, duration: 1.8 }, 0)
        .from('.nav-reveal', { opacity: 0, y: -12, duration: 0.65, stagger: 0.055 }, 0.18)
        .from('.title-word', { yPercent: 105, duration: 1.15, stagger: 0.14 }, 0.25)
        .from('.watch-entrance', { opacity: 0, y: 33, scale: 0.96, duration: 1.35 }, 0.2)
        .from('.hero-detail, .hero-controls', { opacity: 0, y: 12, duration: 0.9, stagger: 0.1 }, 0.65)

      gsap.to('.watch-zoom', {
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })
    }, stage)

    const parallaxLayers = [
      ['.landscape-parallax', -10, -7],
      ['.watch-parallax', 7, 5],
      ['.foreground-parallax', 16, 8],
    ].map(([selector, rangeX, rangeY]) => {
      const element = stage.querySelector(selector)
      const x = gsap.quickTo(element, 'x', { duration: 0.9, ease: 'power2.out' })
      const y = gsap.quickTo(element, 'y', { duration: 0.9, ease: 'power2.out' })
      return { x, y, rangeX, rangeY, element }
    })

    function move(event) {
      if (event.pointerType !== 'mouse') return
      const bounds = stage.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - 0.5
      const y = (event.clientY - bounds.top) / bounds.height - 0.5
      parallaxLayers.forEach((layer) => {
        layer.x(x * layer.rangeX)
        layer.y(y * layer.rangeY)
      })
    }

    function reset() {
      parallaxLayers.forEach((layer) => {
        layer.x(0)
        layer.y(0)
      })
    }

    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerleave', reset)
    return () => {
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerleave', reset)
      parallaxLayers.forEach(({ element }) => {
        gsap.killTweensOf(element)
        gsap.set(element, { clearProps: 'transform' })
      })
      context.revert()
      gsap.ticker.remove(update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [heroRef, lenisRef, reducedMotion, stageRef])

  useLayoutEffect(() => {
    if (scrollLocked) lenisRef.current?.stop()
    else lenisRef.current?.start()
  }, [scrollLocked, reducedMotion, lenisRef])
}
