
// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import Lenis from "@studio-freight/lenis";

// gsap.registerPlugin(ScrollTrigger);

// export default function BenefitsScrollSection() {
//   const sectionRef = useRef(null);

//   const firstUIRef = useRef(null);
//   const firstImageRef = useRef(null);
//   const firstHeadingRef = useRef(null);
//   const firstSubtitleRef = useRef(null);
//   const firstListRef = useRef([]);

//   const secondUIRef = useRef(null);
//   const secondImageRef = useRef(null);
//   const secondHeadingRef = useRef(null);
//   const secondSubtitleRef = useRef(null);
//   const secondListRef = useRef([]);

//   const firstBGRef = useRef(null);
//   const secondBGRef = useRef(null);

//   /* ================= LENIS INIT ================= */
//   useEffect(() => {
//     const lenis = new Lenis({
//       smooth: true,
//       lerp: 0.08,
//       wheelMultiplier: 1,
//       smoothTouch: false,
//     });

//     function raf(time) {
//       lenis.raf(time);
//       requestAnimationFrame(raf);
//     }
//     requestAnimationFrame(raf);

//     ScrollTrigger.scrollerProxy(document.body, {
//       scrollTop(value) {
//         return arguments.length
//           ? lenis.scrollTo(value, { immediate: true })
//           : lenis.scroll;
//       },
//       getBoundingClientRect() {
//         return {
//           top: 0,
//           left: 0,
//           width: window.innerWidth,
//           height: window.innerHeight,
//         };
//       },
//     });

//     lenis.on("scroll", ScrollTrigger.update);
//     ScrollTrigger.refresh();

//     return () => lenis.destroy();
//   }, []);

//   /* ================= PREMIUM GSAP ANIMATIONS ================= */
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       /* ---------------- FIRST SECTION ---------------- */
//       const tl1 = gsap.timeline({
//         scrollTrigger: {
//           trigger: firstUIRef.current,
//           start: "top 80%",
//           end: "bottom 20%",
//           scrub: 1.2,
//         },
//       });

//       // Parent container entrance
//       tl1.from(firstUIRef.current, {
//         opacity: 0,
//         y: 100,
//         scale: 0.94,
//         filter: "blur(10px)",
//         duration: 1.2,
//         ease: "power3.out",
//       });

//       // Heading with 3D tilt
//       tl1.from(
//         firstHeadingRef.current,
//         {
//           y: 40,
//           opacity: 0,
//           rotationX: 15,
//           transformOrigin: "top center",
//           duration: 0.8,
//           ease: "power3.out",
//         },
//         "-=0.8"
//       );

//       // Subtitle
//       tl1.from(
//         firstSubtitleRef.current,
//         { y: 20, opacity: 0, duration: 0.7, ease: "power2.out" },
//         "-=0.6"
//       );

//       // List items staggered with bounce
//       tl1.from(
//         firstListRef.current,
//         {
//           y: 30,
//           opacity: 0,
//           stagger: 0.15,
//           duration: 0.8,
//           ease: "back.out(1.2)",
//         },
//         "-=0.5"
//       );

//       // Foreground image parallax + subtle scale
//       gsap.to(firstImageRef.current, {
//         y: -150,
//         scale: 1.06,
//         rotationZ: 0.3,
//         ease: "none",
//         scrollTrigger: {
//           trigger: firstUIRef.current,
//           start: "top bottom",
//           end: "bottom top",
//           scrub: 1.5,
//         },
//       });

//       // Background image subtle scale + fade
//       gsap.to(firstBGRef.current, {
//         y: -80,
//         scale: 1.08,
//         opacity: 0.9,
//         ease: "none",
//         scrollTrigger: {
//           trigger: firstUIRef.current,
//           start: "top bottom",
//           end: "bottom top",
//           scrub: 1.5,
//         },
//       });

//       /* ---------------- SECOND SECTION ---------------- */
//       const tl2 = gsap.timeline({
//         scrollTrigger: {
//           trigger: secondUIRef.current,
//           start: "top 80%",
//           end: "bottom 20%",
//           scrub: 1.2,
//         },
//       });

//       tl2.from(secondUIRef.current, {
//         opacity: 0,
//         y: 100,
//         scale: 0.94,
//         filter: "blur(10px)",
//         duration: 1.2,
//         ease: "power3.out",
//       });

//       tl2.from(
//         secondHeadingRef.current,
//         {
//           y: 40,
//           opacity: 0,
//           rotationX: 15,
//           transformOrigin: "top center",
//           duration: 0.8,
//           ease: "power3.out",
//         },
//         "-=0.8"
//       );

//       tl2.from(
//         secondSubtitleRef.current,
//         { y: 20, opacity: 0, duration: 0.7, ease: "power2.out" },
//         "-=0.6"
//       );

//       tl2.from(
//         secondListRef.current,
//         {
//           y: 30,
//           opacity: 0,
//           stagger: 0.15,
//           duration: 0.8,
//           ease: "back.out(1.2)",
//         },
//         "-=0.5"
//       );

//       gsap.to(secondImageRef.current, {
//         y: -150,
//         scale: 1.06,
//         rotationZ: -0.3,
//         ease: "none",
//         scrollTrigger: {
//           trigger: secondUIRef.current,
//           start: "top bottom",
//           end: "bottom top",
//           scrub: 1.5,
//         },
//       });

//       gsap.to(secondBGRef.current, {
//         y: -80,
//         scale: 1.08,
//         opacity: 0.9,
//         ease: "none",
//         scrollTrigger: {
//           trigger: secondUIRef.current,
//           start: "top bottom",
//           end: "bottom top",
//           scrub: 1.5,
//         },
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     // <section ref={sectionRef} className="bg-white w-full">
//     //   {/* ---------------- FIRST SECTION ---------------- */}
//     //   <div className="grid grid-cols-1 lg:grid-cols-2">
//     //     <div className="relative h-[500px] lg:h-[1000px]">
//     //       <img
//     //         // ref={firstBGRef}
//     //         src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402333_cc3a3fc6754b1d0bf7d2.jpg"
//     //         className="absolute inset-0 w-full h-full object-cover"
//     //         alt="Background"
//     //       />
//     //     </div>

//     //     <div ref={firstUIRef} className="py-28 relative">
//     //       <div className="max-w-[1400px] mx-auto px-6">
//     //         <div className="w-[70%] ml-auto overflow-hidden">
//     //           <img
//     //             ref={firstImageRef}
//     //             src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402327_060aa53f498229bc9a86.jpg"
//     //             className="w-full h-full object-cover"
//     //             alt="Parallax"
//     //           />
//     //         </div>

//     //         <div className="relative mt-[-740px] bg-white w-[75%] px-16 py-20">
//     //           <h2 ref={firstHeadingRef} className="text-[50px] font-semibold text-black leading-tight">
//     //             Tailored Solutions For You
//     //           </h2>
//     //           <p ref={firstSubtitleRef} className="mt-6 text-xl text-[#c89b4a] font-medium tracking-wide uppercase">
//     //             Investor Benefits
//     //           </p>

//     //           <ul className="mt-4 space-y-6 text-gray-600 text-[18px] leading-relaxed">
//     //             {[
//     //               "High ROI Potential In Prime Dubai Locations",
//     //               "Golden Visa Eligibility For Property Investments",
//     //               "Tax-Free Rental Income",
//     //               "Expert Market Analysis And Investment Strategies",
//     //               "Portfolio Diversification Opportunities",
//     //             ].map((item, i) => (
//     //               <li key={i} ref={(el) => (firstListRef.current[i] = el)}>
//     //                 {i + 1}. {item}
//     //               </li>
//     //             ))}
//     //           </ul>
//     //         </div>
//     //       </div>
//     //     </div>
//     //   </div>

//     //   {/* ---------------- SECOND SECTION ---------------- */}
//     //   <div className="grid grid-cols-1 lg:grid-cols-2">
//     //     <div ref={secondUIRef} className="py-28 relative">
//     //       <div className="max-w-[1400px] mx-auto px-6">
//     //         <div className="w-[70%] mr-auto overflow-hidden">
//     //           <img
//     //             ref={secondImageRef}
//     //             src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402341_41eabf252c43328153a3.jpg"
//     //             className="w-full h-full object-cover"
//     //             alt="Parallax"
//     //           />
//     //         </div>

//     //         <div className="relative mt-[-740px] bg-white w-[75%] px-16 py-20 ml-auto">
//     //           <h2 ref={secondHeadingRef} className="text-[50px] font-semibold text-black leading-tight">
//     //             Tailored Solutions For You
//     //           </h2>
//     //           <p ref={secondSubtitleRef} className="mt-6 text-xl text-[#c89b4a] font-medium tracking-wide uppercase">
//     //             Homeowner Benifits
//     //           </p>

//     //           <ul className="mt-4 space-y-6 text-gray-600 text-[18px] leading-relaxed">
//     //             {[
//     //               "Access To Luxury Residential Properties",
//     //               "Family-Friendly Communities And Amanities",
//     //               "World-class Education And Healthcare Nearby",
//     //               "Flexible Payment Plans And Financing Options",
//     //               "Seamless Relocations Support",
//     //             ].map((item, i) => (
//     //               <li key={i} ref={(el) => (secondListRef.current[i] = el)}>
//     //                 {i + 1}. {item}
//     //               </li>
//     //             ))}
//     //           </ul>
//     //         </div>
//     //       </div>
//     //     </div>

//     //     <div className="relative h-[500px] lg:h-[1000px]">
//     //       <img
//     //         // ref={secondBGRef}
//     //         src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402515_a5e1e4f0558a8921a7e1.jpg"
//     //         className="absolute inset-0 w-full h-full object-cover"
//     //         alt="Background"
//     //       />
//     //     </div>
//     //   </div>
//     // </section>

//      <section ref={sectionRef} className="bg-white w-full overflow-hidden">
//       {/* ================= FIRST SECTION ================= */}
//       <div className="grid grid-cols-1 lg:grid-cols-2">
//         {/* BG IMAGE */}
//         <div className="relative h-[320px] sm:h-[450px] lg:h-[1000px]">
//           <img
//             src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402333_cc3a3fc6754b1d0bf7d2.jpg"
//             className="absolute inset-0 w-full h-full object-cover"
//             alt=""
//           />
//         </div>

//         {/* CONTENT */}
//         <div ref={firstUIRef} className="relative py-16 sm:py-20 lg:py-28">
//           <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
//             {/* IMAGE */}
//             <div className="w-full sm:w-[85%] lg:w-[70%] ml-auto overflow-hidden">
//               <img
//                 ref={firstImageRef}
//                 src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402327_060aa53f498229bc9a86.jpg"
//                 className="w-full h-auto object-cover"
//                 alt=""
//               />
//             </div>

//             {/* CARD */}
//             <div className="relative bg-white w-full sm:w-[90%] lg:w-[75%]
//               mt-[-140px] sm:mt-[-260px] lg:mt-[-740px]
//               px-6 sm:px-10 lg:px-16
//               py-10 sm:py-14 lg:py-20">

//               <h2
//                 ref={firstHeadingRef}
//                 className="text-2xl sm:text-3xl lg:text-[50px] font-semibold text-black leading-tight"
//               >
//                 Tailored Solutions For You
//               </h2>

//               <p
//                 ref={firstSubtitleRef}
//                 className="mt-4 sm:mt-6 text-sm sm:text-lg lg:text-xl
//                 text-[#c89b4a] font-medium tracking-wide uppercase"
//               >
//                 Investor Benefits
//               </p>

//               <ul className="mt-4 space-y-4 sm:space-y-5
//                 text-gray-600 text-sm sm:text-base lg:text-[18px] leading-relaxed">
//                 {[
//                   "High ROI Potential In Prime Dubai Locations",
//                   "Golden Visa Eligibility For Property Investments",
//                   "Tax-Free Rental Income",
//                   "Expert Market Analysis And Investment Strategies",
//                   "Portfolio Diversification Opportunities",
//                 ].map((item, i) => (
//                   <li key={i} ref={(el) => (firstListRef.current[i] = el)}>
//                     {i + 1}. {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ================= SECOND SECTION ================= */}
//       <div className="grid grid-cols-1 lg:grid-cols-2">
//         {/* CONTENT */}
//         <div ref={secondUIRef} className="relative py-16 sm:py-20 lg:py-28">
//           <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
//             <div className="w-full sm:w-[85%] lg:w-[70%] mr-auto overflow-hidden">
//               <img
//                 ref={secondImageRef}
//                 src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402341_41eabf252c43328153a3.jpg"
//                 className="w-full h-auto object-cover"
//                 alt=""
//               />
//             </div>

//             <div className="relative bg-white w-full sm:w-[90%] lg:w-[75%]
//               mt-[-140px] sm:mt-[-260px] lg:mt-[-740px]
//               px-6 sm:px-10 lg:px-16
//               py-10 sm:py-14 lg:py-20
//               ml-auto">

//               <h2
//                 ref={secondHeadingRef}
//                 className="text-2xl sm:text-3xl lg:text-[50px] font-semibold text-black leading-tight"
//               >
//                 Tailored Solutions For You
//               </h2>

//               <p
//                 ref={secondSubtitleRef}
//                 className="mt-4 sm:mt-6 text-sm sm:text-lg lg:text-xl
//                 text-[#c89b4a] font-medium tracking-wide uppercase"
//               >
//                 Homeowner Benefits
//               </p>

//               <ul className="mt-4 space-y-4 sm:space-y-5
//                 text-gray-600 text-sm sm:text-base lg:text-[18px] leading-relaxed">
//                 {[
//                   "Access To Luxury Residential Properties",
//                   "Family-Friendly Communities And Amanities",
//                   "World-class Education And Healthcare Nearby",
//                   "Flexible Payment Plans And Financing Options",
//                   "Seamless Relocations Support",
//                 ].map((item, i) => (
//                   <li key={i} ref={(el) => (secondListRef.current[i] = el)}>
//                     {i + 1}. {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* BG IMAGE */}
//         <div className="relative h-[320px] sm:h-[450px] lg:h-[1000px]">
//           <img
//             src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402515_a5e1e4f0558a8921a7e1.jpg"
//             className="absolute inset-0 w-full h-full object-cover"
//             alt=""
//           />
//         </div>
//       </div>
//     </section>
//   );
// }



// ye mere pass 2 section hai ab me cha raha hu dono normal na lge first section animation ke sath open ho left se or second section open ho animation ke sath right se agr koi extra transition and hota hai to usko remove karke jo mene bola usko add kardo or pora code dedo



import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BenefitsScrollSection() {
  const sectionRef = useRef(null);

  const firstUIRef = useRef(null);
  const firstImageRef = useRef(null);
  const firstHeadingRef = useRef(null);
  const firstSubtitleRef = useRef(null);
  const firstListRef = useRef([]);

  const secondUIRef = useRef(null);
  const secondImageRef = useRef(null);
  const secondHeadingRef = useRef(null);
  const secondSubtitleRef = useRef(null);
  const secondListRef = useRef([]);

  /* ================= GSAP ANIMATION ================= */
  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.timeline({
        scrollTrigger: {
          trigger: firstUIRef.current,
          start: "top 80%",
        }
      })
        .from(firstUIRef.current, { x: -120, opacity: 0 })

      gsap.timeline({
        scrollTrigger: {
          trigger: secondUIRef.current,
          start: "top 80%",
        }
      })
        .from(secondUIRef.current, { x: 120, opacity: 0 })

    }, sectionRef)

    return () => ctx.revert()
  }, [])


  return (
    <section ref={sectionRef} className="bg-white w-full overflow-hidden">
      {/* ================= FIRST SECTION ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT IMAGE */}
        <div className="relative h-[260px] sm:h-[380px] md:h-[520px] lg:h-[1000px]">
          <img
            src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402333_cc3a3fc6754b1d0bf7d2.jpg"
            className="absolute inset-0 w-full h-full object-cover"
            alt=""
          />
        </div>

        {/* CONTENT */}
        <div ref={firstUIRef} className="relative py-12 sm:py-16 lg:py-28">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">

            {/* TOP IMAGE */}
            <div className="w-full sm:w-[85%] lg:w-[70%] ml-auto overflow-hidden">
              <img
                ref={firstImageRef}
                src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402327_060aa53f498229bc9a86.jpg"
                className="w-full object-cover"
                alt=""
              />
            </div>

            {/* TEXT CARD */}
            <div className="
          relative bg-white
          w-full sm:w-[90%] lg:w-[75%]
          mt-6 sm:mt-10 lg:mt-[-740px]
          px-6 sm:px-10 lg:px-16
          py-10 sm:py-14 lg:py-20
        ">
              <h2
                ref={firstHeadingRef}
                className="text-2xl sm:text-3xl lg:text-[50px] font-semibold"
              >
                Tailored Solutions
              </h2>

              <p
                ref={firstSubtitleRef}
                className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-xl text-[#c89b4a] uppercase"
              >
                Investor Benefits
              </p>

              <div ref={firstListRef} className="mt-4 text-gray-600 space-y-5 text-sm sm:text-base">
                <p>
                  Real estate investment requires insight, strategy, and timing. We provide investors with carefully evaluated opportunities that offer strong rental yields, capital appreciation, and long-term growth potential.
                </p>
                <p>
                  Our advisory-driven approach includes market analysis, location insights, and risk-aware recommendations, helping you invest wisely in Dubai’s dynamic real estate market with clarity and confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SECOND SECTION ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2">

        {/* CONTENT */}
        <div ref={secondUIRef} className="relative py-12 sm:py-16 lg:py-28">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">

            {/* TOP IMAGE */}
            <div className="w-full sm:w-[85%] lg:w-[70%] overflow-hidden">
              <img
                ref={secondImageRef}
                src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402341_41eabf252c43328153a3.jpg"
                className="w-full object-cover"
                alt=""
              />
            </div>

            {/* TEXT CARD */}
            <div className="
          relative bg-white
          w-full sm:w-[90%] lg:w-[75%]
          mt-6 sm:mt-10 lg:mt-[-740px]
          px-6 sm:px-10 lg:px-16
          py-10 sm:py-14 lg:py-20
          ml-auto
        ">
              <h2
                ref={secondHeadingRef}
                className="text-2xl sm:text-3xl lg:text-[50px] font-semibold"
              >
                Tailored Solutions
              </h2>

              <p
                ref={secondSubtitleRef}
                className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-xl text-[#c89b4a] uppercase"
              >
                Homeowner Benefits
              </p>

              <div ref={secondListRef} className="mt-4 text-gray-600 space-y-5 text-sm sm:text-base">
                <p>
                  Finding the right home is about comfort, lifestyle, and peace of mind. We help you discover properties that match your personal preferences, family needs, and future plans.
                </p>
                <p>
                  From luxury apartments to premium residences in prime Dubai locations, our team offers honest guidance, transparent pricing, and complete support—from property selection to documentation and handover—so you can make a confident decision and feel truly at home.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[260px] sm:h-[380px] md:h-[520px] lg:h-[1000px]">
          <img
            src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402515_a5e1e4f0558a8921a7e1.jpg"
            className="absolute inset-0 w-full h-full object-cover"
            alt=""
          />
        </div>
      </div>
    </section>

    // <section ref={sectionRef} className="bg-white w-full mx-auto overflow-hidden">
    //   {/* ================= FIRST SECTION ================= */}
    //   <div className="grid grid-cols-1 lg:grid-cols-2">
    //     <div className="relative h-[320px] sm:h-[450px] lg:h-[1000px]">
    //       <img src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402333_cc3a3fc6754b1d0bf7d2.jpg" className="absolute inset-0 w-full h-full object-cover" alt="" />
    //     </div>

    //     <div ref={firstUIRef} className="relative py-16 lg:py-28">
    //       <div className="max-w-[1400px] mx-auto px-6">
    //         <div className="w-[70%] ml-auto overflow-hidden">
    //           <img ref={firstImageRef} src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402327_060aa53f498229bc9a86.jpg" className="w-full object-cover" alt="" />
    //         </div>

    //         <div className="relative bg-white w-[75%] mt-[-740px] px-16 py-20">
    //           <h2 ref={firstHeadingRef} className="text-[50px] font-semibold" > Tailored Solutions </h2>
    //           <p ref={firstSubtitleRef} className="mt-6 text-xl text-[#c89b4a] uppercase" >Investor Benefits</p>
    //           <div className="" ref={firstListRef}>
    //             <p className="mt-4 space-y-5 text-gray-600"> Real estate investment requires insight, strategy, and timing. We provide investors with carefully evaluated opportunities that offer strong rental yields, capital appreciation, and long-term growth potential.</p>
    //             <br />
    //             <p className=" space-y-5 text-gray-600">
    //               Our advisory-driven approach includes market analysis, location insights, and risk-aware recommendations, helping you invest wisely in Dubai’s dynamic real estate market with clarity and confidence.
    //             </p>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>

    //   {/* ================= SECOND SECTION ================= */}
    //   <div className="grid grid-cols-1 lg:grid-cols-2">
    //     <div ref={secondUIRef} className="relative py-16 lg:py-28">
    //       <div className="max-w-[1400px] mx-auto px-6">
    //         <div className="w-[70%] overflow-hidden">
    //           <img ref={secondImageRef} src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402341_41eabf252c43328153a3.jpg"
    //             className="w-full object-cover" alt="" />
    //         </div>
    //         <div className="relative bg-white w-[75%] mt-[-740px] px-16 py-20 ml-auto">
    //           <h2 ref={secondHeadingRef} className="text-[50px] font-semibold" > Tailored Solutions </h2>
    //           <p ref={secondSubtitleRef} className="mt-6 text-xl text-[#c89b4a] uppercase" > Homeowner Benefits </p>
    //           <div ref={secondListRef}>
    //             <p className="mt-4 space-y-5 text-gray-600">Finding the right home is about comfort, lifestyle, and peace of mind. We help you discover properties that match your personal preferences, family needs, and future plans.</p>
    //             <br />
    //             <p className=" space-y-5 text-gray-600">From luxury apartments to premium residences in prime Dubai locations, our team offers honest guidance, transparent pricing, and complete support—from property selection to documentation and handover—so you can make a confident decision and feel truly at home.</p>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //     <div className="relative h-[320px] sm:h-[450px] lg:h-[1000px]">
    //       <img src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766402515_a5e1e4f0558a8921a7e1.jpg" className="absolute inset-0 w-full h-full object-cover" alt="" />
    //     </div>
    //   </div>
    // </section>
  );
}
