import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Icon } from "@iconify/react";
import FeaturedPropertiesLight from "../Components/FeaturedProperties";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export default function SingleDevelopers() {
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

    const sections = useRef([]);
    const heroBg = useRef(null);
    const heroContent = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [preview, setPreview] = useState(null);

    const menuRef = useRef(null);
    const menuOverlay = useRef(null);
    const menuItems = useRef([]);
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
        <div className="w-full overflow-hidden bg-[#0B0F14] text-white">
            {/* ================= HERO ================= */}
            <section ref={heroBg} className="relative min-h-[85vh] md:min-h-[90vh]  px-4 sm:px-6 lg:px-24" >
                {/* BACKGROUND */}
                <div className="absolute inset-0">
                    <img
                        src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766820020_2eee4ccec85b00ed8b29.jpg"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
                </div>


                {/* NAVBAR */}
                <div className="relative z-20 flex items-center justify-between px-4 sm:px-8 lg:px-12 py-4">
                    <Link to="/">
                        <img className="w-30" src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1767079710_638b89f1e84599189d51.webp" alt="" />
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
                <div className="relative z-20 mt-10 flex flex-col items-center text-center px-4 sm:px-6" ref={heroContent}>
                    <span className="inline-block mb-4 text-[10px] sm:text-xs md:text-sm tracking-widest text-white uppercase border-2 border-[#CAAB82] rounded-full px-6 py-2">
                        Premier Developer
                    </span>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-wide">
                        Emaar Properties
                    </h1>

                    <p className="mt-4 text-sm sm:text-base text-white/70 max-w-xl md:max-w-2xl mx-auto">
                        Shaping the future of luxury living with world-class developments
                        across iconic destinations.
                    </p>

                    {/* STATS */}
                    <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                        {[
                            { value: "27+", label: "Years Experience" },
                            { value: "150+", label: "Projects Delivered" },
                            { value: "85K+", label: "Happy Clients" },
                            { value: "24", label: "Countries" },
                        ].map((item, i) => (
                            <div
                                key={i}
                                // ref={(el) => (statsRef.current[i] = el)}
                                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl px-4 sm:px-8 lg:px-20 py-5 sm:py-7 "
                            >
                                <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white">
                                    {item.value}
                                </p>
                                <p className="text-xs sm:text-sm text-white/70 mt-1">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="justify-center flex">
                        <button className="mt-10 cursor-pointer border border-white/40 relative bg-black/90 py-3 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]">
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
                            <div className="pl-[3.2rem] pr-[1.2rem] group-hover:pl-[1.2rem] group-hover:pr-[3.2rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
                                Book A Consultation
                            </div>
                        </button>
                    </div>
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
            </section>

            {/* ================= ABOUT SECTION ================= */}
            <section
                className="relative bg-white text-black overflow-hidden"
                ref={(el) => (sections.current[0] = el)}
            >
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* LEFT CONTENT */}
                    <div className="px-6 lg:px-24">
                        <span
                            data-animate
                            className="text-xs md:text-sm uppercase tracking-[0.3em] text-[#CAAB82]"
                        >
                            About the Developer
                        </span>

                        <h2
                            data-animate
                            className="mt-4 text-3xl md:text-5xl font-bold leading-tight"
                        >
                            Building Dreams <br />
                            <span className="font-normal" data-animate>
                                Since 1997
                            </span>
                        </h2>

                        <p
                            data-animate
                            className="mt-6 text-gray-600 md:text-base leading-relaxed max-w-xl"
                        >
                            Emaar Properties PJSC is one of the world's most valuable and
                            admired real estate development companies. With proven expertise
                            in properties, shopping malls & retail, and hospitality & leisure,
                            Emaar has delivered landmark projects worldwide since 1997. To be
                            a global leader in delivering integrated lifestyle solutions and
                            creating inspiring spaces that enhance quality of life
                        </p>
                        <p
                            data-animate
                            className="mt-3 text-gray-600 md:text-base leading-relaxed max-w-xl"
                        >
                            To be a global leader in delivering integrated lifestyle solutions
                            and creating inspiring spaces that enhance quality of life
                        </p>

                        <div className="fade-up mt-6">
                            <div className="flex flex-wrap gap-4">
                                {[
                                    "Best Developer 2023",
                                    "Most Trusted Brand",
                                    "Excellence in Design",
                                ].map((item, i) => (
                                    <div
                                        data-animate
                                        key={i}
                                        className="px-4 py-2 rounded-full bg-[#F9F6F0] text-sm md:text-lg text-[#CAAB82] flex items-center gap-2"
                                    >
                                        <Icon icon="mdi:check-circle-outline" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="fade-up mt-6">
                            <div className="flex flex-wrap gap-4">
                                {["RERA Certified", "ISO 9001", "LEED Platinum"].map(
                                    (item, i) => (
                                        <div
                                            data-animate
                                            key={i}
                                            className="px-4 py-2 rounded-full border border-[#ECECEC] text-sm md:text-lg text-green-600 flex items-center gap-2"
                                        >
                                            <Icon icon="mdi:check-circle-outline" />
                                            {item}
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT IMAGE COMPOSITION */}
                    <div className=" w-full ">
                        {/* MAIN IMAGE */}
                        <div className=" inset-0 rounded-[2.5rem] overflow-hidden">
                            <img
                                src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766829332_c9e21e15390f5c32102f.webp"
                                alt="Developer"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= Flagship Project ================= */}
            <section
                className=" w-full bg-white py-12 sm:py-16 bg-white"
                ref={(el) => (sections.current[1] = el)}
            >
                <div className="w-full mx-auto px-4 sm:px-6">
                    <h2
                        data-animate
                        className="text-2xl sm:text-3xl md:text-5xl font-bold text-center mb-2"
                    >
                        Flagship Project
                    </h2>
                    <p
                        data-animate
                        className="text-sm sm:text-base text-gray-500 text-center mb-8"
                    >
                        Discover our most prestigious developments
                    </p>

                    <div data-animate className="lg:px-20">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl ">
                            <img
                                src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1766821298_ff6408653c121230bdff.jpg"
                                alt="Burj Vista"
                                className="w-full h-[260px] sm:h-[420px] md:h-[600px] lg:h-[700px] object-cover"
                            />
                            <div className="absolute inset-0 bg-black/4" />

                            <div className="absolute left-4 sm:left-6 md:left-12 bottom-4 sm:bottom-6 md:bottom-12 text-white max-w-[90%] sm:max-w-[70%]">
                                <p
                                    data-animate
                                    className="text-xs sm:text-sm md:text-base mb-1"
                                >
                                    Emaar Properties
                                </p>
                                <h3
                                    data-animate
                                    className="text-xl sm:text-2xl md:text-4xl font-bold mb-1"
                                >
                                    Burj Vista
                                </h3>
                                <p
                                    data-animate
                                    className="text-xs sm:text-sm md:text-base mb-4 leading-relaxed"
                                >
                                    A Testament To Luxury Living In The Heart Of Downtown Dubai
                                </p>
                                <button
                                    data-animate
                                    className="cursor-pointer border border-white/40 relative bg-black/90 py-3 rounded-full
                     min-w-[8.5rem] min-h-[2.92rem] group flex items-center justify-start
                     hover:bg-white hover:text-black transition-all duration-[0.8s]
                     ease-[cubic-bezier(0.510,0.026,0.368,1.016)]
                     shadow-[inset_1px_2px_5px_#00000080]"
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
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <FeaturedPropertiesLight />

            {/* ================= Prime Locations ================= */}
            <section
                className="w-full mx-auto bg-white py-10"
                ref={(el) => (sections.current[2] = el)}
            >
                <div className="px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 xl:px-24 mx-auto">
                    <h2
                        data-animate
                        className="col-span-full text-3xl md:text-5xl font-bold text-center mb-10 text-black"
                    >
                        Prime Locations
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
                            <p className="text-sm text-[#696969]">{loc.projects} Projects</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ================= Why Invest ================= */}
            <section
                className="w-full mx-auto py-10"
                ref={(el) => (sections.current[3] = el)}
            >
                <div className="px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 xl:px-24 mx-auto">
                    <h2
                        data-animate
                        className="col-span-full text-3xl md:text-5xl font-bold text-center mb-10 "
                    >
                        Why Invest With Emaar Properties
                    </h2>
                    {whyInvest.map((loc, i) => (
                        <div
                            data-animate
                            key={i}
                            className=" px-10 py-10 text-center rounded-2xl hover:shadow-lg bg-[#292929] flex flex-col items-center gap-3 hover:shadow-2xl transition border border-[#3E3E3E]"
                        >
                            <h3 data-animate className="font-semibold text-lg ">
                                {loc.whyPoint}
                            </h3>
                            <p data-animate className="text-sm text-[#fff]">
                                {loc.whyPointDis} Projects
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* AMENITIES IMAGES SECTION */}
            <section
                className="pt-24 bg-white "
                ref={(el) => (sections.current[4] = el)}
            >
                <h2
                    data-animate
                    className="col-span-full text-3xl md:text-5xl font-bold text-center mb-10 text-black"
                >
                    gallery & Lifestyle
                </h2>
                <div className="grid md:grid-cols-3 grid-cols-1 " data-animate>
                    {ImagesSection.map((item, idx) => (
                        <div
                            key={idx}
                            className="group relative overflow-hidden shadow-md hover:shadow-2xl transition-all duration-700"
                        >
                            <div className="relative xl:h-96 h-64 w-full overflow-hidden">
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:opacity-0 group-hover:scale-105"
                                />
                                <img
                                    src={item.hoverImg}
                                    alt={item.title}
                                    className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 ease-in-out group-hover:opacity-100 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out bg-gradient-to-t from-black/60 via-black/40 to-transparent">
                                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide px-3">
                                        {item.title}
                                    </h2>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* DEVELOPER FIT SECTION CTA  */}
            <section
                ref={(el) => (sections.current[5] = el)}
                // ref={(el) => (sections.current[5] = el)}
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
                            className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-wide leading-tight text-white"
                        >
                            {" "}
                            Talk to a
                            <br />
                            <span className="mt-2 inline-block">Property Specialist</span>
                        </h3>

                        <p
                            data-animate
                            className="mt-6 text-sm md:text-lg text-gray-300 tracking-wide md:max-w-2xl mx-auto"
                        >
                            Get expert guidance on Emmar Properties and find your perfect
                            investment opportunity.
                        </p>
                    </div>

                    <div
                        data-animate
                        className="mt-8 sm:mt-10 flex flex-col sm:flex-row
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
                            <div className="pl-[3.4rem] pr-[2.1rem] group-hover:pl-[2.1rem] group-hover:pr-[3.4rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
                                Contact Now
                            </div>
                        </button>

                        <button className="md:mt-10 cursor-pointer border border-white/40 relative bg-white/10 py-3 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]">
                            <div className=" px-[3.4rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
                                Schedule Visit
                            </div>
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

const primeLocations = [
    { name: "Proven Track Record", projects: 45 },
    { name: "Premium Quality", projects: 28 },
    { name: "Strong Appreciation", projects: 32 },
    { name: "Global Brand", projects: 15 },
];

const whyInvest = [
    {
        whyPoint: "Downtown Dubai",
        whyPointDis: "27 years of delivering iconic landmarks and communities",
    },
    {
        whyPoint: "Dubai Marina",
        whyPointDis: "World-class construction standards and materials",
    },
    {
        whyPoint: "Dubai Hills",
        whyPointDis: "27 years of delivering iconic landmarks and communities",
    },
    {
        whyPoint: "Creek Harbour",
        whyPointDis: "Recognized and trusted brand worldwide",
    },
];

const ImagesSection = [
    {
        title: "Landscaped Podium & Recreational Spaces",
        img: "https://testapi.remarkhr.com/priv-assets/others/1.webp",
        hoverImg: "https://testapi.remarkhr.com/priv-assets/others/1.webp",
    },
    {
        title: "Swimming Pool & Kide'Pool",
        img: "https://testapi.remarkhr.com/priv-assets/others/2.webp",
        hoverImg: "https://testapi.remarkhr.com/priv-assets/others/2.webp",
    },
    {
        title: "Jogging Track & Open Greens",
        img: "https://testapi.remarkhr.com/priv-assets/others/3.webp",
        hoverImg: "https://testapi.remarkhr.com/priv-assets/others/3.webp",
    },
    {
        title: "Children's play Area",
        img: "https://testapi.remarkhr.com/priv-assets/others/4.webp",
        hoverImg: "https://testapi.remarkhr.com/priv-assets/others/4.webp",
    },
    {
        title: "Fully Equipped Gymnasium",
        img: "https://testapi.remarkhr.com/priv-assets/others/5.webp",
        hoverImg: "https://testapi.remarkhr.com/priv-assets/others/5.webp",
    },
    {
        title: "Multipurpose Sports Court",
        img: "https://testapi.remarkhr.com/priv-assets/others/6.webp",
        hoverImg: "https://testapi.remarkhr.com/priv-assets/others/6.webp",
    },
];
