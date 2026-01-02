import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import { useState } from "react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const AboutUs = () => {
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


            <section data-animate className="py-10 w-full mx-auto text-center px-4 sm:px-6 lg:px-12" ref={(el) => (sections.current[2] = el)} >
                <div>
                    <h3 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-black">
                        What We Do

                    </h3>
                    <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-gray-500 max-w-5xl mx-auto">
                        Comprehensive real estate services designed for global investors
                    </p>
                </div>
                <div className="px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 xl:px-24 mx-auto">
                    {whyDo.map((loc, i) => (
                        <div data-animate key={i} className=".card-amimate bg-white p-6 rounded-2xl hover:shadow-lg flex flex-col items-start gap-3 hover:shadow-2xl transition border border-[#E6E6E6]">
                            <div className="w-10 h-10 flex items-center justify-center bg-[#F9F6F0] rounded-full mb-0">
                                <Icon icon="mdi:map-marker-outline" className="text-[#CAAB72]" />
                            </div>
                            <h3 className="font-semibold text-lg text-black">{loc.name}</h3>
                            <p className="text-sm text-[#696969] text-start">{loc.whyPointDis}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ================= Our Networks ================= */}
            <section ref={(el) => (sections.current[1] = el)} className="relative bg-black text-white py-24 px-4 md:px-12 lg:px-24 overflow-hidden">
                {/* SOFT GRADIENT */}
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black pointer-events-none" />

                <div className="relative z-10 w-full mx-auto">

                    {/* HEADER */}
                    <div data-animate className="flex items-center justify-between mb-14">
                        <div>
                            <h2 data-animate className="text-3xl md:text-4xl font-semibold tracking-wide">
                                Our Network
                            </h2>
                            <p data-animate className="mt-2 text-sm md:text-base text-[#696969]">
                                Connected to Dubai's premier real estate ecosystem
                            </p>
                        </div>

                    </div>

                    {/* CARDS */}
                    <div data-animate className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
                        {ourNetwork.map((dev, i) => (
                            <div
                                key={i}
                                className="group relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 text-center transition-all duration-700 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(215,172,97,0.25)]"
                            >
                                {/* GLOW */}
                                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-[#d7ac61]/20 via-transparent to-transparent" />

                                {/* ICON */}
                                <div className="relative z-10 flex justify-center mb-6">
                                    <div data-animate className="h-16 w-16 flex items-center justify-center rounded-xl bg-white/5 border border-white/10">
                                        <Icon
                                            icon={dev.icon}
                                            className="text-[#d7ac61]"
                                            width={30}
                                        />
                                    </div>
                                </div>

                                {/* TEXT */}
                                <div data-animate className="relative z-10">
                                    <h3 className="text-sm md:text-lg font-medium tracking-wide">
                                        {dev.name}
                                    </h3>
                                    <p className="text-xs md:text-base text-[#696969] mt-1">
                                        {dev.subtitle}
                                    </p>


                                </div>
                            </div>
                        ))}
                    </div>

                    {/* MOBILE VIEW ALL */}
                    <div className="flex justify-center mt-10 md:hidden">
                        <Link
                            to="/developers"
                            className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition"
                        >
                            View All Developers
                            <Icon icon="mdi:arrow-right" />
                        </Link>
                    </div>

                </div>
            </section>


            {/* ================= ####HOLD Dubai Office section ================= */}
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

            {/* =================  Trust & Compliance ================= */}
            <section
                ref={(el) => (sections.current[0] = el)}
                className="w-full bg-white px-4 sm:px-10 xl:px-24 py-24"
            >
                <section
                    ref={(el) => (sections.current[4] = el)}
                    className="w-full overflow-hidden"
                >
                    {/* TOP WHITE SECTION */}
                    <div className="bg-white px-4">
                        <div className="w-full mx-auto text-center px-4 sm:px-6 lg:px-12 ">
                            <div>
                                <h3 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-black">
                                    Trust & Compliance
                                </h3>
                                <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-gray-500 max-w-5xl mx-auto">
                                    Your investment security is our top priority
                                </p>
                            </div>
                            {/* FEATURES */}
                            <div
                                data-animate
                                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mt-0 sm:mt-16"
                            >
                                {trustCompliance.map((item, index) => (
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

            {/* ================= Ready to explore Dubai real estate with us? ================= */}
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
                            Ready to explore Dubai
                            <br />
                            <span className="mt-2 inline-block">real estate with us?</span>
                        </h3>

                        <p
                            data-animate
                            className="mt-6 text-sm md:text-lg text-gray-300 tracking-wide md:max-w-xl mx-auto"
                        >
                            Let's turn your property investment goals into reality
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
                                Talk to Expert
                            </div>
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default AboutUs;

const whyDo = [
    {
        name: "Property Advisory",
        whyPointDis:
            "Expert guidance on selecting the right properties aligned with your investment goals and budget.",
    },
    {
        name: "Investment Consulting",
        whyPointDis:
            "Strategic insights on market trends, ROI projections, and portfolio optimization.",
    },
    {
        name: "Developer Partnerships",
        whyPointDis:
            "Exclusive access to premium projects from Dubai's most reputable developers.",
    },
    {
        name: "After-Sales Support",
        whyPointDis:
            "Continued assistance with property management, resale, and portfolio growth.",
    },
];
const ourNetwork = [
    {
        name: "Leading Developers",
        // subtitle: "Iconic Towers & Communities",
        // projects: "24 Projects",
        icon: "mdi:building",
    },
    {
        name: "Global Investors",
        // subtitle: "Ultra-Luxury Residences",
        // projects: "24 Projects",
        icon: "mdi:diamond-stone",
    },
    {
        name: "Trusted Brokers",
        // subtitle: "Integrated Communities",
        // projects: "24 Projects",
        icon: "mdi:star-four-points",
    },
    {
        name: "Legal Partners",
        // subtitle: "Beachfront & Urban Projects",
        // projects: "24 Projects",
        icon: "mdi:legal",
    },
    {
        name: "Financial Advisors",
        // subtitle: "Palm & Waterfront Projects",
        // projects: "24 Projects",
        icon: "mdi:finance",
    },
    {
        name: "Property Managers",
        // subtitle: "Premium Residential",
        // projects: "24 Projects",
        icon: "mdi:memory",
    },
]


const trustCompliance = [
    {
        title: "RERA Registered",
        desc: "Fully licensed by Dubai's Real Estate Regulatory Agency",
        icon: <Icon icon="mdi:security" />,
    },
    {
        title: "Dubai Based",
        desc: "Headquartered in the heart of Dubai's business district",
        icon: <Icon icon="mdi:trophy-outline" />,
    },
    {
        title: "Trusted Advisors",
        desc: "Proven track record with hundreds of satisfied investors",
        icon: <Icon icon="mdi:medal" />,
    },

];
