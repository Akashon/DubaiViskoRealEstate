// // // import { useEffect, useRef } from "react"
// // // import gsap from "gsap"
// // // import { ScrollTrigger } from "gsap/ScrollTrigger"
// // // import Lenis from "@studio-freight/lenis"

// // // gsap.registerPlugin(ScrollTrigger)

// // // const testimonials = [
// // //   {
// // //     text: "They took the time to understand my brand and target audience and developed a marketing strategy that perfectly captured our essence.",
// // //     name: "Michael Mahanay",
// // //     role: "Designer",
// // //     dark: true,
// // //   },
// // //   {
// // //     text: "Their mission is to empower the brands we believe in with tailor-made approaches that ignite creativity and growth without limits.",
// // //     name: "Daryl Mitchell",
// // //     role: "Lead Developer",
// // //     dark: false,
// // //   },
// // //   {
// // //     text: "Redox always eager to collaborate with forward-thinking individuals and organizations, using the power of design and technology.",
// // //     name: "Tom Banton",
// // //     role: "Digital Marketer",
// // //     dark: true,
// // //   },
// // //   {
// // //     text: "Design is a team effort, and I believe in a true partnership. By working closely with you, we can create something that truly resonates.",
// // //     name: "Lance Petter",
// // //     role: "Web Designer",
// // //     dark: false,
// // //   },
// // //   {
// // //     text: "We're passionate about partnering with visionary individuals and organizations to harness the power of design and technology.",
// // //     name: "Henrik Klassen",
// // //     role: "UI/UX Designer",
// // //     dark: true,
// // //   },
// // // ]

// // // export default function TestimonialsScroll() {
// // //   const sectionRef = useRef(null)
// // //   const cardsRef = useRef([])

// // //   useEffect(() => {
// // //     /* Lenis smooth scroll */
// // //     const lenis = new Lenis({
// // //       smooth: true,
// // //       lerp: 0.08,
// // //     })

// // //     function raf(time) {
// // //       lenis.raf(time)
// // //       requestAnimationFrame(raf)
// // //     }
// // //     requestAnimationFrame(raf)

// // //     /* GSAP animation */
// // //     const ctx = gsap.context(() => {
// // //       gsap.to(cardsRef.current, {
// // //         xPercent: 120,
// // //         yPercent: -20,
// // //         rotate: -8,
// // //         ease: "none",
// // //         stagger: 0.15,
// // //         scrollTrigger: {
// // //           trigger: sectionRef.current,
// // //           start: "top top",
// // //           end: "+=300%",
// // //           scrub: 1,
// // //           pin: true,
// // //         },
// // //       })
// // //     }, sectionRef)

// // //     return () => {
// // //       ctx.revert()
// // //       lenis.destroy()
// // //     }
// // //   }, [])

// // //   return (
// // //     <section
// // //       ref={sectionRef}
// // //       className="relative h-[300vh] bg-[#f7f2ec] overflow-hidden"
// // //     >
// // //       {/* Heading */}
// // //       <div className="sticky top-0 h-screen flex items-center px-10 lg:px-24">
// // //         <h2 className="text-[6vw] leading-[1.1] font-semibold text-black max-w-4xl">
// // //           Our happy clients always say,
// // //           <br />
// // //           how they are satisfied
// // //           <br />
// // //           with our service.
// // //         </h2>
// // //       </div>

// // //       {/* Cards */}
// // //       <div className="absolute bottom-24 left-0 w-full flex gap-10 px-10 lg:px-24">
// // //         {testimonials.map((item, i) => (
// // //           <div
// // //             key={i}
// // //             ref={(el) => (cardsRef.current[i] = el)}
// // //             className={`min-w-[320px] max-w-[320px] p-6 rounded-xl shadow-xl rotate-[-6deg]
// // //               ${item.dark ? "bg-black text-white" : "bg-[#eae3dc] text-black"}
// // //             `}
// // //           >
// // //             <p className="text-sm leading-relaxed mb-6">{item.text}</p>

// // //             <div className="flex items-center justify-between">
// // //               <div>
// // //                 <p className="text-sm font-semibold">{item.name}</p>
// // //                 <p className="text-xs opacity-70">{item.role}</p>
// // //               </div>

// // //               <div
// // //                 className={`w-9 h-9 flex items-center justify-center rounded-full
// // //                   ${item.dark ? "bg-white text-black" : "bg-black text-white"}
// // //                 `}
// // //               >
// // //                 “
// // //               </div>
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>

// // //       {/* Footer line */}
// // //       <div className="absolute bottom-10 w-full text-center text-sm text-black/70">
// // //         Help to brands growing up and show their success stories to the world
// // //       </div>
// // //     </section>
// // //   )
// // // }


// // import { useEffect, useRef } from "react"
// // import gsap from "gsap"
// // import { ScrollTrigger } from "gsap/ScrollTrigger"
// // import Lenis from "@studio-freight/lenis"

// // gsap.registerPlugin(ScrollTrigger)

// // export default function TestimonialsScroll() {
// //   const sectionRef = useRef(null)
// //   const cardsRef = useRef([])

// //   useEffect(() => {
// //     const lenis = new Lenis({ lerp: 0.08, smooth: true })
// //     const raf = (time) => {
// //       lenis.raf(time)
// //       requestAnimationFrame(raf)
// //     }
// //     requestAnimationFrame(raf)

// //     const ctx = gsap.context(() => {
// //       gsap.to(cardsRef.current, {
// //         x: 1200,
// //         y: -120,
// //         rotate: -8,
// //         ease: "none",
// //         stagger: 0.12,
// //         scrollTrigger: {
// //           trigger: sectionRef.current,
// //           start: "top top",
// //           end: "+=300%",
// //           scrub: true,
// //           pin: true,
// //         },
// //       })
// //     }, sectionRef)

// //     return () => {
// //       ctx.revert()
// //       lenis.destroy()
// //     }
// //   }, [])

// //   return (
// //     <section
// //       ref={sectionRef}
// //       className="relative h-[300vh] bg-[#f7f2ec] overflow-hidden"
// //     >
// //       {/* TEXT */}
// //       <div className="sticky top-0 h-screen flex items-center px-20">
// //         <h1 className="text-[5.8vw] leading-[1.08] font-semibold text-black max-w-[900px]">
// //           Our happy clients
// //           <br />
// //           always say,
// //           <br />
// //           how they are satisfied
// //           <br />
// //           with our service.
// //         </h1>
// //       </div>

// //       {/* CARDS */}
// //       <div className="absolute bottom-32 left-0 flex gap-10 px-20">
// //         {[
// //           {
// //             dark: true,
// //             text:
// //               "They took the time to understand my brand and target audience and developed a marketing strategy that perfectly captured our essence.",
// //             name: "Michael Mahanay",
// //             role: "Designer",
// //           },
// //           {
// //             dark: false,
// //             text:
// //               "Their mission is to empower the brands we believe in with tailor-made approaches that ignite creativity and growth without limits.",
// //             name: "Daryl Mitchell",
// //             role: "Lead Developer",
// //           },
// //           {
// //             dark: true,
// //             text:
// //               "Redox always eager to collaborate with forward-thinking individuals and organizations, using the power of design and technology.",
// //             name: "Tom Banton",
// //             role: "Digital Marketer",
// //           },
// //           {
// //             dark: false,
// //             text:
// //               "Design is a team effort, and I believe in a true partnership. By working closely with you, we can create something that truly resonates.",
// //             name: "Lance Petter",
// //             role: "Web Designer",
// //           },
// //           {
// //             dark: true,
// //             text:
// //               "We’re passionate about partnering with visionary individuals and organizations to harness the power of design and technology.",
// //             name: "Henrik Klassen",
// //             role: "UI/UX Designer",
// //           },
// //         ].map((item, i) => (
// //           <div
// //             key={i}
// //             ref={(el) => (cardsRef.current[i] = el)}
// //             className={`w-[340px] p-6 rounded-xl rotate-[-6deg]
// //               ${item.dark ? "bg-black text-white" : "bg-[#e8e1d9] text-black"}
// //             `}
// //           >
// //             <p className="text-sm leading-relaxed mb-6">{item.text}</p>

// //             <div className="flex items-center justify-between">
// //               <div>
// //                 <p className="text-sm font-medium">{item.name}</p>
// //                 <p className="text-xs opacity-70">{item.role}</p>
// //               </div>

// //               <div
// //                 className={`w-9 h-9 rounded-full flex items-center justify-center text-lg
// //                   ${item.dark ? "bg-white text-black" : "bg-black text-white"}
// //                 `}
// //               >
// //                 “
// //               </div>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* BOTTOM TEXT */}
// //       <div className="absolute bottom-10 w-full text-center text-sm text-black/70">
// //         Help to brands growing up and show their success stories to the world
// //       </div>
// //     </section>
// //   )
// // }


// import { useEffect, useRef } from "react"
// import gsap from "gsap"
// import { ScrollTrigger } from "gsap/ScrollTrigger"
// import Lenis from "@studio-freight/lenis"

// gsap.registerPlugin(ScrollTrigger)

// export default function ClientsScrollSection() {
//   const sectionRef = useRef(null)
//   const cardsRef = useRef([])

//   useEffect(() => {
//     const lenis = new Lenis({
//       smooth: true,
//       lerp: 0.07,
//     })

//     const raf = (time) => {
//       lenis.raf(time)
//       requestAnimationFrame(raf)
//     }
//     requestAnimationFrame(raf)

//     const ctx = gsap.context(() => {
//       gsap.to(cardsRef.current, {
//         xPercent: 140,
//         yPercent: -30,
//         rotate: -10,
//         ease: "none",
//         stagger: 0.12,
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: "top top",
//           end: "+=350%",
//           scrub: 1,
//           pin: true,
//         },
//       })
//     }, sectionRef)

//     return () => {
//       ctx.revert()
//       lenis.destroy()
//     }
//   }, [])

//   return (
//     <section
//       ref={sectionRef}
//       className="relative h-[350vh] bg-[#f7f2ec] overflow-hidden"
//     >
//       {/* TEXT */}
//       <div className="sticky top-0 h-screen flex items-center px-8 lg:px-24">
//         <h1 className="text-[7vw] leading-[1.05] font-semibold text-black max-w-5xl">
//           Our happy clients
//           <br />
//           always say,
//           <br />
//           how they are satisfied
//           <br />
//           with
//           <br />
//           our service.
//         </h1>
//       </div>

//       {/* CARDS */}
//       <div className="absolute bottom-28 left-0 w-full flex gap-12 px-10 lg:px-24">
//         {[
//           {
//             bg: "bg-black text-white",
//             text:
//               "They took the time to understand my brand and target audience and developed a marketing strategy that perfectly captured our essence.",
//             name: "Michael Mahanay",
//             role: "Designer",
//           },
//           {
//             bg: "bg-[#e8e0d6] text-black",
//             text:
//               "Their mission is to empower the brands we believe in with tailor-made approaches that ignite creativity and growth without limits.",
//             name: "Daryl Mitchell",
//             role: "Lead Developer",
//           },
//           {
//             bg: "bg-black text-white",
//             text:
//               "Redox always eager to collaborate with forward-thinking individuals and organizations using the power of design and technology.",
//             name: "Tom Banton",
//             role: "Digital Marketer",
//           },
//           {
//             bg: "bg-[#e8e0d6] text-black",
//             text:
//               "Design is a team effort, and I believe in a true partnership. By working closely with you, we can create something that truly resonates.",
//             name: "Lance Petter",
//             role: "Web Designer",
//           },
//           {
//             bg: "bg-black text-white",
//             text:
//               "We're passionate about partnering with visionary individuals and organizations to harness the power of design and technology.",
//             name: "Henrik Klassen",
//             role: "UI/UX Designer",
//           },
//         ].map((item, i) => (
//           <div
//             key={i}
//             ref={(el) => (cardsRef.current[i] = el)}
//             className={`min-w-[320px] max-w-[320px] p-6 rounded-xl shadow-xl rotate-[-7deg] ${item.bg}`}
//           >
//             <p className="text-sm leading-relaxed mb-6">{item.text}</p>

//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-semibold">{item.name}</p>
//                 <p className="text-xs opacity-70">{item.role}</p>
//               </div>

//               <div
//                 className={`w-9 h-9 flex items-center justify-center rounded-full ${
//                   item.bg.includes("black")
//                     ? "bg-white text-black"
//                     : "bg-black text-white"
//                 }`}
//               >
//                 “
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* BOTTOM TEXT */}
//       <div className="absolute bottom-10 w-full text-center text-sm text-black/70">
//         Help to brands growing up and show their success stories to the world
//       </div>
//     </section>
//   )
// }


// import { useEffect, useRef } from "react"
// import gsap from "gsap"
// import { ScrollTrigger } from "gsap/ScrollTrigger"
// import Lenis from "@studio-freight/lenis"

// gsap.registerPlugin(ScrollTrigger)

// const cards = [
//   {
//     text:
//       "They took the time to understand my brand and target audience and developed a marketing strategy that perfectly captured our essence.",
//     name: "Michael Mahanay",
//     role: "Designer",
//     dark: true,
//   },
//   {
//     text:
//       "Their mission is to empower the brands we believe in with tailor-made approaches that ignite creativity and growth without limits.",
//     name: "Daryl Mitchell",
//     role: "Lead Developer",
//     dark: false,
//   },
//   {
//     text:
//       "Redox always eager to collaborate with forward-thinking individuals and organizations using the power of design and technology.",
//     name: "Tom Banton",
//     role: "Digital Marketer",
//     dark: true,
//   },
//   {
//     text:
//       "Design is a team effort, and I believe in a true partnership. By working closely with you, we can create something that truly resonates.",
//     name: "Lance Petter",
//     role: "Web Designer",
//     dark: false,
//   },
//   {
//     text:
//       "We're passionate about partnering with visionary individuals and organizations to harness the power of design and technology.",
//     name: "Henrik Klassen",
//     role: "UI/UX Designer",
//     dark: true,
//   },
// ]

// export default function TestimonialsScroll() {
//   const sectionRef = useRef(null)
//   const cardRefs = useRef([])

//   useEffect(() => {
//     /* LENIS */
//     const lenis = new Lenis({ lerp: 0.08 })
//     const raf = (time) => {
//       lenis.raf(time)
//       requestAnimationFrame(raf)
//     }
//     requestAnimationFrame(raf)

//     /* GSAP */
//     const ctx = gsap.context(() => {
//       gsap.set(cardRefs.current, {
//         opacity: 0,
//         y: 80,
//       })

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: "top top",
//           end: "+=250%",
//           scrub: true,
//           pin: true,
//         },
//       })

//       /* RIGHT → LEFT ATTACH (5 → 1) */
//       cardRefs.current.forEach((card, i) => {
//         tl.to(
//           card,
//           {
//             opacity: 1,
//             y: 0,
//             duration: 0.6,
//             ease: "power3.out",
//           },
//           i * 0.25
//         )
//       })
//     }, sectionRef)

//     return () => {
//       ctx.revert()
//       lenis.destroy()
//     }
//   }, [])

//   return (
//     <section
//       ref={sectionRef}
//       className="relative h-[260vh] bg-[#f7f2ec] overflow-hidden"
//     >
//       {/* HEADING */}
//       <div className="sticky top-0 h-screen flex items-center px-10 lg:px-24">
//         <h2 className="text-[6vw] leading-[1.05] font-semibold text-black max-w-4xl">
//           Our happy clients always say,
//           <br />
//           how they are satisfied
//           <br />
//           with our service.
//         </h2>
//       </div>

//       {/* CARDS FIXED ROUTE */}
//       <div className="absolute bottom-28 left-0 w-full px-10 lg:px-24">
//         <div className="relative h-[360px]">
//           {cards.map((item, i) => (
//             <div
//               key={i}
//               ref={(el) => (cardRefs.current[i] = el)}
//               className={`
//                 absolute top-0
//                 ${item.dark ? "bg-black text-white" : "bg-[#e9e1d9] text-black"}
//                 w-[320px] p-6 rounded-xl shadow-xl
//               `}
//               style={{
//                 left: `${i * 160}px`,
//                 transform: `rotate(${i % 2 === 0 ? -6 : 4}deg)`,
//               }}
//             >
//               <p className="text-sm leading-relaxed mb-6">
//                 {item.text}
//               </p>

//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-semibold">{item.name}</p>
//                   <p className="text-xs opacity-70">{item.role}</p>
//                 </div>

//                 <div
//                   className={`w-9 h-9 flex items-center justify-center rounded-full
//                   ${item.dark ? "bg-white text-black" : "bg-black text-white"}
//                 `}
//                 >
//                   “
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* FOOTER TEXT */}
//       <div className="absolute bottom-10 w-full text-center text-sm text-black/70">
//         Help to brands growing up and show their success stories to the world
//       </div>
//     </section>
//   )
// }

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "@studio-freight/lenis"

gsap.registerPlugin(ScrollTrigger)

const cards = [
  {
    text:
      "They took the time to understand my brand and target audience and developed a marketing strategy that perfectly captured our essence.",
    name: "Michael Mahanay",
    role: "Designer",
    dark: true,
  },
  {
    text:
      "Their mission is to empower the brands we believe in with tailor-made approaches that ignite creativity and growth without limits.",
    name: "Daryl Mitchell",
    role: "Lead Developer",
    dark: false,
  },
  {
    text:
      "Redox always eager to collaborate with forward-thinking individuals and organizations using the power of design and technology.",
    name: "Tom Banton",
    role: "Digital Marketer",
    dark: true,
  },
  {
    text:
      "Design is a team effort, and I believe in a true partnership. By working closely with you, we can create something that truly resonates.",
    name: "Lance Petter",
    role: "Web Designer",
    dark: false,
  },
  {
    text:
      "We're passionate about partnering with visionary individuals and organizations to harness the power of design and technology.",
    name: "Henrik Klassen",
    role: "UI/UX Designer",
    dark: true,
  },
]

export default function HorizontalParallaxCards() {
  const sectionRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    // LENIS smooth scroll
    const lenis = new Lenis({ lerp: 0.08 })
    const raf = (time) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    const ctx = gsap.context(() => {
      // Initial: hidden & small
      gsap.set(cardRefs.current, {
        opacity: 0,
        y: 40,
        scale: 0.95,
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1,
          pin: true,
        },
      })

      // Reveal cards one by one
      cardRefs.current.forEach((card, i) => {
        tl.to(
          card,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          i * 0.25
        )
      })

      // Parallax depth / floating effect
      cardRefs.current.forEach((card, i) => {
        gsap.to(card, {
          y: `-=${10 + i * 5}`, // depth based on index
          rotate: i % 2 === 0 ? -7 : 5, // slight routed rotation
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
          },
        })
      })
    }, sectionRef)

    return () => {
      ctx.revert()
      lenis.destroy()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-[200vh] bg-[#f7f2ec] overflow-hidden"
    >
      {/* TITLE */}
      <div className="absolute left-10 lg:left-24 top-20 z-10">
        <h2 className="text-[6vw] font-semibold text-black max-w-4xl">
          Our happy clients always say,
          <br />
          how they are satisfied with our service.
        </h2>
      </div>

      {/* HORIZONTAL CARDS */}
      <div className="absolute bottom-24 left-0 w-full px-10 lg:px-24">
        <div className="relative h-[360px]">
          {cards.map((item, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              className={`absolute top-0 w-[320px] p-6 rounded-xl shadow-2xl
                ${item.dark ? "bg-black text-white" : "bg-[#e9e1d9] text-black"}
              `}
              style={{
                left: `${i * 180}px`, // horizontal spacing
                transform: `rotate(${i % 2 === 0 ? -5 : 5}deg)`,
              }}
            >
              <p className="text-sm leading-relaxed mb-6">{item.text}</p>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-xs opacity-70">{item.role}</p>
                </div>
                <div
                  className={`w-9 h-9 flex items-center justify-center rounded-full
                  ${item.dark ? "bg-white text-black" : "bg-black text-white"}`}
                >
                  “
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
