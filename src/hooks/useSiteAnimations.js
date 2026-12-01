import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ autoRefreshEvents: 'visibilitychange,DOMContentLoaded,resize' })

const EASE = 'expo.out'

/** Scroll choreography for below-the-fold sections. Re-runs when motion flips; when off, everything is shown in its final state. */
export function useSiteAnimations(motion, ready) {
  useLayoutEffect(() => {
    if (!ready) return
    let rafId = 0
    const ctx = gsap.context(() => {
      if (!motion) {
        gsap.set('.reveal, .split .w > span, .clip, .parallax-img', { clearProps: 'all' })
        return
      }
      gsap.set('.reveal:not([data-hero] .reveal)', { opacity: 0, y: 36 })
      rafId = requestAnimationFrame(() => {
        ctx.add(() => {
          gsap.utils.toArray('.split').forEach(el => {
            if (el.closest('[data-hero]')) return
            gsap.fromTo(el.querySelectorAll('.w > span'), { yPercent: 115, y: 0 }, {
              yPercent: 0, y: 0, duration: 1.1, ease: EASE, stagger: 0.045,
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            })
          })
          ScrollTrigger.batch('.reveal:not([data-hero] .reveal)', {
            start: 'top 90%', once: true,
            onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: EASE, stagger: 0.09 }),
          })
          gsap.utils.toArray('.clip').forEach(el => gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, {
            clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true } }))
          gsap.utils.toArray('.media-frame').forEach(fr => {
            const img = fr.querySelector('.parallax-img')
            if (img) gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none',
              scrollTrigger: { trigger: fr, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
          })
          ScrollTrigger.refresh()
        })
      })
    })
    return () => { cancelAnimationFrame(rafId); ctx.revert() }
  }, [motion, ready])
}
