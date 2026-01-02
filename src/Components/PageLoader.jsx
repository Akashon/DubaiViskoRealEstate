// import { useEffect, useRef, useState } from "react";
// import { gsap } from "gsap";


// export default function PageLoader({ loadingTime = 2500, children }) {
//   const [loading, setLoading] = useState(true);
//   const loaderRef = useRef(null);
//   const lettersRef = useRef([]);
//   const contentRef = useRef(null);
  

//   const letters = [
//     { char: "L" },
//     { char: "o" },
//     { char: "a" },
//     { char: "d" },
//     { char: "i" },
//     { char: "n" },
//     { char: "g" },
//     { char: "." },
//     { char: "." },
//   ];

//   useEffect(() => {
//     const tl = gsap.timeline();

//     // 1️⃣ Animate letters in sequence
//     tl.to(lettersRef.current, {
//       opacity: 1,
//       y: 0,
//       scale: 1.2,
//       stagger: 0.15,
//       duration: 0.6,
//       ease: "power3.out",
//       onComplete: () => {
//         gsap.to(lettersRef.current, {
//           textShadow: "0 0 20px #d7ac61, 0 0 40px #ffd700",
//           duration: 0.8,
//           yoyo: true,
//           repeat: -1,
//           ease: "sine.inOut",
//         });
//       },
//     });

//     // 2️⃣ Hide loader and reveal main content after loadingTime
//     const timer = setTimeout(() => {
//       const revealTl = gsap.timeline({
//         onComplete: () => setLoading(false),
//       });

//       // Animate loader scale out (like closing book)
//       revealTl.to(loaderRef.current, {
//         scaleX: 0,
//         transformOrigin: "center",
//         duration: 0.8,
//         ease: "power3.inOut",
//       });

//       // Animate main content scale in (like opening book)
//       revealTl.fromTo(
//         contentRef.current,
//         { opacity: 0, scaleX: 0, transformOrigin: "center" },
//         { opacity: 1, scaleX: 1, duration: 1.2, ease: "power3.inOut" },
//         "-=0.4" // overlap slightly with loader animation
//       );
//     }, loadingTime);

//     return () => clearTimeout(timer);
//   }, [loadingTime]);

//   return (
//     <>
//       {/* Loader */}
//       {loading && (
//         <div
//           ref={loaderRef}
//           className="fixed inset-0 flex items-center justify-center bg-black z-50 overflow-hidden"
//         >
//           <div className="flex space-x-2 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-widest text-[#d7ac61]">
//             {letters.map((item, idx) => (
//               <span
//                 key={idx}
//                 ref={(el) => (lettersRef.current[idx] = el)}
//                 className="opacity-0 transform -translate-y-5 inline-block"
//               >
//                 {item.char}
//               </span>
//             ))}
//           </div>
//         </div>
//       )}

//     </>
//   );
// }


import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

export default function PageLoader({ loadingTime = 2500, onComplete }) {
  const [loading, setLoading] = useState(true)
  const loaderRef = useRef(null)
  const lettersRef = useRef([])

  const letters = ["L", "o", "a", "d", "i", "n", "g", ".", "."]

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      // 🔹 Letters intro
      tl.fromTo(
        lettersRef.current,
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1.1,
          stagger: 0.15,
          duration: 0.6,
          ease: "power3.out",
        }
      )

      // 🔹 Glow loop
      tl.to(lettersRef.current, {
        textShadow: "0 0 20px #d7ac61, 0 0 40px #ffd700",
        duration: 0.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      })

      // 🔹 Exit loader after loadingTime
      gsap.delayedCall(loadingTime / 1000, () => {
        gsap.to(loaderRef.current, {
          scaleY: 0,
          transformOrigin: "top",
          duration: 1,
          ease: "power4.inOut",
          onComplete: () => {
            setLoading(false)
            onComplete?.()
          },
        })
      })
    })

    return () => ctx.revert()
  }, [loadingTime, onComplete])

  if (!loading) return null

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden"
    >
      <div className="flex gap-2 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-widest text-[#d7ac61]">
        {letters.map((char, i) => (
          <span
            key={i}
            ref={(el) => (lettersRef.current[i] = el)}
            className="inline-block"
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  )
}
