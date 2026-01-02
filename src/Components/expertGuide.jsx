// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { Icon } from "@iconify/react";

// gsap.registerPlugin(ScrollTrigger);

// export default function ExpertGuide() {
//     const sectionRef = useRef(null);
//     const headingRef = useRef(null);
//     const subRef = useRef(null);
//     const btnRef = useRef(null);
//     const bgRef = useRef(null);

//     useEffect(() => {
//         const tl = gsap.timeline({
//             scrollTrigger: {
//                 trigger: sectionRef.current,
//                 start: "top center",
//             },
//         });

//         tl.fromTo(
//             bgRef.current,
//             { opacity: 0, scale: 1.1 },
//             { opacity: 1, scale: 1, duration: 1.8, ease: "power3.out" }
//         )
//             .fromTo(
//                 headingRef.current,
//                 { y: 80, opacity: 0 },
//                 { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
//                 "-=1.2"
//             )
//             .fromTo(
//                 subRef.current,
//                 { y: 40, opacity: 0 },
//                 { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
//                 "-=0.8"
//             )
//             .fromTo(
//                 btnRef.current,
//                 { scale: 0.85, opacity: 0 },
//                 { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.6)" },
//                 "-=0.6"
//             );
//     }, []);

//     return (
//         <section
//             ref={sectionRef}
//             className="relative py-48 flex items-center justify-center text-center px-6"
//         >
//             {/* Background */}
//             <div
//                 ref={bgRef}
//                 className="absolute inset-0 bg-cover bg-center opacity-0"
//                 style={{
//                     backgroundImage:
//                         "url('https://api.visko.group/public/assets/img/uploads/ticket-docs/1766406583_c6a18a4c85027e9d0be1.png')",
//                 }}
//             />
//             <div className="absolute inset-0 bg-black/60" />

//             {/* Content */}
//             <div className="relative z-10 max-w-5xl">
//                 <h3
//                     ref={headingRef}
//                     className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-wide leading-tight text-white"
//                 >
//                     Start Your Dubai Property
//                     <br />
//                     <span className="mt-2 inline-block">Journey With Visko</span>
//                 </h3>

//                 <p
//                     ref={subRef}
//                     className="mt-6 text-sm md:text-lg text-gray-300 tracking-wide"
//                 >
//                     Let Our Experts Guide You To The Perfect Property Investment
//                 </p>

//                 <div ref={btnRef} className="mt-10 flex justify-center">

//                     <button
//                         className=" cursor-pointer border border-white/40 relative bg-white/10 py-3.5 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]"
//                     >
//                         <div className="absolute flex px-1 py-0.5 justify-start items-center inset-0">
//                             <div className="w-[0%] group-hover:w-full transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]"></div>
//                             <div className="rounded-full shrink-0 flex justify-center items-center shadow-[inset_1px_-1px_3px_0_black] h-full aspect-square   bg-[#d7aC61] text-white text-sm font-medium
//                hover:bg-[#C0934C] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:bg-black">
//                                 <div className=" text-black group-hover:text-white group-hover:-rotate-45 transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]">
//                                     <Icon icon="mdi:arrow-right" className="w-full h-full text-2xl" />
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="pl-[3.4rem] pr-[1.1rem] group-hover:pl-[1.1rem] group-hover:pr-[3.4rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
//                             Book A Consultation
//                         </div>
//                     </button>

//                 </div>
//             </div>
//         </section>
//     );
// }

// // this is not working add init page slide time animation transtiotion so give me full code and added init gsap animation 



import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@iconify/react";

gsap.registerPlugin(ScrollTrigger);

export default function ExpertGuide() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);
  const btnRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    // Initial page load animation
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );

    // Scroll-triggered animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top center",
      },
    });

    gsap.fromTo(
      bgRef.current,
      { scale: 1.15, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    )

    tl.fromTo(
      bgRef.current,
      { opacity: 0, scale: 1.1 },
      { opacity: 1, scale: 1, duration: 1.8, ease: "power3.out" }
    )
      .fromTo(
        headingRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
        "-=1.2"
      )
      .fromTo(
        subRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.8"
      )
      .fromTo(
        btnRef.current,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.6)" },
        "-=0.6"
      );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative
    min-h-[100vh]
    flex items-center justify-center
    text-center
    px-4 sm:px-6 lg:px-10
    py-12 sm:py-32 lg:py-48"
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center opacity-0 scale-110"
        style={{
          backgroundImage:
            "url('https://api.visko.group/public/assets/img/uploads/ticket-docs/1766406583_c6a18a4c85027e9d0be1.png')",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <h3
          ref={headingRef}
          className="text-2xl
        sm:text-3xl
        md:text-5xl
        lg:text-6xl
        font-semibold
        tracking-wide
        leading-snug
        text-white"
        >
          Begin Your Dubai Property
          <br />
          <span className="mt-2 inline-block">Journey With Visko</span>
        </h3>

        <p
          ref={subRef}
          className="mt-5 sm:mt-6 md:px-0 px-12
        text-sm sm:text-base md:text-lg
        text-gray-300
        tracking-wide
        max-w-xl sm:max-w-2xl md:max-w-4xl
        mx-auto"
        >
          Connect with our experienced advisors and gain access to Dubai’s most promising residential, commercial, and investment opportunities—carefully selected to match your goals.
        </p>

        <div ref={btnRef} className="mt-8 sm:mt-10 flex justify-center">
          <button
            className="cursor-pointer
          border border-white/40
          relative
          bg-white/10
          py-3 sm:py-3.5
          rounded-full
          min-w-[8.5rem]
          min-h-[2.92rem]
          group
          flex items-center justify-start
          hover:bg-white hover:text-black
          transition-all
          duration-[0.8s]
          ease-[cubic-bezier(0.510,0.026,0.368,1.016)]
          shadow-[inset_1px_2px_5px_#00000080]"
          >
            <div className="absolute flex px-1 py-0.5 justify-start items-center inset-0">
              <div className="w-[0%] group-hover:w-full transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]"></div>
              <div className="rounded-full shrink-0 flex justify-center items-center shadow-[inset_1px_-1px_3px_0_black] h-full aspect-square bg-gradient-to-r from-[#d7aC61] to-[#c0934c] text-white text-sm font-medium transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:bg-black">
                <div className="text-black group-hover:text-white group-hover:-rotate-45 transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]">
                  <Icon icon="mdi:arrow-right" className="text-2xl" />
                </div>
              </div>
            </div>
            <div className="pl-[3.4rem] pr-[1.1rem] group-hover:pl-[1.1rem] group-hover:pr-[3.4rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
              Book A Consultation
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

// and i want to my hero section according added init preimum aniamtion transition