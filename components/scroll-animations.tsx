"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function ScrollAnimations() {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion || !root.current) return

    const context = gsap.context(() => {
      const hero = document.querySelector<HTMLElement>("#inicio")
      const heroContent = hero?.querySelector<HTMLElement>(".container")
      const heroImage = hero?.querySelector<HTMLElement>("[data-hero-image]")

      if (hero && heroContent) {
        gsap.fromTo(heroContent, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out", delay: 0.15 })
        gsap.to(heroContent, {
          yPercent: 18,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        })
      }

      if (hero && heroImage) {
        gsap.to(heroImage, {
          scale: 1.12,
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        })
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, y: 44 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 84%", once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.fromTo(group.children, { autoAlpha: 0, y: 28 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: group, start: "top 82%", once: true },
        })
      })
    }, root)

    return () => context.revert()
  }, [])

  return <div ref={root} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[-1]" />
}
