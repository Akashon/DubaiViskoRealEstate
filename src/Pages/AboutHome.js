// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// export default function AboutSection() {
//   const container = useRef(null);
//   const contentRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Smooth butter reveal animation
//       gsap.fromTo(
//         contentRef.current,
//         {
//           opacity: 0,
//           y: 80,
//         },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 1.8,
//           ease: "power3.out",
//           scrollTrigger: {
//             trigger: container.current,
//             start: "top 70%",
//             end: "top 30%",
//             scrub: 1.2, // 👈 butter smooth builder feel
//           },
//         }
//       );

//       // Subtle floating/parallax (luxury touch)
//       gsap.to(contentRef.current, {
//         y: -30,
//         ease: "none",
//         scrollTrigger: {
//           trigger: container.current,
//           start: "top bottom",
//           end: "bottom top",
//           scrub: 1.5,
//         },
//       });
//     }, container);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={container}
//       className="relative w-full h-screen overflow-hidden"
//     >
//       {/* ===============================
//           VIDEO BACKGROUND
//       =============================== */}
//       <video
//         autoPlay
//         muted
//         loop
//         playsInline
//         className="absolute inset-0 w-full h-full object-cover"
//         src="https://www.pexels.com/download/video/5737300/"
//       />

//       {/* Premium black gradient overlay */}
//       <div
//         className="absolute inset-0 
//         bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_5%,rgba(0,0,0,0.60)100%)]"
//       ></div>

//       <div
//         ref={contentRef}
//         className="absolute top-70 right-96 transform translate-x-1/2 -translate-y-1/2
//                    border border-white/20 rounded-3xl
//                    p-10 md:p-16 max-w-2xl text-white shadow-xl"
//       >
//         <h2 className="text-4xl md:text-5xl font-bold mb-6">
//           About Us
//         </h2>
//         <p className="text-lg md:text-xl mb-8 leading-relaxed">
//           We craft premium experiences with cutting-edge design and
//           immersive visuals. Our projects are built to impress and
//           leave a lasting impression on every audience.
//         </p>
//       </div>
//     </section>
//   );
// }



// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// export default function AboutSection() {
//   const container = useRef(null);
//   const contentRef = useRef(null);
//   const videoRef = useRef(null);
//   const titleRef = useRef(null);
//   const textRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       /* ================= VIDEO CINEMATIC ZOOM ================= */
//       gsap.fromTo(
//         videoRef.current,
//         { scale: 1.15 },
//         {
//           scale: 1,
//           ease: "none",
//           scrollTrigger: {
//             trigger: container.current,
//             start: "top bottom",
//             end: "bottom top",
//             scrub: 1.5,
//           },
//         }
//       );

//       /* ================= GLASS CARD REVEAL ================= */
//       gsap.fromTo(
//         contentRef.current,
//         {
//           opacity: 0,
//           y: 120,
//           scale: 0.92,
//           rotateX: 12,
//           filter: "blur(12px)",
//           transformPerspective: 1200,
//         },
//         {
//           opacity: 1,
//           y: 0,
//           scale: 1,
//           rotateX: 0,
//           filter: "blur(0px)",
//           duration: 1.6,
//           ease: "power3.out",
//           scrollTrigger: {
//             trigger: container.current,
//             start: "top 70%",
//             end: "top 30%",
//             scrub: 1.2,
//           },
//         }
//       );

//       /* ================= TITLE DEPTH POP ================= */
//       gsap.from(titleRef.current, {
//         y: 40,
//         opacity: 0,
//         rotateX: 15,
//         duration: 1,
//         ease: "power3.out",
//         scrollTrigger: {
//           trigger: contentRef.current,
//           start: "top 80%",
//         },
//       });

//       /* ================= TEXT SMOOTH STAGGER ================= */
//       gsap.from(textRef.current, {
//         y: 30,
//         opacity: 0,
//         duration: 1,
//         delay: 0.2,
//         ease: "power2.out",
//         scrollTrigger: {
//           trigger: contentRef.current,
//           start: "top 75%",
//         },
//       });

//       /* ================= FLOATING LUXURY DRIFT ================= */
//       gsap.to(contentRef.current, {
//         y: -40,
//         ease: "none",
//         scrollTrigger: {
//           trigger: container.current,
//           start: "top bottom",
//           end: "bottom top",
//           scrub: 2,
//         },
//       });
//     }, container);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={container}
//       className="relative w-full h-screen overflow-hidden"
//     >
//       {/* ================= VIDEO BACKGROUND ================= */}
//       <video
//         ref={videoRef}
//         autoPlay
//         muted
//         loop
//         playsInline
//         className="absolute inset-0 w-full h-full object-cover"
//         src="https://www.pexels.com/download/video/5737300/"
//       />

//       {/* Premium cinematic overlay */}
//       <div
//         className="absolute inset-0
//         bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.05)_10%,rgba(0,0,0,0.75)_100%)]"
//       />

//       {/* ================= CONTENT CARD ================= */}
//       <div
//         ref={contentRef}
//         className="absolute top-1/3 right-1/4 transform translate-x-1/2 -translate-y-1/2
//         border border-white/20 rounded-3xl
//         backdrop-blur-xl bg-white/5
//         p-10 md:p-16 max-w-2xl text-white shadow-2xl"
//       >
//         <h2
//           ref={titleRef}
//           className="text-4xl md:text-5xl font-bold mb-6"
//         >
//           About Us
//         </h2>

//         <p
//           ref={textRef}
//           className="text-lg md:text-lg leading-relaxed text-white/90"
//         >
//           We craft premium experiences with cutting-edge design and
//           immersive visuals. Our projects are built to impress and
//           leave a lasting impression on every audience.
//         </p>
//       </div>
//     </section>
//   );
// }

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutHomeSection() {
  const container = useRef(null);
  const contentRef = useRef(null);
  const videoRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        videoRef.current,
        { scale: 1.15 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        }
      );

      gsap.fromTo(
        contentRef.current,
        {
          opacity: 0,
          y: 120,
          scale: 0.92,
          rotateX: 12,
          filter: "blur(12px)",
          transformPerspective: 1200,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          filter: "blur(0px)",
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 70%",
            end: "top 30%",
            scrub: 1.2,
          },
        }
      );

      gsap.from(titleRef.current, {
        y: 40,
        opacity: 0,
        rotateX: 15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
        },
      });

      gsap.from(textRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 75%",
        },
      });

      gsap.to(contentRef.current, {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className=" relative w-full min-h-screen overflow-hidden flex items-center justify-center lg:justify-end " >
      {/* ================= VIDEO BACKGROUND ================= */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://www.pexels.com/download/video/5737300/"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.05)_10%,rgba(0,0,0,0.75)_100%)]" />

      {/* ================= CONTENT CARD ================= */}
      <div
        ref={contentRef}
        className=" relative mx-auto md:mt-0 mt-48 lg:mx-0 lg:mr-[10%] lg:absolute lg:top-1/2 lg:right-[0%] lg:translate-x-0 -translate-y-1/2 border border-white/20 rounded-3xl backdrop-blur-xl bg-white/5 shadow-2xl text-white w-[90%] sm:w-[85%] md:w-[70%] lg:max-w-2xl p-6 sm:p-8 md:p-10 lg:p-14" >
        <h2
          ref={titleRef}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5"
        >
          About Us
        </h2>

        <p
          ref={textRef}
          className="text-base sm:text-lg leading-relaxed text-white/90 mb-2"
        >
          Visko Real Estate is an established Indian real estate advisory firm, now expanding into Dubai to serve the growing demand for luxury residences and high-value investment opportunities.
        </p> <br />
        <p
          ref={textRef}
          className="text-base sm:text-lg leading-relaxed text-white/90 mb-2"
        >
          Driven by a customer-first approach, we combine proven advisory experience with deep market research to deliver only the best, most reliable property options in Dubai.
        </p><br />
        <p
          ref={textRef}
          className="text-base sm:text-lg leading-relaxed text-white/90 mb-2"
        >
          Our focus remains simple — personalized service, complete transparency, and long-term value for every client we work with.
        </p>
      </div>
    </section>
  );
}
