import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function useSectionReveal({
  sectionRef,
  headingRef = null,
  cardsRef = null,
  start = "top 75%"
}) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true })

      // Section animation
      if (sectionRef?.current) {
        tl.fromTo(
          sectionRef.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
        )
      }

      // Heading animation (optional)
      if (headingRef?.current) {
        tl.fromTo(
          headingRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          "-=0.6"
        )
      }

      // Cards animation (optional)
      if (cardsRef?.current?.length) {
        tl.fromTo(
          cardsRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out"
          },
          "-=0.4"
        )
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start,
        once: true,
        onEnter: () => tl.play()
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])
}
