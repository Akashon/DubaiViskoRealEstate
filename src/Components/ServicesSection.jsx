
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@iconify/react";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    step: "01",
    icon: "🟢",
    title: "Business Leasing & Development",
    description:
      "We assist businesses in finding flexible office, retail, and commercial spaces that suit their operational needs, team size, and budget. From short-term leasing to long-term development opportunities, we help you choose spaces that can grow with your business.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    step: "02",
    icon: "🔵",
    title: "Corporate Expansion Solutions",
    description:
      "Expanding in Dubai requires the right location and strategic planning. We guide companies through high-potential business districts and growth-focused areas, offering expert advisory to support smooth and well-planned expansion.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
  },
  {
    step: "03",
    icon: "🟣",
    title: "Digital Infrastructure. ",
    description:
      "Our commercial property portfolio includes spaces equipped with modern connectivity, smart building features, and efficient infrastructure—ensuring your business stays connected, productive, and future-ready.",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1400&q=80",
  },
  {
    step: "04",
    icon: "🟡",
    title: "Enterprise Consulting",
    description:
      "From identifying the right property to handling documentation and compliance, we manage the entire process end to end. Our team ensures a hassle-free experience, allowing you to focus on running your business while we take care of the real estate details.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function ServicesSection({ onServiceChange }) {
  const [active, setActive] = useState(0);
  const sectionsRef = useRef([]);
  const contentRef = useRef([]);
  const imageRef = useRef([]);
  const shimmerRef = useRef([]);
  const sectionRefs = useRef([])
  const sectionWrapRef = useRef(null);
  const leftRef = useRef(null);
  const stepsRef = useRef(null);

  useEffect(() => {
    sectionRefs.current.forEach((section, i) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i),
      })
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.set(sectionWrapRef.current, {
        perspective: 1200,
      });

      /* ========== SECTION PIN FEEL ========== */
      ScrollTrigger.create({
        trigger: sectionWrapRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      });

      sectionsRef.current.forEach((section, i) => {

        /* ===== CARD ENTRY : FLOAT + DEPTH ===== */
        gsap.fromTo(
          contentRef.current[i],
          { y: 160, opacity: 0, rotateX: 12, transformOrigin: "center top", filter: "blur(20px)", },
          {
            y: 0, opacity: 1, rotateX: 0, filter: "blur(0px)", duration: 1.4, ease: "power4.out",
            scrollTrigger: { trigger: section, start: "top 95%", },
          }
        );

        /* ===== IMAGE CINEMATIC MASK REVEAL ===== */
        gsap.fromTo(
          imageRef.current[i],
          { clipPath: "inset(0 0 100% 0)", scale: 1.2, },
          {
            clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1.6, ease: "power4.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
            },
          }
        );

        /* ===== MICRO FLOAT PARALLAX ===== */
        gsap.to(imageRef.current[i], {
          y: -60, ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true, },
        });

        /* ===== ACTIVE STATE ===== */
        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onEnter: () => activate(i),
          onEnterBack: () => activate(i),
        });
      });

      function activate(index) {
        setActive(index);
        onServiceChange?.(index);

        /* ===== SHIMMER ===== */
        gsap.fromTo(
          shimmerRef.current[index],
          { x: "-120%" },
          {
            x: "140%",
            duration: 1.6,
            ease: "power2.out",
          }
        );

        /* ===== CARD FLOAT BOOST ===== */
        gsap.to(contentRef.current[index], {
          y: -12,
          scale: 1.02,
          duration: 0.6,
          ease: "power3.out",
        });

        /* ===== STEP PULSE ===== */
        gsap.fromTo(
          stepsRef.current.children[index],
          { boxShadow: "0 0 0 co934c" },
          {
            boxShadow: "0 0 40px #d7ac61",
            duration: 0.8,
            yoyo: true,
            repeat: 1,
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);


  useEffect(() => {
    sectionsRef.current.forEach((_, i) => {
      // ENTRY ANIMATION
      gsap.fromTo(
        contentRef.current[i],
        { y: 120, opacity: 0, filter: "blur(18px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionsRef.current[i],
            start: "top 95%",
          },
        }
      );

      // MICRO PARALLAX IMAGE
      gsap.to(imageRef.current[i], {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: sectionsRef.current[i],
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // ACTIVE STATE
      ScrollTrigger.create({
        trigger: sectionsRef.current[i],
        start: "top center",
        end: "bottom center",
        onEnter: () => activate(i),
        onEnterBack: () => activate(i),
      });
    });

    function activate(index) {
      setActive(index);
      onServiceChange?.(index);

      // GOLD SHIMMER
      gsap.fromTo(
        shimmerRef.current[index],
        { x: "-120%" },
        {
          x: "120%",
          duration: 1.4,
          ease: "power2.out",
        }
      );
    }

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <>
      <section className=""
      // ref={sectionWrapRef}
      >
        <div className="bg-[#0A0A0A] text-white py-16 sm:py-20 md:py-24 ">
          {/* <div className="absolute -top-40 -left-40 w-[520px] h-[520px] bg-[#d7ac61]/10 rounded-full blur-[180px]" />
          <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-[#d7ac61]/5 rounded-full blur-[160px]" /> */}
          <div className="absolute -top-40 -left-40 w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] md:w-[520px] md:h-[520px] bg-[#d7ac61]/10 rounded-full blur-[120px] sm:blur-[140px] md:blur-[180px]" />
          <div className="absolute bottom-0 right-0 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] md:w-[420px] md:h-[420px] bg-[#d7ac61]/5 rounded-full blur-[120px] sm:blur-[140px] md:blur-[160px]" />

          <div className="mx-auto px-4 sm:px-6 lg:px-24 mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-10 sm:gap-16 lg:gap-20">
            {/* LEFT FIXED */}
            <div ref={leftRef} className="lg:flex flex-col sticky top-20 self-start perspective-[1200px] hidden lg:block"
            // hidden lg:flex flex-col sticky top-40 self-start perspective-[1200px]
            >
              <span ref={el => (leftRef.currentLabel = el)} className="text-[#d7ac61] tracking-[0.35em] text-xs mb-5 overflow-hidden" >
                • PREMIUM SERVICES
              </span>

              <h2
                ref={el => (leftRef.currentTitle = el)}
                className="
                text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 sm:mb-10 overflow-hidden"
              >
                Crafted for modern businesses
              </h2>
              <div className="flex justify-start">
                <button ref={el => (leftRef.currentBtn = el)}
                  className=" cursor-pointer border border-white/40 relative bg-white/10 py-3.5 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]"
                >
                  <div className="absolute flex px-1 py-0.5 justify-start items-center inset-0">
                    <div className="w-[0%] group-hover:w-full transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]"></div>
                    <div className="rounded-full shrink-0 flex justify-center items-center shadow-[inset_1px_-1px_3px_0_black] h-full aspect-square bg-gradient-to-r from-[#d7aC61] to-[#c0934c] text-white text-sm font-medium
               transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:bg-black">
                      <div className=" text-black group-hover:text-white group-hover:-rotate-45 transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]">
                        <Icon icon="mdi:arrow-right" className="w-full h-full text-2xl" />
                      </div>
                    </div>
                  </div>
                  <div className="pl-[3.4rem] pr-[1.1rem] group-hover:pl-[1.1rem] group-hover:pr-[3.4rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
                    Book A Consultation
                  </div>
                </button>
              </div>
            </div>


            {/* RIGHT */}
            <div className="relative space-y-8 sm:space-y-10">
              {/* <div className=" sticky top-0 z-20 h-[140px] bg-[#0A0A0A] bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/95 to-transparent pointer-events-none"/> */}
              {/* STEP NUMBERS */}
              <div
                ref={stepsRef}
                className="flex gap-4 sm:gap-6 lg:gap-10 sticky top-20 sm:top-24 z-30 bg-black/50 backdrop-blur-xl px-4 sm:px-7 py-2 sm:py-3 rounded-full w-fit border border-white/10 overflow-x-auto">
                {SERVICES.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      sectionsRef.current[idx].scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      })
                    }
                    className={`tab relative text-sm font-semibold tracking-widest transition-all duration-300 ${active === idx ? "text-[#d7ac61] scale-110" : "text-gray-500"
                      }`}
                  >
                    {item.step}
                    {active === idx && (
                      <>
                        <span className="
                        absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 sm:w-8 h-[2px] bg-[#d7ac61] rounded-full" />
                        <span className="absolute inset-0 -z-10 blur-xl bg-[#d7ac61]/20 rounded-full" />
                      </>

                    )}
                  </button>
                ))}
              </div>

              {SERVICES.map((item, idx) => (
                <div key={idx} ref={(el) => (sectionsRef.current[idx] = el)}>
                  <div
                    ref={(el) => (contentRef.current[idx] = el)}
                    className={`relative overflow-hidden rounded-[30px] sm:rounded-[35px] lg:rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 sm:p-10 lg:p-12 transition-all duration-700 ${active === idx ? "shadow-[0_60px_180px_rgba(212,175,55,0.25)]" : "shadow-[0_40px_120px_rgba(0,0,0,0.85)]"}`}
                  >
                    {/* GOLD SHIMMER LAYER */}
                    <span
                      ref={(el) => (shimmerRef.current[idx] = el)}
                      className="pointer-events-none absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#d7ac61]/30 to-transparent opacity-70"
                    />

                    <h3 className="text-xl sm:text-2xl font-medium mb-4 sm:mb-6">
                      {item.title}
                    </h3>

                    <p className="text-gray-300 max-w-full sm:max-w-2xl mb-4 sm:mb-8">
                      {item.description}
                    </p>

                    <div
                      ref={(el) => (imageRef.current[idx] = el)}
                      className="rounded-xl sm:rounded-2xl overflow-hidden"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-[220px] sm:h-[280px] md:h-[320px] lg:h-[340px] object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>


          </div>
        </div>
      </section>
    </>
  );
}

