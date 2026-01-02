import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import { Icon } from "@iconify/react";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
gsap.registerPlugin(ScrollTrigger);
// DEVELOPER BY AREA SECTION
const AREAS = [
  "Downtown Dubai",
  "Dubai Marina",
  "Palm Jumeirah",
  "JVC",
  "Dubai Hills",
];

const areaDevelopers = [
  {
    name: "Aldar Properties",
    experience: "20+ Years",
    projects: "67 Total Projects",
  },
  {
    name: "Azizi Developments",
    experience: "11+ Years",
    projects: "43 Total Projects",
  },
  {
    name: "Binghatti Developers",
    experience: "13+ Years",
    projects: "52 Total Projects",
  },
  {
    name: "Dubai Properties",
    experience: "18+ Years",
    projects: "52 Total Projects",
  },
];

const allDevelopers = [
  {
    name: "EMAAR",
    tagline: "Luxury Residential & Commercial Spaces",
    experience: "25+ Years",
    locations: ["Dubai Hills", "Business Bay"],
    projects: "43 Total Projects",
    logo: "https://media.istockphoto.com/id/1313644269/vector/gold-and-silver-circle-star-logo-template.jpg?s=612x612&w=0&k=20&c=hDqCI9qTkNqNcKa6XS7aBim7xKz8cZbnm80Z_xiU2DI=",
    image: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1",
  },
  {
    name: "DAMAC Properties",
    tagline: "Luxury Residential & Commercial Spaces",
    experience: "25+ Years",
    locations: ["Dubai Hills", "Business Bay"],
    projects: "43 Total Projects",
    logo: "https://media.istockphoto.com/id/1313644269/vector/gold-and-silver-circle-star-logo-template.jpg?s=612x612&w=0&k=20&c=hDqCI9qTkNqNcKa6XS7aBim7xKz8cZbnm80Z_xiU2DI=",
    image: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1",
  },
  {
    name: "NAKHEEL",
    tagline: "Luxury Residential & Commercial Spaces",
    experience: "25+ Years",
    locations: ["Dubai Hills", "Business Bay"],
    projects: "43 Total Projects",
    logo: "https://media.istockphoto.com/id/1313644269/vector/gold-and-silver-circle-star-logo-template.jpg?s=612x612&w=0&k=20&c=hDqCI9qTkNqNcKa6XS7aBim7xKz8cZbnm80Z_xiU2DI=",
    image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
  },
  {
    name: "SOBHA",
    tagline: "Luxury Residential & Commercial Spaces",
    experience: "25+ Years",
    locations: ["Dubai Hills", "Business Bay"],
    projects: "43 Total Projects",
    logo: "https://media.istockphoto.com/id/1313644269/vector/gold-and-silver-circle-star-logo-template.jpg?s=612x612&w=0&k=20&c=hDqCI9qTkNqNcKa6XS7aBim7xKz8cZbnm80Z_xiU2DI=",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6",
  },
  {
    name: "MERAAS",
    tagline: "Luxury Residential & Commercial Spaces",
    experience: "25+ Years",
    locations: ["Dubai Hills", "Business Bay"],
    projects: "43 Total Projects",
    logo: "https://media.istockphoto.com/id/1313644269/vector/gold-and-silver-circle-star-logo-template.jpg?s=612x612&w=0&k=20&c=hDqCI9qTkNqNcKa6XS7aBim7xKz8cZbnm80Z_xiU2DI=",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
];

const developers = [
  {
    name: "DAMAC Properties",
    tagline: "Luxury Residential & Commercial Spaces",
    experience: "25+ Years",
    locations: ["Dubai Hills", "Business Bay"],
    projects: "Burj Khalifa, Dubai Mall, Dubai Marina",
    logo: "https://media.istockphoto.com/id/1313644269/vector/gold-and-silver-circle-star-logo-template.jpg?s=612x612&w=0&k=20&c=hDqCI9qTkNqNcKa6XS7aBim7xKz8cZbnm80Z_xiU2DI=",
    image: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1",
  },
  {
    name: "Nakheel",
    tagline: "Iconic Island Developments",
    experience: "22+ Years",
    locations: ["Palm Jumeirah", "Deira Islands"],
    projects: "Palm Jumeirah, The World Islands, Dragon City",
    logo: "https://upload.wikimedia.org/wikipedia/en/6/63/Nakheel_logo.png",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    name: "Emaar",
    tagline: "Premium Lifestyle Communities",
    experience: "30+ Years",
    locations: ["Downtown Dubai", "Dubai Marina"],
    projects: "Burj Khalifa, Dubai Hills Estate",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Emaar_Properties_logo.png",
    image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
  },
];

const features = [
  {
    title: "RERA Registered",
    desc: "All developers verified by Dubai Land Department",
    icon: <Icon icon="mdi:check-circle-outline" />,
  },
  {
    title: "Award-Winning",
    desc: "Recognized globally for excellence in real estate",
    icon: <Icon icon="mdi:trophy-outline" />,
  },
  {
    title: "International Presence",
    desc: "Operating across multiple countries worldwide",
    icon: <Icon icon="mdi:chart-bar" />,
  },
  {
    title: "Strong Track Record",
    desc: "Decades of successful project completions",
    icon: <Icon icon="mdi:earth" />,
  },
];

export default function Developers() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState(null);

  const menuRef = useRef(null);
  const menuOverlay = useRef(null);
  const menuItems = useRef([]);
  const [activeArea, setActiveArea] = useState("Downtown Dubai");
  const navigate = useNavigate();

  const menu = [
    {
      label: "Home",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      path: "/",
    },
    {
      label: "Developers",
      img: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1",
      path: "/developers",
    },
    {
      label: "Properties",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      path: "/properties",
    },
    {
      label: "Contact",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      path: "/contact",
    },
  ];

  // GSAP animations
  const [sliderRef] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    slides: { perView: 1.1, spacing: 20 },
    breakpoints: {
      "(min-width: 640px)": { slides: { perView: 1, spacing: 12 } },
      "(min-width: 1024px)": { slides: { perView: 1.2, spacing: 16 } },
      "(min-width: 1280px)": { slides: { perView: 2.2, spacing: 20 } },
    },
  });

  /* ====================== MAGNETIC ====================== */
  const magnetic = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    gsap.to(e.currentTarget, { x: x * 0.25, y: y * 0.25, duration: 0.45 });
  };

  const resetMagnetic = (e) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.6 });
  };

  const sections = useRef([]);
  const heroBg = useRef(null);
  const heroContent = useRef(null);

  useEffect(() => {
    ScrollTrigger.defaults({
      markers: false,
      scrub: false,
    });

    /* ===================== HERO CINEMATIC ===================== */
    const heroTL = gsap.timeline({ defaults: { ease: "expo.out" } });

    heroTL
      .fromTo(heroBg.current, { scale: 1.35 }, { scale: 1, duration: 2.8 })
      .fromTo(
        heroContent.current.children,
        { y: 120, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.18, duration: 1.4 },
        "-=1.8"
      );

    /* ===================== SECTION SYSTEM ===================== */
    sections.current.forEach((section) => {
      if (!section) return;
      const items = section.querySelectorAll("[data-animate]");
      const cards = section.querySelectorAll(".card-animate");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          end: "bottom 20%",
        },
      });

      /* TEXT + CONTENT */
      tl.fromTo(
        items,
        { y: 80, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          duration: 1.2,
          ease: "power4.out",
        }
      );

      /* CARDS (DEPTH EFFECT) */
      if (cards.length) {
        tl.fromTo(
          cards,
          { y: 120, opacity: 0, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            duration: 1.4,
            ease: "expo.out",
          },
          "-=0.9"
        );
      }
    });

    /* ===================== PARALLAX DEPTH ===================== */
    gsap.utils.toArray("section").forEach((section) => {
      const bg = section.querySelector(".bg-parallax");
      if (!bg) return;
      gsap.fromTo(
        bg,
        { scale: 1.15 },
        {
          scale: 1,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    });

    /* ===================== MICRO CTA MOTION ===================== */
    gsap.utils.toArray("button").forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        gsap.to(btn, { scale: 1.04, duration: 0.4, ease: "power3.out" });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { scale: 1, duration: 0.4, ease: "power3.out" });
      });
    });
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  // ALL DEVELOPER CARD UI ANIMATION
  gsap.utils.toArray(".card-animate").forEach((card) => {
    const img = card.querySelector("img");
    card.addEventListener("mouseenter", () => {
      gsap.to(img, { scale: 1.12, duration: 1.4, ease: "power3.out" });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(img, { scale: 1, duration: 1.2, ease: "power3.out" });
    });
  });

  // FEATURE DEVELOPER CARD UI ANIMATION
  gsap.utils.toArray(".keen-slider__slide").forEach((slide) => {
    const img = slide.querySelector("img");
    const card = slide.querySelector(".card-animate");

    slide.addEventListener("mouseenter", () => {
      gsap.to(img, { scale: 1.12, x: -10, duration: 1.4, ease: "power3.out" });
      gsap.to(card, { y: -8, duration: 0.8, ease: "power3.out" });
    });

    slide.addEventListener("mouseleave", () => {
      gsap.to(img, { scale: 1, x: 0, duration: 1.2, ease: "power3.out" });
      gsap.to(card, { y: 0, duration: 0.8, ease: "power3.out" });
    });
  });

  gsap.from(".card-animate", {
    y: 60,
    opacity: 0,
    stagger: 0.08,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: { trigger: ".card-animate", start: "top 85%" },
  });

  return (
    <>
      {/* DEVELOPER HERO SECTION */}
      <section className="relative min-h-[100vh] lg:min-h-[700px] w-full overflow-hidden text-white">
        {/* BG */}
        <div
          ref={heroBg}
          className="absolute inset-0 bg-cover bg-center scale-110 "
          style={{
            backgroundImage:
              "url(https://api.visko.group/public/assets/img/uploads/ticket-docs/1766225741_cd66dabfe36e87891e5f.webp)",
          }}
        />
        <div className="absolute inset-0 bg-black/65" />

        {/* NAVBAR */}
        <div className="relative z-20 flex items-center justify-between px-4 sm:px-8 lg:px-12 py-4">
          <Link to="/">
            <img
              className="w-30"
              src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1767079710_638b89f1e84599189d51.webp"
              alt=""
            />
          </Link>

          <div className="flex items-center gap-10 text-sm">
            <a
              href="/#"
              class="relative inline-block group font-medium tracking-wide text-white"
            >
              <span class="relative block overflow-hidden h-[1.5em]">
                <span
                  className="block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
             group-hover:-translate-y-full group-hover:opacity-0"
                >
                  Get In Touch
                </span>

                <span
                  className="absolute left-0 top-full block opacity-0
             transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
             group-hover:top-0 group-hover:opacity-100"
                >
                  Get In Touch
                </span>
              </span>

              <span
                className="absolute left-0 -bottom-1 h-[2px] w-full bg-current
           origin-left scale-x-0
           transition-transform duration-500
           ease-[cubic-bezier(0.22,1,0.36,1)]
           group-hover:scale-x-100"
              ></span>
            </a>

            {/* <span className="tracking-widest">MENU ☰</span> */}
            <span
              onClick={() => setMenuOpen(true)}
              className="cursor-pointer tracking-widest hover:text-[#d7aC61] transition"
            >
              {" "}
              MENU ☰{" "}
            </span>
          </div>
        </div>

        {/* CONTENT */}
        <div
          ref={heroContent}
          className="relative z-20 mt-10 flex flex-col items-center text-center px-4 sm:px-6"
        >
          <h2
            data-animate
            className="text-[28px] sm:text-[40px] md:text-[64px] font-semibold"
          >
            The Developers
          </h2>
          <h3
            data-animate
            className="text-[22px] py-4 sm:text-[32px] md:text-[48px] font-semibold"
          >
            Shaping Dubai
          </h3>

          <p
            data-animate
            className=" mt-3 pt-3 max-w-3xl text-xs sm:text-sm md:text-base text-white/75 leading-relaxed"
          >
            {/* Every Few Minutes, A Premium Property Finds Its Owner In Dubai */}
            Exclusive residential and investment properties in Dubai’s most
            prestigious locations.
          </p>

          <div className="md:flex gap-4">
            <button
              data-animate
              className="mt-10 cursor-pointer border border-white/40 relative bg-white/10 py-3 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]"
            >
              <div className="absolute flex px-1 py-0.5 justify-start items-center inset-0">
                <div className="w-[0%] group-hover:w-full transition-all duration-[1s] "></div>
                <div
                  className="rounded-full shrink-0 flex justify-center items-center  h-full aspect-square group-hover:bg-gradient-to-r from-[#d7aC61] to-[#c0934c]  bg-white text-white text-sm font-medium
                                                transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:bg-black"
                >
                  <div className=" text-black group-hover:text-white group-hover:-rotate-45 transition-all duration-[1s] ">
                    <Icon
                      icon="mdi:arrow-right"
                      className="w-full h-full text-2xl"
                    />
                  </div>
                </div>
              </div>
              <div className="pl-[3.4rem] pr-[1.1rem] group-hover:pl-[1.1rem] group-hover:pr-[3.4rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
                Book A Consultation
              </div>
            </button>

            <button className="mt-10 cursor-pointer border border-white/40 relative bg-white/10 py-3 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]">
              <div className=" px-[3.4rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
                Become a Partner
              </div>
            </button>
          </div>

          {/* MENU OVERLAY + SIDE MENU */}
          {menuOpen && (
            <>
              <div
                ref={menuOverlay}
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              />
              <div
                ref={menuRef}
                className="fixed top-0 right-0 h-screen w-full md:w-[420px] bg-black/70 backdrop-blur-2xl border-l border-white/20 px-6 sm:px-10 py-10 z-50"
              >
                <div className="flex justify-end">
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="text-xl text-white/60 hover:text-white"
                  >
                    {" "}
                    ✕{" "}
                  </button>
                </div>
                <div className="mt-6">
                  <div className="text-xl tracking-widest">VISKO</div>
                  <div className="text-[10px] tracking-[0.3em] text-white/40">
                    REAL ESTATE
                  </div>
                </div>

                {/* MENU ITEMS */}
                <nav className="mt-16 flex flex-col gap-8 text-lg">
                  {menu.map((item, i) => (
                    <div
                      key={i}
                      ref={(el) => (menuItems.current[i] = el)}
                      onClick={() => navigate(item.path)}
                      onMouseEnter={() => setPreview(item.img)}
                      onMouseLeave={() => setPreview(null)}
                      onMouseMove={magnetic}
                      onMouseOut={resetMagnetic}
                      className="text-[18px] text-white/80 hover:text-white cursor-pointer tracking-wide relative"
                    >
                      {item.label}
                    </div>
                  ))}
                </nav>
                <button className="mt-16 w-full rounded-full py-3 border border-white/30 text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-700">
                  BOOK A CONSULTATION{" "}
                </button>
                <div className="absolute bottom-8 left-10 text-xs text-white/40">
                  © 2025 Visko Real Estate
                </div>
              </div>

              {/* IMAGE PREVIEW */}
              {preview && (
                <div className="fixed top-32 right-[460px] w-[280px] h-[380px] rounded-xl overflow-hidden border border-white/20 z-50 hidden md:block">
                  <img
                    src={preview}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* FEATURE DEVELOPERS SECTION */}
      <section
        className="py-16 lg:py-24 bg-white"
        ref={(el) => (sections.current[0] = el)}
      >
        <div className="mx-auto px-4 sm:px-6 xl:px-28">
          {/* HEADER */}
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Featured Developers
            </h2>
            <p className="text-gray-500 text-sm sm:text-base max-w-3xl mx-auto mb-10 lg:mb-14">
              With strong market expertise and a growing network of trusted
              developers, we present premium residential and commercial
              projects.
            </p>
          </div>

          {/* SLIDER */}
          <div ref={sliderRef} className="keen-slider">
            {developers.map((dev, i) => (
              <div key={i} className="keen-slider__slide px-2 sm:px-4">
                <div className="group relative bg-white rounded-[26px] overflow-hidden flex flex-row min-h-[360px] sm:min-h-[400px] lg:min-h-[440px] border border-black/5 transition-all duration-700 ease-out hover:shadow-[0_45px_90px_-25px_rgba(0,0,0,0.1)]">
                  {/* GOLD EDGE */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-r from-[#d7ac61]/25 via-transparent to-transparent pointer-events-none" />

                  {/* IMAGE */}
                  <div className="relative w-[38%] sm:w-[40%] lg:w-[45%] overflow-hidden">
                    <img
                      src={dev.image}
                      alt={dev.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110 group-hover:-translate-x-2"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent" />
                  </div>

                  {/* CONTENT */}
                  <div className="w-[62%] sm:w-[60%] lg:w-[55%] px-4 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10 flex flex-col justify-between">
                    <div>
                      {dev.logo && (
                        <img
                          src={dev.logo}
                          alt="logo"
                          className="h-6 sm:h-7 lg:h-8 mb-4 sm:mb-5 opacity-90 object-contain"
                        />
                      )}

                      <h3 className="text-base sm:text-lg lg:text-[24px] font-semibold leading-tight">
                        {dev.name}
                      </h3>

                      <p className="text-gray-500 text-xs sm:text-sm mt-1 sm:mt-2 mb-4 sm:mb-6">
                        {dev.tagline}
                      </p>

                      {/* LOCATIONS */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                        {dev.locations.map((loc, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-black/[0.04] text-gray-700 text-[11px] sm:text-sm"
                          >
                            {loc}
                          </span>
                        ))}
                      </div>

                      {/* DETAILS */}
                      <div className="text-[11px] sm:text-sm text-gray-600 space-y-1.5 sm:space-y-2">
                        <p>
                          <span className="font-medium text-gray-800">
                            Experience:
                          </span>{" "}
                          {dev.experience}
                        </p>
                        <p className="leading-relaxed">
                          <span className="font-medium text-gray-800">
                            Signature Projects:
                          </span>{" "}
                          {dev.projects}
                        </p>
                      </div>
                    </div>

                    {/* CTA */}
                    <div
                      className="mt-6
    opacity-100 translate-y-0
    lg:mt-8
    lg:opacity-0 lg:translate-y-6
    lg:group-hover:opacity-100 lg:group-hover:translate-y-0
    transition-all duration-700 ease-out"
                    >
                      <Link
                        to="/single-developer"
                        className="inline-block bg-black py-2.5 sm:py-3 px-5 sm:px-7 rounded-full text-white text-xs sm:text-sm tracking-wide hover:bg-gradient-to-r hover:from-[#d7ac61] hover:to-[#c0934c] transition-all duration-700"
                      >
                        Explore Developer
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALL DEVELOPERS CARD SECTION */}
      <section
        className="py-24 bg-white"
        ref={(el) => (sections.current[1] = el)}
      >
        <div className="w-full mx-auto md:px-24 px-4">
          <h2 data-animate className="text-5xl font-bold text-center mb-4 ">
            All Developers
          </h2>
          <p
            data-animate
            className="text-center text-gray-500 max-w-5xl mx-auto mb-16"
          >
            Partnered with Dubai’s most promising and trusted developers to
            deliver landmark residential and commercial destinations.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {allDevelopers.map((alldev, i) => (
              <div
                key={i}
                className="group relative rounded-[2.2rem] bg-white overflow-hidden border border-black/5 transition-all duration-700 ease-out hover:-translate-y-3 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.25)] card-animate"
              >
                {/* Gold edge glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-[#d7ac61]/20 via-transparent to-transparent" />

                {/* IMAGE */}
                <div className="relative h-[18rem] overflow-hidden">
                  <img
                    src={alldev.image}
                    alt={alldev.name}
                    className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110 group-hover:translate-y-[-6px]"
                  />
                  {/* Soft overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                </div>

                {/* CONTENT */}
                <div className="relative px-8 pt-6 pb-8">
                  {/* Logo floating */}
                  <div className="bg-white/90 w-16 h-16 mb-4 rounded-2xl  shadow-lg">
                    <img
                      src={alldev.logo}
                      alt=""
                      className="w-16 h-16 object-contain rounded-2xl"
                    />
                  </div>
                  <h3 className="text-[1.35rem] font-semibold tracking-tight">
                    {alldev.name}
                  </h3>

                  <p className="text-gray-500 text-lg mt-1">
                    {" "}
                    {alldev.tagline}{" "}
                  </p>

                  {/* Divider */}
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent my-5" />

                  {/* Info */}
                  <div className="text-gray-600 space-y-1.5 text-[0.95rem]">
                    <p>
                      <span className="font-medium">Experience:</span>{" "}
                      {alldev.experience}
                    </p>
                    <p>{alldev.projects}</p>
                    <p>
                      <span className="font-medium">Areas:</span>{" "}
                      {alldev.locations}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mt-5">
                    <p className="text-sm text-gray-500">Starting From</p>
                    <p className="text-2xl font-semibold tracking-wide text-black">
                      {" "}
                      AED 680K{" "}
                    </p>
                  </div>

                  {/* CTA */}
                  <div className="mt-9 opacity-100 translate-y-0 lg:mt-8 lg:opacity-0 lg:translate-y-6 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-700 ease-out">
                    {/* <button to="/single-developer" className="w-full rounded-full py-3.5 text-sm tracking-wide bg-black text-white hover:bg-gradient-to-r hover:from-[#d7ac61] hover:to-[#c0934c] hover:text-white transition-all duration-700">
                      Explore Developer
                    </button> */}

                    <Link
                      to="/single-developer"
                      className="cursor-pointer relative bg-black py-3.5 px-8 rounded-full text-white text-sm tracking-wide hover:bg-gradient-to-r hover:from-[#d7ac61] hover:to-[#c0934c] hover:text-white transition-all duration-700"
                    >
                      Explore Developer
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPER BY AREA SECTION  */}
      <section
        ref={(el) => (sections.current[2] = el)}
        className="relative min-h-screen bg-[#0B0E11] text-white px-6 md:px-14 object-cover bg-cover  py-24 overflow-hidden"
        style={{
          backgroundImage:
            "url(https://api.visko.group/public/assets/img/uploads/ticket-docs/1766727428_520923e8cef8759d2b62.webp)",
        }}
      >
        {/* Background overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1f24_0%,_transparent_70%)] opacity-40" />

        <div className="relative z-10 md:px-12 mx-auto">
          {/* Heading */}
          <div className="text-center mb-14">
            <h2
              data-animate
              className="text-3xl md:text-5xl font-semibold tracking-wide"
            >
              {" "}
              Developers By Area{" "}
            </h2>
            <p data-animate className="mt-4 text-gray-400 max-w-2xl mx-auto">
              {" "}
              Discover Dubai’s top developers across the city’s most high-growth
              and high-demand locations.
            </p>
          </div>

          {/* Area Tabs */}
          <div
            data-animate
            className=" flex flex-wrap justify-center gap-3 mb-16"
          >
            {AREAS.map((area) => (
              <button
                key={area}
                onClick={() => setActiveArea(area)}
                className={`px-7 py-3 rounded-full border text-sm md:text-base transition-all ${
                  activeArea === area
                    ? "bg-[#d7aC61] text-black border-[#d7aC61]"
                    : "border-gray-600 text-gray-300 hover:border-[#d7aC61] hover:text-[#d7aC61]"
                }`}
              >
                {area}{" "}
              </button>
            ))}
          </div>

          {/* Developer Cards */}
          <div
            data-animate
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {areaDevelopers.map((dev, i) => (
              <div
                key={i}
                className="group relative rounded-3xl bg-white p-7 border border-black/5 transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.25)] card-animate"
              >
                {/* Soft gold corner accent */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-[#d7ac61]/15 via-transparent to-transparent" />

                {/* Logo */}
                <div className="relative z-10 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-black/5 flex items-center justify-center transition-transform duration-700 ease-out group-hover:-translate-y-1">
                    <img
                      src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766727428_520923e8cef8759d2b62.webp"
                      alt=""
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                </div>
                {/* Name */}
                <h3 className="text-xl font-semibold tracking-tight mb-2">
                  {" "}
                  {dev.name}{" "}
                </h3>
                {/* Experience */}
                <p className="text-gray-600 text-sm md:text-base mb-1">
                  {" "}
                  <span className="font-medium text-black">
                    Experience:
                  </span>{" "}
                  {dev.experience}{" "}
                </p>
                <p className="text-gray-500 text-sm md:text-base mb-6">
                  {" "}
                  {dev.projects}{" "}
                </p>
                <Link
                  to="/single-developer"
                  className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-black mt-auto relative group/btn"
                >
                  <span className="relative">
                    {" "}
                    Explore Developer
                    {/* Underline animation */}
                    <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-[#d7ac61] to-[#c0934c] transition-all duration-500 group-hover/btn:w-full" />
                  </span>
                  <span className="transition-transform duration-500 group-hover/btn:translate-x-1">
                    <Icon icon="mdi:arrow-right" className="w-full h-full " />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE SECTION  */}
      <section
        ref={(el) => (sections.current[3] = el)}
        className="relative w-full bg-white overflow-hidden py-16 sm:py-20 lg:py-28"
      >
        <div className="w-full  mx-auto px-4 sm:px-6 lg:px-0 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* LEFT IMAGE */}
            <div className="relative flex justify-center lg:justify-start ">
              {/* Shape */}
              {/* <div className="absolute left-0 top-10 w-[320px] h-[320px] md:w-[750px] md:h-full bg-[#0E3A66] rounded-[60%] -z-10"></div> */}

              <img
                data-animate
                src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766727434_7e922f11cc9079b5cb29.webp"
                alt="Developer"
                className="w-[240px] sm:w-[300px] md:w-[360px] lg:w-[520px]  xl:w-[720px] object-contain"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div data-animate className="space-y-6">
              <h2
                data-animate
                className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl/20 font-bold text-black leading-tight"
              >
                Why Choosing The Right <br className="hidden sm:block" />{" "}
                Developer Matters
              </h2>

              <p
                data-animate
                className="text-gray-600 max-w-xl text-sm sm:text-base"
              >
                The Right Developer Protects Your Investment, Ensures Timely
                Delivery, And Guarantees Long-Term Property Value.
              </p>

              <div className="space-y-6 pt-4">
                {[
                  {
                    title: "Construction Quality",
                    text: "Established Developers Use Premium Materials And Maintain Strict Quality Standards Throughout The Building Process.",
                  },
                  {
                    title: "On-Time Delivery Record",
                    text: "Reputable Developers Have Proven Track Records Of Completing Projects On Schedule, Protecting Your Investment Timeline.",
                  },
                  {
                    title: "Legal Compliance (RERA)",
                    text: "All Featured Developers Are RERA Registered, Ensuring Full Legal Compliance And Buyer Protection Under Dubai Law.",
                  },
                  {
                    title: "Resale Value",
                    text: "Properties From Premium Developers Consistently Maintain Higher Resale Values Due To Brand Reputation And Quality.",
                  },
                  {
                    title: "Rental Demand",
                    text: "Developments By Established Builders Attract Higher Rental Yields And Maintain Consistent Occupancy Rates.",
                  },
                ].map((item, index) => (
                  <div
                    data-animate
                    key={index}
                    className="border-b border-gray-200 pb-5"
                  >
                    <h4 className="font-semibold text-base sm:text-lg text-black">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 mt-2 text-sm sm:text-base leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED DEVELOPER SECTION  */}
      <section
        ref={(el) => (sections.current[4] = el)}
        className="w-full overflow-hidden"
      >
        {/* TOP WHITE SECTION */}
        <div className="bg-white py-16 sm:py-20 px-4">
          <div className="w-full mx-auto text-center px-4 sm:px-6 lg:px-12">
            <h2
              data-animate
              className="fade-up text-2xl sm:text-3xl md:text-5xl font-bold tracking-wide"
            >
              {" "}
              Trusted Developers. Verified Projects.{" "}
            </h2>
            <p
              data-animate
              className="fade-up mt-4 text-gray-500 max-w-3xl mx-auto text-sm sm:text-base md:text-lg"
            >
              Partnered with Dubai’s most promising and trusted developers to
              deliver landmark residential and commercial destinations.
            </p>

            {/* FEATURES */}
            <div
              data-animate
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 mt-12 sm:mt-16"
            >
              {features.map((item, index) => (
                <div
                  key={index}
                  data-animate
                  className="group relative px-5 sm:px-6 py-6 sm:py-8 text-center  transition-all duration-700 ease-out hover:-translate-y-2"
                >
                  {/* Gold glow background */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700  via-transparent to-transparent" />
                  <div className="absolute inset-0 rounded-3xl backdrop-blur-sm bg-white/60 " />
                  <div className="relative z-10">
                    <div className="mx-auto mb-4 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full transition-all duration-700 ease-out group-hover:scale-110">
                      <span className="text-3xl sm:text-4xl md:text-5xl text-black transition-all duration-700 group-hover:text-[#C9A24D] ">
                        {" "}
                        {item.icon}{" "}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base md:text-lg font-semibold tracking-tight transition-all duration-500 group-hover:text-black">
                      {" "}
                      {item.title}{" "}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm md:text-base text-gray-500  max-w-[240px] sm:max-w-[260px] mx-auto transition-all duration-500 group-hover:text-gray-600">
                      {" "}
                      {item.desc}{" "}
                    </p>
                    <div className="mx-auto mt-5 h-[2px] w-0 bg-gradient-to-r from-[#C9A24D] to-[#E3C77A] transition-all duration-700 group-hover:w-12" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPER FIT SECTION CTA  */}
      <section
        ref={(el) => (sections.current[5] = el)}
        className="relative flex items-center justify-center text-center min-h-[70vh] sm:min-h-[80vh] lg:min-h-[90vh] px-4 sm:px-6 py-20 sm:py-28 overflow-hidden"
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center "
          style={{
            backgroundImage:
              "url('https://api.visko.group/public/assets/img/uploads/ticket-docs/1766406583_c6a18a4c85027e9d0be1.png')",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />

        {/* Content */}
        <div className="relative z-10" data-animate>
          <div className="md:max-w-5xl mx-auto">
            <h3
              data-animate
              className="text-2xl sm:text-3xl md:text-5xl font-semibold tracking-wide leading-tight text-white"
            >
              Not Sure Which Developer Fits
              <br />
              <span className="mt-2 inline-block">Your Goals</span>
            </h3>

            <p
              data-animate
              className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-gray-300 tracking-wide max-w-xl md:max-w-2xl mx-auto"
            >
              Connect with our experienced advisors and gain access to Dubai’s
              most promising residential, commercial,
            </p>
          </div>

          <div
            data-animate
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row
                 gap-4 justify-center items-center"
          >
            <button className="md:mt-10 cursor-pointer border border-white/40 relative bg-white/10 py-3 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]">
              <div className="absolute flex px-1 py-0.5 justify-start items-center inset-0">
                <div className="w-[0%] group-hover:w-full transition-all duration-[1s] "></div>
                <div
                  className="rounded-full shrink-0 flex justify-center items-center  h-full aspect-square group-hover:bg-gradient-to-r from-[#d7aC61] to-[#c0934c]  bg-white text-white text-sm font-medium
                                                transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:bg-black"
                >
                  <div className=" text-black group-hover:text-white group-hover:-rotate-45 transition-all duration-[1s] ">
                    <Icon
                      icon="mdi:arrow-right"
                      className="w-full h-full text-2xl"
                    />
                  </div>
                </div>
              </div>
              <div className="pl-[3.4rem] pr-[1.1rem] group-hover:pl-[1.1rem] group-hover:pr-[3.4rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
                Book A Consultation
              </div>
            </button>

            <button className="md:mt-10 cursor-pointer border border-white/40 relative bg-white/10 py-3 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]">
              <div className=" px-[3.4rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
                Whatsapp Expert
              </div>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
