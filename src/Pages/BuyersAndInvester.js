// import { useEffect, useRef } from "react"
// import gsap from "gsap"
// import { ScrollTrigger } from "gsap/ScrollTrigger"
// import Lenis from "@studio-freight/lenis"
// import { Icon } from "@iconify/react"

// gsap.registerPlugin(ScrollTrigger)

// export default function Services() {
//     const sectionRef = useRef(null)
//     const itemsRef = useRef([])

//     useEffect(() => {
//         /* Lenis smooth scroll */
//         const lenis = new Lenis({ smooth: true, lerp: 0.08 })

//         const raf = (time) => {
//             lenis.raf(time)
//             requestAnimationFrame(raf)
//         }
//         requestAnimationFrame(raf)

//         /* Heading animation */
//         // gsap.from(".services-title", {
//         //   y: 30,
//         //   opacity: 0,
//         //   duration: 1,
//         //   ease: "power3.out",
//         //   scrollTrigger: {
//         //     trigger: sectionRef.current,
//         //     start: "top 80%",
//         //   },
//         // })

//         // gsap.from(".services-subtitle", {
//         //   y: 20,
//         //   opacity: 0,
//         //   delay: 0.2,
//         //   duration: 0.8,
//         //   ease: "power3.out",
//         //   scrollTrigger: {
//         //     trigger: sectionRef.current,
//         //     start: "top 80%",
//         //   },
//         // })

//         /* Cards animation */
//         gsap.from(itemsRef.current, {
//             y: 40,
//             opacity: 0,
//             stagger: 0.15,
//             duration: 0.9,
//             ease: "power3.out",
//             scrollTrigger: {
//                 trigger: ".services-grid",
//                 start: "top 75%",
//             },
//         })

//         return () => {
//             ScrollTrigger.killAll()
//             lenis.destroy()
//         }
//     }, [])

//     const services = [
//         {
//             title: "Prime Location Access",
//             desc: "Exclusive Properties In Dubai's Most Sought-After Areas",
//             icon: "mdi:map-marker-outline",
//         },
//         {
//             title: "High-ROI Investment Guidance",
//             desc: "Expert Analysis For Maximum Returns",
//             icon: "mdi:chart-line",
//         },
//         {
//             title: "Dedicated Relationship Managers",
//             desc: "Personalized Service From Experienced Advisors",
//             icon: "mdi:account-group-outline",
//         },
//         {
//             title: "Transparent Pricing",
//             desc: "Clear, Honest Pricing With No Hidden Fees",
//             icon: "mdi:currency-usd",
//         },
//         {
//             title: "Verified Dubai Properties",
//             desc: "Every Listing Thoroughly Vetted And Authenticated",
//             icon: "mdi:file-check-outline",
//         },
//         {
//             title: "Legal & Documentation Support",
//             desc: "Comprehensive Assistance Through Every Step",
//             icon: "mdi:scale-balance",
//         },
//     ]

//     return (
//         <section
//             //   ref={sectionRef}
//             // ✅ THIS WAS MISSING
//             className="w-full bg-white py-24 px-6 md:px-12 lg:px-24"
//         >
//             {/* Heading */}
//             <div className="text-center max-w-4xl mx-auto mb-20">
//                 <h2 className="services-title text-[28px] md:text-[36px] font-semibold tracking-wide text-black">
//                     Built For Dubai Buyers & Investors
//                 </h2>
//                 <p className="services-subtitle mt-4 text-[14px] tracking-wide text-gray-500">
//                     Connecting Buyers And Investors To Dubai’s Most Valuable Assets
//                 </p>
//             </div>

//             {/* Grid */}
//             <div className="services-grid max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//                 {services.map((item, i) => (
//                     <div
//                         key={i}
//                         // ref={(el) => (itemsRef.current[i] = el)}
//                         className={`
//                             group px-8 py-16 text-center transition-all duration-300
//                             ${i % 3 !== 2 ? "lg:border-r border-gray-200" : ""}
//                             ${i < 3 ? "border-b border-gray-200" : ""}
//                             `}
//                     >
//                         {/* Icon */}
//                         <div className="flex justify-center mb-4">
//                             <Icon
//                                 icon={item.icon}
//                                 className="text-[44px] text-gray-400 transition-all duration-300 group-hover:text-[#c9a14a]"
//                             />
//                         </div>

//                         {/* Title */}
//                         <h3 className="text-[24px] font-semibold tracking-wide text-black">
//                             {item.title}
//                         </h3>

//                         {/* Description */}
//                         <p className="mt-3 text-[16px] leading-relaxed text-gray-500">
//                             {item.desc}
//                         </p>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     )
// }

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@iconify/react";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);

  const services = [
    {
      title: "Prime Location Access",
      desc: " Properties in high-demand, high-growth areas.",
      icon: "mdi:map-marker-outline",
    },
    {
      title: "High ROI Investment Options",
      desc: " Carefully analyzed opportunities for long-term returns.",
      icon: "mdi:chart-line",
    },
    {
      title: "Dedicated Relationship Managers",
      desc: "One-on-one expert guidance throughout your journey.",
      icon: "mdi:account-group-outline",
    },
    {
      title: "Transparent Pricing",
      desc: "Clear costs with no hidden charges.",
      icon: "mdi:currency-usd",
    },
    {
      title: "Verified Dubai Properties",
      desc: " RERA-compliant and legally vetted listings.",
      icon: "mdi:file-check-outline",
    },
    {
      title: "Legal & Documentation Support",
      desc: " Hassle-free transactions from start to finish.",
      icon: "mdi:scale-balance",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });

      // Section fade in
      tl.fromTo(
        sectionRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
      )
        // Heading
        .fromTo(
          headingRef.current,
          { y: 40, opacity: 0 },
          { y: 1, opacity: 1, duration: 0.9 },
          "-=0.6"
        )
        // Subtitle
        .fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.7"
        )
        // Cards
        .fromTo(
          cardsRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.15 },
          "-=0.4"
        );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
        onEnter: () => tl.play(),
      });
    }, sectionRef); // scope everything to sectionRef

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-24 px-6 md:px-12 lg:px-24"
    >
      {/* Heading */}
      <div className="text-center max-w-4xl mx-auto mb-20">
        <h2
          ref={headingRef}
          className="services-title text-[28px] md:text-[45px] font-semibold tracking-wide text-black"
        >
          Built For Dubai Buyers & Investors
        </h2>
        <p
          ref={subtitleRef}
          className="services-subtitle mt-4 text-[18px] tracking-wide text-gray-500"
        >
          Everything you need to buy, invest, or expand—under one trusted
          platform.
        </p>
      </div>

      {/* Grid */}
      <div className="services-grid max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {services.map((item, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className={`group px-8 py-16 text-center transition-all duration-300
                        ${i % 3 !== 2 ? "lg:border-r border-gray-200" : ""}
                        ${i < 3 ? "border-b border-gray-200" : ""}`}
          >
            <div
              className="flex justify-center mb-4 text-[46px] text-gray-400
                   transition-all duration-700 ease-out
                   group-hover:text-[#c9a14a]
                   group-hover:-translate-y-2
                   group-hover:drop-shadow-[0_8px_20px_rgba(201,161,74,0.35)]"
            >
              <Icon
                icon={item.icon}
                className="text-[44px] text-gray-400 transition-all duration-300 group-hover:text-[#c9a14a]"
              />
            </div>
            <h3 className="text-[24px] font-semibold tracking-wide text-black">
              {item.title}
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-gray-500">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
