import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import { useState } from "react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const ContactUs = () => {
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
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const cardsRef = useRef([]);
  const [open, setOpen] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [preview, setPreview] = useState(null);

  const menuRef = useRef(null);
  const menuOverlay = useRef(null);
  const menuItems = useRef([]);
  const areacardsRef = useRef([]);
  const [activeArea, setActiveArea] = useState("Downtown Dubai");

  useEffect(() => {
    /* ---------------- LENIS ---------------- */
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    /* ---------------- GSAP ---------------- */
    gsap.fromTo(
      leftRef.current,
      { x: -80, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );

    gsap.fromTo(
      rightRef.current,
      { x: 80, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.1,
        delay: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );

    gsap.fromTo(
      cardsRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#why-contact",
          start: "top 75%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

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
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <>
      <section className="relative min-h-[100vh] lg:min-h-[700px] w-full overflow-hidden text-white">
        {/* BG */}
        <div
          ref={heroBg}
          className="absolute inset-0 bg-cover bg-center scale-110 "
          style={{
            backgroundImage:
              "url(https://api.visko.group/public/assets/img/uploads/ticket-docs/1767008827_62a9e63b80eb884c42cf.webp)",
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
            Let's Connect
          </h2>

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

      {/* ================= Dubai Based ================= */}
      <section
        ref={(el) => (sections.current[0] = el)}
        className="w-full bg-white px-4 sm:px-10 xl:px-24 py-0"
      >
        <section
          ref={(el) => (sections.current[4] = el)}
          className="w-full overflow-hidden"
        >
          {/* TOP WHITE SECTION */}
          <div className="bg-white px-4">
            <div className="w-full mx-auto text-center px-4 sm:px-6 lg:px-12">
              {/* FEATURES */}
              <div
                data-animate
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 mt-0 sm:mt-16"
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
      </section>

      {/* ================= Get In Touch ================= */}
      <section
        className="relative w-full bg-white py-16 lg:py-24 overflow-hidden"
        ref={(el) => (sections.current[1] = el)}
      >
        {/* RIGHT BLACK PANEL */}
        <div
          data-animate
          className="hidden lg:block absolute top-0 right-0 h-full w-[42%] bg-black"
        />

        <div
          className="relative w-full mx-auto px-6 sm:px-10 lg:px-24"
          data-animate
        >
          {/* HEADING */}
          <div className="mb-10">
            <h2
              data-animate
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-3"
            >
              Get In Touch
            </h2>
            <p data-animate className="text-gray-600 text-sm sm:text-base">
              Connect With Dubai’s Leading Property Experts
            </p>
          </div>

          {/* MAIN WRAPPER */}
          <div
            className="relative flex flex-col lg:flex-row items-start"
            data-animate
          >
            {/* WHITE FORM CARD */}
            <div
              data-animate
              className="relative z-10 w-full lg:w-[75%] bg-white rounded-2xl lg:rounded-r-3xl shadow-[0_30px_80px_rgba(0,0,0,0.15)] p-6 sm:p-8 lg:p-12"
            >
              <form className="space-y-6">
                {/* ROW 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                  <input
                    data-animate
                    type="text"
                    placeholder="Full Name"
                    className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none"
                  />
                  <input
                    data-animate
                    type="text"
                    placeholder="Phone Number"
                    className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none"
                  />
                </div>

                {/* EMAIL */}
                <input
                  data-animate
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none"
                />

                {/* ROW 2 */}
                <div
                  data-animate
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6"
                >
                  <select className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-600 outline-none">
                    <option>Buying Property</option>
                  </select>
                  <select className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-600 outline-none">
                    <option>Select Budget</option>
                  </select>
                </div>

                {/* MESSAGE */}
                <textarea
                  data-animate
                  rows="4"
                  placeholder="Your Message"
                  className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none resize-none"
                />

                {/* CHECKBOXES */}
                <div
                  data-animate
                  className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-start text-sm text-gray-700"
                >
                  <label className="flex items-start gap-2">
                    <input type="checkbox" />
                    <span>
                      I’ve read and agree to the{" "}
                      <span className="underline">privacy policy</span>. *
                    </span>
                  </label>

                  <label className="flex items-start gap-2">
                    <input type="checkbox" />
                    I’d like to hear about news and offers.
                  </label>
                </div>

                {/* BUTTON */}
                <button
                  data-animate
                  type="submit"
                  className="w-full mt-4 bg-gradient-to-r from-[#d2a85a] to-[#c89a4b] text-white py-4 rounded-md text-sm tracking-wide"
                >
                  Speak With A Dubai Property Expert
                </button>
              </form>
            </div>

            {/* RIGHT CONTENT */}
            <div
              data-animate
              className="w-full lg:w-[36%] mt-12 lg:mt-0 lg:ml-auto text-black lg:text-white lg:pl-16 lg:pt-16"
            >
              <h3
                data-animate
                className="text-2xl lg:text-3xl font-semibold mb-8 lg:mb-10"
              >
                Why Visko Real Estate?
              </h3>

              <ul className="space-y-6 lg:space-y-8">
                <li data-animate>
                  <p className="font-semibold text-base lg:text-lg">
                    ◆ Direct Developer Access
                  </p>
                  <p className="text-gray-600 lg:text-gray-300 text-sm mt-1">
                    Exclusive Partnerships With Dubai’s Top Developers
                  </p>
                </li>

                <li data-animate>
                  <p className="font-semibold text-base lg:text-lg">
                    ◆ Investment Advisory
                  </p>
                  <p className="text-gray-600 lg:text-gray-300 text-sm mt-1">
                    Expert Guidance For Maximum ROI
                  </p>
                </li>

                <li data-animate>
                  <p className="font-semibold text-base lg:text-lg">
                    ◆ End-To-End Support
                  </p>
                  <p className="text-gray-600 lg:text-gray-300 text-sm mt-1">
                    From Search To Ownership, We Handle Everything
                  </p>
                </li>
              </ul>

              <div className="mt-12 lg:mt-20">
                <p
                  data-animate
                  className="text-gray-500 lg:text-gray-400 text-sm mb-2"
                >
                  Average Response Time
                </p>
                <p data-animate className="text-4xl lg:text-5xl font-bold">
                  &lt; 2 Hours
                </p>
                <p
                  data-animate
                  className="text-gray-500 lg:text-gray-400 text-sm mt-2"
                >
                  Our Team Responds To All Inquiries Promptly
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Why Contact Visko Real Estate ================= */}
      <section
        data-animate
        className="w-full mx-auto bg-white py-10"
        ref={(el) => (sections.current[2] = el)}
      >
        <div className="px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 xl:px-24 mx-auto">
          <h2
            data-animate
            className="col-span-full text-3xl md:text-5xl font-bold text-center mb-10 text-black"
          >
            Why Contact Visko Real Estate
          </h2>
          {primeLocations.map((loc, i) => (
            <div
              data-animate
              key={i}
              className=".card-amimate bg-white p-6 rounded-2xl hover:shadow-lg flex flex-col items-start gap-3 hover:shadow-2xl transition border border-[#E6E6E6]"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-[#F9F6F0] rounded-full mb-0">
                <Icon
                  icon="mdi:map-marker-outline"
                  className="text-[#CAAB72]"
                />
              </div>
              <h3 className="font-semibold text-lg text-black">{loc.name}</h3>
              <p className="text-sm text-[#696969]">{loc.whyPointDis}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= Dubai Office section ================= */}
      <section
        ref={(el) => (sections.current[3] = el)}
        className="relative  bg-[#0B0E11] text-white px-6 lg:px-24 py-24 overflow-hidden flex items-center"
        style={{
          backgroundImage:
            "url(https://api.visko.group/public/assets/img/uploads/ticket-docs/1766727428_520923e8cef8759d2b62.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1f24_0%,_transparent_70%)] opacity-50" />

        <div className="relative z-10 max-w-6xl mx-auto w-full text-center">
          {/* Title */}
          <h2
            data-animate
            className="text-3xl md:text-5xl font-semibold tracking-wide mb-6"
          >
            Dubai Office
          </h2>

          {/* Location */}
          <h3 data-animate className="text-xl md:text-2xl font-medium mb-2">
            Business Bay, Downtown Dubai
          </h3>
          <p data-animate className="text-gray-400 mb-10">
            United Arab Emirates
          </p>

          {/* Contact Info */}
          <div
            data-animate
            className="flex flex-col md:flex-row flex-wrap justify-center gap-6 text-sm md:text-base mb-16"
          >
            <span className="flex items-center justify-center gap-2">
              <Icon icon="mdi:call" className="text-[#D7AC61] text-xl" />
              +971 50 783 2145
            </span>
            <span className="flex items-center justify-center gap-2">
              <Icon
                icon="mdi:email-outline"
                className="text-[#D7AC61] text-xl"
              />
              partners@viskorealestate.ae
            </span>
            <span className="flex items-center justify-center gap-2">
              <Icon icon="mdi:clock" className="text-[#D7AC61] text-xl" />
              Monday – Saturday 9:00 AM – 7:00 PM (GST)
            </span>
          </div>

          {/* Global Support */}
          <h3 data-animate className="text-2xl md:text-3xl font-semibold mb-3">
            Global Support
          </h3>
          <p data-animate className="text-white/80 max-w-xl mx-auto mb-12">
            Serving investors from 20+ countries with multilingual support
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 justify-center max-w-xl mx-auto ">
            <div
              data-animate
              className="bg-white/10 backdrop-blur-xl border border-white/80 rounded-2xl px-10 py-8 "
            >
              <p className="text-3xl font-semibold">24/7</p>
              <p className="text-sm text-white/70 mt-1">Available Support</p>
            </div>

            <div
              data-animate
              className="bg-white/10 backdrop-blur-xl border border-white/80 rounded-2xl px-10 py-8"
            >
              <p className="text-3xl font-semibold flex items-center justify-center gap-1">
                5 <span className="text-[#D7AC61]">★</span>
              </p>
              <p className="text-sm text-white/70 mt-1">Client Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Talk To An Expert ================= */}
      <section
        className="w-full bg-white pt-20 px-6 lg:px-24"
        ref={(el) => (sections.current[4] = el)}
      >
        <div className=" mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="md:py-0 py-6">
            <h2
              data-animate
              className="text-3xl md:text-4xl font-semibold text-black mb-4"
            >
              Talk To An Expert
            </h2>

            <p data-animate className="text-gray-600 mb-10 max-w-md">
              Our Advisory Team Is Ready To Assist You
            </p>

            <div className="space-y-6 text-gray-700 text-sm md:text-base">
              {/* Phone */}
              <div data-animate className="flex items-start gap-3">
                <Icon
                  icon="mdi:phone-outline"
                  className="text-[#D7AC61] text-xl mt-1"
                />
                <span>+971 4 512 8740</span>
              </div>

              {/* Email */}
              <div data-animate className="flex items-start gap-3">
                <Icon
                  icon="mdi:email-outline"
                  className="text-[#D7AC61] text-xl mt-1"
                />
                <span>support@viskorealestate.ae</span>
              </div>

              {/* Time */}
              <div data-animate className="flex items-start gap-3">
                <Icon
                  icon="mdi:clock-outline"
                  className="text-[#D7AC61] text-xl mt-1"
                />
                <div>
                  <p className="font-medium">Monday – Saturday</p>
                  <p className="text-gray-500">9:00 AM – 7:00 PM (GST)</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE – EMPTY VISUAL SPACE (LIKE IMAGE) */}
          <div className="hidden lg:flex justify-end">
            {/* Placeholder for visual balance only */}
            <img
              src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1767012815_ca87b1755b9f5df31f94.webp"
              alt=""
            />
          </div>
        </div>
      </section>

      {/* ================= Looking to invest ================= */}
      <section
        ref={(el) => (sections.current[5] = el)}
        className="relative py-28 flex items-center justify-center text-center px-6"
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
              className="text-3xl md:text-5xl lg:text-5xl font-semibold tracking-wide leading-tight text-white"
            >
              Looking to invest in Dubai
              <br />
              <span className="mt-2 inline-block">real estate?</span>
            </h3>

            <p
              data-animate
              className="mt-6 text-sm md:text-lg text-gray-300 tracking-wide md:max-w-xl mx-auto"
            >
              Speak with our advisory team today and discover premium investment
              opportunities
            </p>
          </div>

          <div
            data-animate
            className="flex flex-col sm:flex-row
                 gap-4 justify-center items-center"
          >
            <button className="mt-10 cursor-pointer border border-white/40 relative bg-white/10 py-3 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]">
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
                Schedule a Private Consultation
              </div>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;

const primeLocations = [
  {
    name: "Market Expertise",
    whyPointDis:
      "Deep knowledge of Dubai's real estate landscape and emerging opportunities",
  },
  {
    name: "Direct Developer Access",
    whyPointDis:
      "Exclusive deals and early access to premium projects across Dubai",
  },
  {
    name: "Investment Advisory",
    whyPointDis:
      "Strategic guidance to maximize returns on your Dubai property investments",
  },
  {
    name: "End-to-End Support",
    whyPointDis:
      "Complete assistance from property search to final ownership transfer",
  },
];
const features = [
  {
    title: "RERA Registered",
    desc: "Certified by Dubai authorities",
    icon: <Icon icon="mdi:check-circle-outline" />,
  },
  {
    title: "Dubai Based",
    desc: "Local market expertise",
    icon: <Icon icon="mdi:trophy-outline" />,
  },
  {
    title: "Global Trust",
    desc: "Trusted by investors worldwide",
    icon: <Icon icon="mdi:chart-bar" />,
  },
  {
    title: "100+ Projects",
    desc: "Premium developments",
    icon: <Icon icon="mdi:earth" />,
  },
];
