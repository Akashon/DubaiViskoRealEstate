

// section open time smooth animation transition add init and give me full code

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ArchitectureHero() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const topTrackRef = useRef(null);
  const bottomTrackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // IMAGE ENTRY
      gsap.fromTo(
        imageRef.current,
        { scale: 0.85, y: 100, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 1.4,
          ease: "power4.out",
        }
      );

      // TOP TEXT LOOP
      gsap.to(topTrackRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 22,
        repeat: -1,
      });

      // BOTTOM TEXT LOOP
      gsap.to(bottomTrackRef.current, {
        xPercent: 50,
        ease: "none",
        duration: 22,
        repeat: -1,
      });

      // SCROLL DISAPPEAR
      gsap.to(imageRef.current, {
        y: -160,
        opacity: 0,

      });

      // gsap.to(topTrackRef.current, {
      //   y: -100,
      //   opacity: 0,
      //   scrollTrigger: {
      //     trigger: containerRef.current,
      //     start: "top top",
      //     end: "center top",
      //     scrub: true,
      //   },
      // });

      // gsap.to(bottomTrackRef.current, {
      //   y: 200,
      //   opacity: 0,
      //   scrollTrigger: {
      //     trigger: containerRef.current,
      //     start: "top top",
      //     end: "center top",
      //     scrub: true,
      //   },
      // });
    }, containerRef);

    // Floating image
    gsap.to(imageRef.current, {
      y: 8,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-32 w-full overflow-hidden bg-[#f6efe6] flex items-center justify-center"
    >
      {/* TOP 3D TEXT */}
      <div className="absolute top-12 w-[200%] overflow-hidden z-20">
        <div
          ref={topTrackRef}
          className="flex whitespace-nowrap
          text-[14vw] sm:text-[11vw] md:text-[8vw]
          font-extrabold tracking-[0.25em]
          text-3d-glass "
        >
          {/* <span className="mr-24">THE</span>
          <span className="mr-24">VISKO</span>
                    <span className="mr-24 text-[#443935]">VISKO</span>

          <span className="mr-24">REAL ESTATE</span>
          <span className="mr-24">ARCHITECTURE</span> */}
          <span className="mr-24">THE</span>
          <span className="mr-24">VISKO</span>
          <span className="mr-24 text-[#7b6a60]">VISKO</span>
          <span className="mr-24">REAL&nbsp;ESTATE</span>
          <span className="mr-24">ARCHITECTURE</span>
        </div>
      </div>

      {/* CENTER IMAGE */}
      <div
        ref={imageRef}
        className="relative z-10 w-[90%] sm:w-[70%] md:w-[55%] lg:w-[40%]"
      >
        <img
          src="https://hvillas.dexignzone.com/tailwind/demo/assets/images/3dhouse.webp"
          alt="Architecture Building"
          className="w-full h-96 object-contain
          drop-shadow-[0_60px_60px_rgba(0,0,0,0.35)]"
        />
      </div>

      {/* BOTTOM 3D OUTLINE TEXT */}
      <div className="absolute bottom-6 w-[220%] overflow-hidden pointer-events-none">
        <div
          ref={bottomTrackRef}
          className="flex whitespace-nowrap
          text-[14vw] sm:text-[11vw] md:text-[8vw]
          font-extrabold tracking-[0.25em]
          text-3d-outline-glass"
        >
          <span className="mr-24">THE</span>
          <span className="mr-24 text-[#c98a4a]">VISKO</span>
          <span className="mr-24">REAL&nbsp;ESTATE</span>
          <span className="mr-24">ARCHITECTURE</span>
        </div>
      </div>
    </section>
  );
}
