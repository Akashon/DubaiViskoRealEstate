
// import React, { useState, useRef, useEffect } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const locations = [
//   {
//     name: "Downtown Dubai",
//     leftImg:
//       "https://plus.unsplash.com/premium_photo-1765228499795-e58288bc382b?w=500",
//     rightImg:
//       "https://images.unsplash.com/photo-1765873360594-74e7962b0f8d?w=500",
//   },
//   {
//     name: "Dubai Marina",
//     leftImg:
//       "https://plus.unsplash.com/premium_photo-1749659663181-fadf1f3ed359?w=500",
//     rightImg:
//       "https://plus.unsplash.com/premium_photo-1765918654082-6e954f4f5cad?w=500",
//   },
//   {
//     name: "Palm Jumeirah",
//     leftImg:
//       "https://plus.unsplash.com/premium_photo-1764832200613-ace48762160e?w=500",
//     rightImg:
//       "https://plus.unsplash.com/premium_photo-1698516725398-4608251fd1ce?w=500",
//   },
//   {
//     name: "Business Bay",
//     leftImg:
//       "https://images.unsplash.com/photo-1766054910150-8f9bed0765e6?w=500",
//     rightImg:
//       "https://images.unsplash.com/photo-1761839257789-20147513121a?w=500",
//   },
//   {
//     name: "Dubai Hills Estate",
//     leftImg:
//       "https://images.unsplash.com/photo-1765447041709-9f1efbc81606?w=500",
//     rightImg:
//       "https://images.unsplash.com/photo-1761839258289-72f12b0de058?w=500",
//   },
// ];

// export default function PrimeLocations() {
//   const [activeIndex, setActiveIndex] = useState(0);

//   const sectionRef = useRef(null);

//   const leftImgRef = useRef(null);
//   const rightImgRef = useRef(null);
//   const listRefs = useRef([]);

//   /* ================= SCROLL INTRO ================= */

//   /* ================= IMAGE CHANGE PREMIUM TRANSITION ================= */
//   useEffect(() => {
//     gsap.fromTo(
//       leftImgRef.current,
//       { x: -40, opacity: 0, filter: "blur(6px)" },
//       {
//         x: 0,
//         opacity: 1,
//         filter: "blur(0px)",
//         duration: 0.8,
//         ease: "power3.out",
//       }
//     );

//     gsap.fromTo(
//       rightImgRef.current,
//       { x: 40, opacity: 0, filter: "blur(6px)" },
//       {
//         x: 0,
//         opacity: 1,
//         filter: "blur(0px)",
//         duration: 0.8,
//         ease: "power3.out",
//       }
//     );
//   }, [activeIndex]);

//   /* ================= SCROLL PARALLAX ================= */
//   useEffect(() => {
//     gsap.to(leftImgRef.current, {
//       y: -60,
//       scrollTrigger: {
//         trigger: sectionRef.current,
//         start: "top bottom",
//         end: "bottom top",
//         scrub: 1.2,
//       },
//     });

//     gsap.to(rightImgRef.current, {
//       y: -80,
//       scrollTrigger: {
//         trigger: sectionRef.current,
//         start: "top bottom",
//         end: "bottom top",
//         scrub: 1.2,
//       },
//     });
//   }, []);

//   /* ================= HOVER TEXT PREMIUM ================= */
//   const onHover = (idx) => {
//     setActiveIndex(idx);

//     gsap.to(listRefs.current[idx], {
//       scale: 1.15,
//       y: -6,
//       duration: 0.3,
//       ease: "power3.out",
//     });

//     listRefs.current.forEach((el, i) => {
//       if (i !== idx) {
//         gsap.to(el, {
//           scale: 1,
//           y: 0,
//           duration: 0.3,
//           ease: "power3.out",
//         });
//       }
//     });
//   };

//   return (
//     <section
//       ref={sectionRef}
//       className="py-20 bg-gray-50 overflow-hidden"
//     >
//       {/* Heading */}
//       <div className="text-center mb-10 px-4 md:px-0">
//         <h2 className="text-3xl md:text-5xl font-bold text-black">
//           Prime Locations We Serve
//         </h2>
//         <p className="mt-4 text-gray-500 max-w-5xl mx-auto">
//           Strategically Selected Destinations Across Dubai That Define Prestige,
//           Lifestyle Excellence, And Long-Term Investment Value.
//         </p>
//       </div>

//       {/* Content */}
//       <div className="relative flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 mt-16">
//         {/* Left Image */}
//         <img
//           ref={leftImgRef}
//           src={locations[activeIndex].leftImg}
//           className="w-48 md:w-64 rounded-xl shadow-xl object-cover"
//           alt=""
//         />

//         {/* Center List */}
//         <ul className="flex flex-col items-center gap-20">
//           {locations.map((loc, idx) => (
//             <li
//               key={loc.name}
//               ref={(el) => (listRefs.current[idx] = el)}
//               onMouseEnter={() => onHover(idx)}
//               className={`cursor-pointer text-xl md:text-4xl font-semibold transition-colors duration-300 ${
//                 activeIndex === idx
//                   ? "text-yellow-600"
//                   : "text-gray-300"
//               }`}
//             >
//               {loc.name}
//             </li>
//           ))}
//         </ul>

//         {/* Right Image */}
//         <img
//           ref={rightImgRef}
//           src={locations[activeIndex].rightImg}
//           className="w-36 md:w-48 rounded-xl shadow-xl object-cover"
//           alt=""
//         />
//       </div>
//     </section>
//   );
// }



// // MapLocations.jsx
// // import React, { useEffect, useRef, useState } from "react";
// // import { gsap } from "gsap";
// // import { ScrollTrigger } from "gsap/ScrollTrigger";
// // import Lenis from "@studio-freight/lenis";

// // gsap.registerPlugin(ScrollTrigger);

// // const LOCATIONS = [
// //   {
// //     id: 1,
// //     name: "Dubai Hills Estate",
// //     coords: { x: "60%", y: "40%" },
// //     image: "https://i.ibb.co/k8f3RkK/dubai-hills.jpg",
// //   },
// //   {
// //     id: 2,
// //     name: "Palm Jumeirah",
// //     coords: { x: "20%", y: "50%" },
// //     image: "https://i.ibb.co/Yyh8K3v/palm-jumeirah.jpg",
// //   },
// //   {
// //     id: 3,
// //     name: "Downtown Dubai",
// //     coords: { x: "40%", y: "20%" },
// //     image: "https://i.ibb.co/fp6nLdL/downtown.jpg",
// //   },
// //   {
// //     id: 4,
// //     name: "Business Bay",
// //     coords: { x: "50%", y: "35%" },
// //     image: "https://i.ibb.co/6bNf2Xf/business-bay.jpg",
// //   },
// // ];

// // export default function MapLocations() {
// //   const mapRef = useRef(null);
// //   const [activeId, setActiveId] = useState(null);

// //   useEffect(() => {
// //     const lenis = new Lenis({
// //       duration: 1.2,
// //       easing: (t) => t,
// //       smooth: true,
// //     });

// //     function raf(time) {
// //       lenis.raf(time);
// //       requestAnimationFrame(raf);
// //     }
// //     requestAnimationFrame(raf);

// //     const pins = gsap.utils.toArray(".pin");
// //     pins.forEach((pin, index) => {
// //       gsap.from(pin, {
// //         opacity: 0,
// //         scale: 0,
// //         duration: 0.6,
// //         delay: index * 0.2,
// //         scrollTrigger: {
// //           trigger: mapRef.current,
// //           start: "top 80%",
// //         },
// //       });
// //     });
// //   }, []);

// //   return (
// //     <div className="relative w-full h-screen overflow-hidden">
// //       <h2 className="absolute top-10 left-10 text-3xl md:text-5xl font-bold text-white z-20">
// //         Prime Locations We Serve
// //       </h2>
// //       <p className="absolute top-20 left-10 text-white z-20 max-w-md">
// //         Strategically Selected Destinations Across Dubai That Define Prestige,
// //         Lifestyle Excellence, And Long-Term Investment Value.
// //       </p>

// //       {/* Map */}
// //       <div
// //         ref={mapRef}
// //         className="w-full h-full bg-cover bg-center"
// //         style={{
// //           backgroundImage: `url('/mnt/data/1524e7fd-eb93-4592-bb77-71ae94db6f20.png')`,
// //         }}
// //       >
// //         {LOCATIONS.map((loc) => (
// //           <div
// //             key={loc.id}
// //             className="pin absolute w-10 h-10 bg-white rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-transform"
// //             style={{ left: loc.coords.x, top: loc.coords.y, transform: "translate(-50%, -50%)" }}
// //             onClick={() => setActiveId(loc.id)}
// //           >
// //             <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>

// //             {/* Info Card */}
// //             {activeId === loc.id && (
// //               <div className="absolute top-0 left-full ml-4 w-72 bg-white rounded-xl shadow-lg p-3 z-30">
// //                 <img src={loc.image} alt={loc.name} className="rounded-lg w-full h-36 object-cover" />
// //                 <h3 className="mt-2 font-bold text-black">{loc.name}</h3>
// //               </div>
// //             )}
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const locations = [
  {
    name: "Downtown Dubai",
    leftImg:
      "https://plus.unsplash.com/premium_photo-1765228499795-e58288bc382b?w=500",
    rightImg:
      "https://images.unsplash.com/photo-1765873360594-74e7962b0f8d?w=500",
  },
  {
    name: "Dubai Marina",
    leftImg:
      "https://plus.unsplash.com/premium_photo-1749659663181-fadf1f3ed359?w=500",
    rightImg:
      "https://plus.unsplash.com/premium_photo-1765918654082-6e954f4f5cad?w=500",
  },
  {
    name: "Palm Jumeirah",
    leftImg:
      "https://plus.unsplash.com/premium_photo-1764832200613-ace48762160e?w=500",
    rightImg:
      "https://plus.unsplash.com/premium_photo-1698516725398-4608251fd1ce?w=500",
  },
  {
    name: "Business Bay",
    leftImg:
      "https://images.unsplash.com/photo-1766054910150-8f9bed0765e6?w=500",
    rightImg:
      "https://images.unsplash.com/photo-1761839257789-20147513121a?w=500",
  },
  {
    name: "Dubai Hills Estate",
    leftImg:
      "https://images.unsplash.com/photo-1765447041709-9f1efbc81606?w=500",
    rightImg:
      "https://images.unsplash.com/photo-1761839258289-72f12b0de058?w=500",
  },
];

export default function PrimeLocations() {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef(null);
  const leftImgRef = useRef(null);
  const rightImgRef = useRef(null);
  const listRefs = useRef([]);

  /* IMAGE CHANGE ANIMATION */
  useEffect(() => {
    gsap.fromTo(
      leftImgRef.current,
      { x: -40, opacity: 0, filter: "blur(6px)" },
      { x: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }
    );

    gsap.fromTo(
      rightImgRef.current,
      { x: 40, opacity: 0, filter: "blur(6px)" },
      { x: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }
    );
  }, [activeIndex]);

  /* PARALLAX */
  useEffect(() => {
    gsap.to(leftImgRef.current, {
      y: -60,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    });

    gsap.to(rightImgRef.current, {
      y: -80,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    });
  }, []);

  const onHover = (idx) => {
    setActiveIndex(idx);

    gsap.to(listRefs.current[idx], {
      scale: 1.15,
      y: -6,
      duration: 0.3,
      ease: "power3.out",
    });

    listRefs.current.forEach((el, i) => {
      if (i !== idx) {
        gsap.to(el, {
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "power3.out",
        });
      }
    });
  };

  return (
    // this is my code and i want to make this only responsive becouse all is good but i want only responsive this so give me code 

    <section
      ref={sectionRef}
      className="py-14 sm:py-16 md:py-20 bg-gray-50 overflow-hidden"
    >
      {/* Heading */}
      <div className="text-center mb-8 sm:mb-10 px-4">
        <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-black">
          Prime Locations We Serve
        </h2>
        <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-gray-500 max-w-5xl mx-auto">
          Strategically selected neighborhoods that offer luxury living and strong investment potential.
        </p>
      </div>

      {/* Content */}
      <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 sm:gap-10 md:gap-16 lg:gap-20 mt-10 sm:mt-14 px-4">
        {/* Left Image */}
        <img
          ref={leftImgRef}
          src={locations[activeIndex].leftImg}
          className="
             w-36 sm:w-44 md:w-56 lg:w-64
            rounded-xl shadow-xl object-cover
          "
          alt=""
        />

        {/* Center List */}
        <ul className="flex flex-col items-center gap-6 sm:gap-10 md:gap-16">
          {locations.map((loc, idx) => (
            <li
              key={loc.name}
              ref={(el) => (listRefs.current[idx] = el)}
              onMouseEnter={() => onHover(idx)}
              onClick={() => onHover(idx)} // 👈 mobile support
              className={`
                cursor-pointer
                text-lg sm:text-2xl md:text-4xl
                font-semibold transition-colors duration-300
                ${activeIndex === idx ? "text-yellow-600" : "text-gray-300"}
              `}
            >
              {loc.name}
            </li>
          ))}
        </ul>

        {/* Right Image */}
        <img ref={rightImgRef} src={locations[activeIndex].rightImg} className=" w-28 sm:w-36 md:w-44 lg:w-48 h-auto rounded-xl shadow-xl object-cover " alt="" />
      </div>
    </section>
  );
}
