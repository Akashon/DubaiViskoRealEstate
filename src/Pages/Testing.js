// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const CARDS = [
//   {
//     title: "Strategy & Planning",
//     desc: "We help you define a clear roadmap for growth with data-driven insights.",
//     image:
//       "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
//     bg: "bg-[#111]",
//   },
//   {
//     title: "Creative Design",
//     desc: "Beautiful, usable interfaces designed to convert and engage users.",
//     image:
//       "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
//     bg: "bg-[#1a1a1a]",
//   },
//   {
//     title: "Development",
//     desc: "Fast, scalable and modern applications built with best practices.",
//     image:
//       "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
//     bg: "bg-[#222]",
//   },
//   {
//     title: "Launch & Growth",
//     desc: "We optimize, scale and support your product after launch.",
//     image:
//       "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1400&q=80",
//     bg: "bg-[#2a2a2a]",
//   },
// ];

// export default function WipeSection() {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const tl = gsap.timeline({
//         defaults: { ease: "none" },
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: "top top",
//           end: () => window.innerHeight * 5 + " top",
//           scrub: 5,
//           pin: true,
//           markers: true,
//         },
//       });

//       tl.from(".wipe-card:not(:first-child)", {
//         clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
//         duration: 1,
//         stagger: 2,
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <>
//       {/* Spacer before */}
//       <div className="h-screen flex items-center justify-center bg-gray-100">
//         <h1 className="text-4xl font-bold">Scroll Down</h1>
//       </div>

//       {/* WIPE SECTION */}
//       <section
//         ref={sectionRef}
//         className="relative h-screen w-full overflow-hidden"
//       >
//         {CARDS.map((card, i) => (
//           <div
//             key={i}
//             className={`wipe-card absolute inset-0 ${card.bg}`}
//           >
//             <div className="h-full max-w-7xl mx-auto px-6 flex items-center">
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
//                 {/* TEXT */}
//                 <div className="text-white space-y-6">
//                   <h2 className="text-4xl lg:text-5xl font-bold">
//                     {card.title}
//                   </h2>
//                   <p className="text-lg text-gray-300 max-w-xl">
//                     {card.desc}
//                   </p>
//                 </div>

//                 {/* IMAGE */}
//                 <div className="w-full h-[300px] lg:h-[450px] rounded-2xl overflow-hidden">
//                   <img
//                     src={card.image}
//                     alt={card.title}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </section>

//       {/* Spacer after */}
//       <div className="h-screen flex items-center justify-center bg-gray-100">
//         <h1 className="text-4xl font-bold">End</h1>
//       </div>
//     </>
//   );
// }

// this is good but some seciton card like 2,3,4 not show and redirect this 5 init and 2,3,4 is show blank
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    title: "Strategy & Planning",
    desc: "We help you define a clear roadmap for growth with data-driven insights.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
    bg: "bg-[#111]",
  },
  {
    title: "Creative Design",
    desc: "Beautiful, usable interfaces designed to convert and engage users.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    bg: "bg-[#1a1a1a]",
  },
  {
    title: "Development",
    desc: "Fast, scalable and modern applications built with best practices.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
    bg: "bg-[#222]",
  },
  {
    title: "Launch & Growth",
    desc: "We optimize, scale and support your product after launch.",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1400&q=80",
    bg: "bg-[#2a2a2a]",
  },
];

export default function WipeSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".wipe-card");
      
      // ✅ Set initial state
      gsap.set(cards, {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"
      });
      
      // ✅ Make first card visible
      gsap.set(cards[0], {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
      });

      // ✅ Create a MASTER timeline with proper stagger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${cards.length * 100}vh`, // Dynamic end based on cards
          scrub: 1,
          pin: true,
          markers: true,
          anticipatePin: 1,
        }
      });

      // ✅ Add each card animation to timeline with proper offset
      cards.slice(1).forEach((card, index) => {
        // Each animation starts after previous one
        tl.to(card, {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 1,
          ease: "none"
        }, index); // Stagger by index
      });

      // ✅ Add cleanup to hide previous cards (optional)
      cards.slice(0, -1).forEach((card, index) => {
        tl.to(card, {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          duration: 0.3,
          ease: "none"
        }, index + 0.7); // Start hiding slightly after next appears
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-4xl font-bold">Scroll Down</h1>
      </div>

      <section
        ref={sectionRef}
        className="relative h-screen w-full overflow-hidden bg-black"
      >
        {CARDS.map((card, i) => (
          <div
            key={i}
            className={`wipe-card absolute inset-0 ${card.bg}`}
            ref={el => cardsRef.current[i] = el}
          >
            <div className="h-full max-w-7xl mx-auto px-6 flex items-center">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
                <div className="text-white space-y-6">
                  <h2 className="text-4xl lg:text-5xl font-bold">
                    {card.title}
                  </h2>
                  <p className="text-lg text-gray-300 max-w-xl">
                    {card.desc}
                  </p>
                </div>
                <div className="w-full h-[300px] lg:h-[450px] rounded-2xl overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <div className="h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-4xl font-bold">End</h1>
      </div>
    </>
  );
}