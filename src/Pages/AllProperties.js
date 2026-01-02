
import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import Lenis from "@studio-freight/lenis"
import { Icon } from "@iconify/react"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import FeaturedPropertiesLight from "../Components/FeaturedProperties"

const properties = [
    {
        id: 1,
        image: "https://plus.unsplash.com/premium_photo-1697729905864-e7fed3d84681",
        location: "Downtown Dubai",
        developer: "Emaar Properties",
        tag: "Luxury Waterfront Developer",
        title: "Burj Royale Tower",
        price: "AED 2,500,000",
        beds: "2–4 Beds",
        size: "1,850 sq.ft",
    },
    {
        id: 2,
        image: "https://plus.unsplash.com/premium_photo-1724122064181-f1e56c449b9a",
        location: "Dubai Marina",
        developer: "DAMAC Properties",
        tag: "Premium Lifestyle Living",
        title: "Marina Pearl Residences",
        price: "AED 1,800,000",
        beds: "1–3 Beds",
        size: "1,450 sq.ft",
    },
    {
        id: 3,
        image: "https://plus.unsplash.com/premium_photo-1680806489346-8d7e5f4630d9",
        location: "Palm Jumeirah",
        developer: "Nakheel",
        tag: "Iconic Island Communities",
        title: "Palm Oceanic Villas",
        price: "AED 8,500,000",
        beds: "5–7 Beds",
        size: "6,200 sq.ft",
    },
    {
        id: 4,
        image: "https://plus.unsplash.com/premium_photo-1683888229114-183b04b18e4d",
        location: "Business Bay",
        developer: "Meraas",
        tag: "Innovative Urban Living",
        title: "Business Bay Heights",
        price: "AED 1,200,000",
        beds: "1–2 Beds",
        size: "980 sq.ft",
    },
    {
        id: 5,
        image: "https://plus.unsplash.com/premium_photo-1672330527956-78fbebc06cdb",
        location: "Dubai Hills Estate",
        developer: "Emaar Properties",
        tag: "Luxury Waterfront Developer",
        title: "Emirates Hills Estate",
        price: "AED 4,750,000",
        beds: "4–6 Beds",
        size: "4,100 sq.ft",
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        location: "City Walk",
        developer: "Meraas",
        tag: "Urban Luxury Living",
        title: "City Walk Residences",
        price: "AED 2,200,000",
        beds: "2–3 Beds",
        size: "1,650 sq.ft",
    },
    {
        id: 7,
        image: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1",
        location: "JVC",
        developer: "Sobha Realty",
        tag: "Smart Living Spaces",
        title: "Sobha Green Acres",
        price: "AED 1,100,000",
        beds: "1–2 Beds",
        size: "1,050 sq.ft",
    },
]

const developers = [
    {
        name: "Emaar Properties",
        subtitle: "Iconic Towers & Communities",
        projects: "24 Projects",
        icon: "mdi:office-building-outline",
    },
    {
        name: "DAMAC Properties",
        subtitle: "Ultra-Luxury Residences",
        projects: "24 Projects",
        icon: "mdi:diamond-stone",
    },
    {
        name: "Dubai Properties",
        subtitle: "Integrated Communities",
        projects: "24 Projects",
        icon: "mdi:star-four-points",
    },
    {
        name: "Meraas",
        subtitle: "Beachfront & Urban Projects",
        projects: "24 Projects",
        icon: "mdi:target",
    },
    {
        name: "Nakheel",
        subtitle: "Palm & Waterfront Projects",
        projects: "24 Projects",
        icon: "mdi:palm-tree",
    },
    {
        name: "Sobha Realty",
        subtitle: "Premium Residential",
        projects: "24 Projects",
        icon: "mdi:sparkles",
    },
]

const areas = [
    {
        name: "Downtown Dubai",
        properties: "156 Properties",
        price: "From AED 1.2M",
        image:
            "https://api.visko.group/public/assets/img/uploads/ticket-docs/1767091230_a3700c68d1a7e8b12229.webp",
    },
    {
        name: "Dubai Marina",
        properties: "243 Properties",
        price: "From AED 950K",
        image:
            "https://api.visko.group/public/assets/img/uploads/ticket-docs/1767091275_16e5347ccb8b2f8815d0.webp",
    },
    {
        name: "Palm Jumeirah",
        properties: "89 Properties",
        price: "From AED 3.5M",
        image:
            "https://api.visko.group/public/assets/img/uploads/ticket-docs/1767091295_5fe7438b407bfb3f85cb.webp",
    },
    {
        name: "JVC",
        properties: "178 Properties",
        price: "From AED 650K",
        image:
            "https://images.unsplash.com/photo-1582407947304-fd86f028f716",
    },
]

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

gsap.registerPlugin(ScrollTrigger)

export default function AllProperties() {
    const navigate = useNavigate();
    const ITEMS_PER_PAGE = 6

    const [open, setOpen] = useState(null)
    const [menuOpen, setMenuOpen] = useState(false)
    const [preview, setPreview] = useState(null)

    const menuRef = useRef(null)
    const menuOverlay = useRef(null)
    const menuItems = useRef([])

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

    // PropertyCard SECTION PAGINATION START
    const [page, setPage] = useState(1)

    const totalPages = Math.ceil(properties.length / ITEMS_PER_PAGE)
    const start = (page - 1) * ITEMS_PER_PAGE
    const visibleItems = properties.slice(start, start + ITEMS_PER_PAGE)
    // PropertyCard SECTION PAGINATION END


    /* ====================== MENU ANIMATION ====================== */
    useEffect(() => {
        if (!menuRef.current || !menuOverlay.current) return

        if (menuOpen) {
            gsap.to(menuOverlay.current, { opacity: 1, pointerEvents: "auto", duration: 0.35 })
            gsap.fromTo(menuRef.current, { x: "100%" }, { x: "0%", duration: 0.9, ease: "power4.out" })
            gsap.fromTo(
                menuItems.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.08, delay: 0.25 }
            )
        } else {
            gsap.to(menuOverlay.current, { opacity: 0, pointerEvents: "none", duration: 0.25 })
            gsap.to(menuRef.current, { x: "100%", duration: 0.6, ease: "power3.inOut" })
        }
    }, [menuOpen])

    /* ====================== MAGNETIC ====================== */
    const magnetic = (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - r.left - r.width / 2
        const y = e.clientY - r.top - r.height / 2
        gsap.to(e.currentTarget, { x: x * 0.25, y: y * 0.25, duration: 0.45 })
    }

    const resetMagnetic = (e) => { gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.6 }) }

    return (
        <>
            {/* HERO */}
            <section className="relative min-h-[100vh] lg:min-h-[800px] w-full overflow-hidden text-white" >
                {/* BG */}
                <div ref={heroBg} className="absolute inset-0 bg-cover bg-center scale-110 "
                    style={{ backgroundImage: "url(https://api.visko.group/public/assets/img/uploads/ticket-docs/1767087535_43812e7177272dfe0c0a.webp)", }} />
                <div className="absolute inset-0 bg-black/65" />

                {/* NAVBAR */}
                <div className="relative z-20 flex items-center justify-between px-4 sm:px-8 lg:px-12 py-4">
                    <Link to="/">
                        {/* <div className="text-xl font-semibold tracking-widest">VISKO</div>
            <div className="text-[10px] tracking-[0.3em] text-white/60"> REAL ESTATE </div> */}
                        <img className="w-30" src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1767079710_638b89f1e84599189d51.webp" alt="" />
                    </Link>

                    <div className="flex items-center gap-10 text-sm">
                        <a href="/#" class="relative inline-block group font-medium tracking-wide text-white" >
                            <span class="relative block overflow-hidden h-[1.5em]">
                                <span className="block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-hover:opacity-0" >Get In Touch </span>
                                <span className="absolute left-0 top-full block opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:top-0 group-hover:opacity-100">Get In Touch </span>
                            </span>
                            <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-current origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" ></span>
                        </a>
                        {/* <span className="tracking-widest">MENU ☰</span> */}
                        <span onClick={() => setMenuOpen(true)} className="cursor-pointer tracking-widest hover:text-[#d7aC61] transition" > MENU ☰ </span>
                    </div>
                </div>

                {/* CONTENT */}
                <div ref={heroContent} className="relative z-20 mt-10 flex flex-col items-center text-center px-4 sm:px-6">
                    <h1 className="text-[28px] sm:text-[40px] md:text-[64px] font-semibold">Luxury Living & Prime Investment in</h1>
                    <h2 className="mt-2 text-[42px] sm:text-[56px] md:text-[70px] font-serif text-[#d7aC61]">DUBAI</h2>
                    <p className=" mt-3 max-w-3xl text-xs sm:text-sm md:text-base text-white/75 leading-relaxed">
                        {/* Every Few Minutes, A Premium Property Finds Its Owner In Dubai */}
                        Discover premium properties from trusted developers across Dubai's most sought-after locations
                    </p>

                    {/* SEARCH BAR SECTION  */}
                    <div ref={heroContent} className="mt-6 w-full max-w-7xl flex flex-col lg:flex-row items-stretch lg:items-center gap-4 rounded-xl px-4 py-4"
                    >
                        {/* LOCATION */}
                        <div className="relative w-full lg:min-w-[260px]">
                            <button onClick={() => setOpen(open === "location" ? null : "location")}
                                className=" w-full h-[48px] px-4 flex items-center justify-between rounded-lg border border-white/80 text-sm text-white bg-transparent hover:border-white transition bg-black/55 backdrop-blur-xl ">
                                <span>Location</span>
                                <Icon icon="mdi:chevron-down" width="22" className={`transition-transform duration-300 ${open === "location" ? "rotate-180" : ""}`} />              </button>

                            {open === "location" && (
                                <div className="absolute top-[60px] left-0 w-full rounded-lg bg-black/70 backdrop-blur-xl border border-white/80 overflow-hidden z-50">
                                    {["Down Town Dubai", "Dubai Marina", "Palm Jumeirah", "Business Bay"].map(
                                        (item) => (
                                            <div key={item} onClick={() => setOpen(null)}
                                                className="px-4 py-3 text-sm text-white/80 hover:bg-white/10 cursor-pointer" >
                                                {item}
                                            </div>
                                        )
                                    )}
                                </div>
                            )}
                        </div>

                        {/* PROPERTY TYPE */}
                        <div className="relative min-w-[260px]">
                            <button onClick={() => setOpen(open === "type" ? null : "type")}
                                className="w-full h-[48px] px-4 flex items-center justify-between rounded-lg border border-white/80 text-sm text-white bg-transparent hover:border-white transition bg-black/55 backdrop-blur-xl ">
                                <span>Property Type</span>
                                <Icon icon="mdi:chevron-down" width="22" className={`transition-transform duration-300 ${open === "location" ? "rotate-180" : ""}`} />
                            </button>
                        </div>

                        {/* BUDGET */}
                        <div className="relative min-w-[260px]">
                            <button onClick={() => setOpen(open === "budget" ? null : "budget")} className="w-full h-[48px] px-4 flex items-center justify-between rounded-lg border border-white/80 text-sm text-white bg-transparent hover:border-white transition bg-black/55 backdrop-blur-xl ">
                                <span>Budget (AED)</span>
                                <Icon icon="mdi:chevron-down" width="22" className={`transition-transform duration-300 ${open === "location" ? "rotate-180" : ""}`} /></button>
                        </div>
                        <div className="relative min-w-[260px]">
                            <button onClick={() => setOpen(open === "developer" ? null : "developer")} className="w-full h-[48px] px-4 flex items-center justify-between rounded-lg border border-white/80 text-sm text-white bg-transparent hover:border-white transition bg-black/55 backdrop-blur-xl ">
                                <span>Developer</span>
                                <Icon icon="mdi:chevron-down" width="22" className={`transition-transform duration-300 ${open === "developer" ? "rotate-180" : ""}`} /></button>
                        </div>

                        {/* SEARCH BUTTON */}
                        <button className="h-[48px] px-8 rounded-lg flex items-center gap-3 bg-gradient-to-r from-[#d7aC61] to-[#c0934c] text-white text-sm font-medium hover:bg-[#C0934C] transition" >
                            <Icon icon="material-symbols:search" width="24" height="24" />Search
                        </button>
                    </div>


                    {/* MENU OVERLAY + SIDE MENU */}
                    {menuOpen && (
                        <>
                            <div ref={menuOverlay} onClick={() => setMenuOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
                            <div ref={menuRef} className="fixed top-0 right-0 h-screen w-full md:w-[420px] bg-black/70 backdrop-blur-2xl border-l border-white/20 px-6 sm:px-10 py-10 z-50">
                                <div className="flex justify-end">
                                    <button onClick={() => setMenuOpen(false)} className="text-xl text-white/60 hover:text-white"> ✕ </button>
                                </div>
                                <div className="mt-6">
                                    <div className="text-xl tracking-widest">VISKO</div>
                                    <div className="text-[10px] tracking-[0.3em] text-white/40">REAL ESTATE</div>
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
                                <button className="mt-16 w-full rounded-full py-3 border border-white/30 text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-700">BOOK A CONSULTATION </button>
                                <div className="absolute bottom-8 left-10 text-xs text-white/40">© 2025 Visko Real Estate</div>
                            </div>

                            {/* IMAGE PREVIEW */}
                            {preview && (
                                <div className="fixed top-32 right-[460px] w-[280px] h-[380px] rounded-xl overflow-hidden border border-white/20 z-50 hidden md:block">
                                    <img src={preview} alt="" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/30" />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section >

            <FeaturedPropertiesLight ref={(el) => (sections.current[0] = el)} />


            <section ref={(el) => (sections.current[1] = el)} className="relative bg-black text-white py-24 px-4 md:px-12 lg:px-24 overflow-hidden">
                {/* SOFT GRADIENT */}
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black pointer-events-none" />

                <div className="relative z-10 w-full mx-auto">

                    {/* HEADER */}
                    <div data-animate className="flex items-center justify-between mb-14">
                        <div>
                            <h2 data-animate className="text-3xl md:text-4xl font-semibold tracking-wide">
                                Trusted Dubai Developers
                            </h2>
                            <p data-animate className="mt-2 text-sm md:text-base text-[#696969]">
                                Behind These Premium Projects
                            </p>
                        </div>

                        <Link
                            to="/developers"
                            className="hidden md:flex items-center gap-2 text-sm text-gray-300 hover:text-white transition"
                        >
                            View All
                            <Icon icon="mdi:arrow-right" />
                        </Link>
                    </div>

                    {/* CARDS */}
                    <div data-animate className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
                        {developers.map((dev, i) => (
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

                                    <div className="mt-4 flex items-center justify-center gap-1 text-xs text-gray-500">
                                        <Icon icon="mdi:office-building" />
                                        {dev.projects}
                                    </div>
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


            {/* PROPERTY FILTER SECTION START */}
            <section ref={(el) => (sections.current[2] = el)} className="bg-white py-20 px-4 lg:px-20">
                {/* Header */}
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl  font-bold text-gray-900">
                        All Properties
                    </h2>
                    <p className="text-sm md:text-base text-gray-500 mt-2">
                        Hand-Picked Premium Listings
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-10">
                    {/* ================= FILTER SIDEBAR ================= */}
                    <aside className="bg-white rounded-2xl p-6 shadow-sm h-fit sticky top-24">
                        <FilterBlock title="Areas" items={["Downtown Dubai", "Dubai Marina", "Palm Jumeirah", "JVC", "MBR City"]} />
                        <FilterBlock title="Property Type" items={["Apartment", "Villa", "Penthouse", "Townhouse"]} />
                        <FilterBlock title="Developer" items={["Emaar", "DAMAC", "Meraas", "Nakheel", "Sobha"]} />

                        <div className="mt-6">
                            <p className="text-sm md:text-base font-semibold mb-2">Price Range</p>
                            <input type="range" className="w-full accent-black" />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>AED 1M</span>
                                <span>AED 10M</span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <p className="text-sm md:text-base font-semibold mb-2">Status</p>
                            <label className="flex items-center gap-2 text-sm md:text-base text-gray-600">
                                <input type="checkbox" />
                                Ready To Move
                            </label>
                            <label className="flex items-center gap-2 text-sm md:text-base text-gray-600 mt-1">
                                <input type="checkbox" />
                                Off-Plan
                            </label>
                        </div>
                    </aside>

                    {/* ================= PROPERTY GRID ================= */}
                    <div>
                        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
                            {visibleItems.map((item) => (
                                <PropertyCard key={item.id} item={item} />
                            ))}
                        </div>

                        {/* ================= PAGINATION ================= */}
                        <div className="flex justify-center items-center gap-3 mt-14">
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button key={i} onClick={() => setPage(i + 1)} className={`h-10 w-10 rounded-full border text-sm transition ${page === i + 1 ? "bg-black text-white" : "bg-white hover:bg-gray-100"}`}>
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            {/* PROPERTY FILTER SECTION END */}


            {/* Popular Areas in Dubai SECTION START */}
            <section ref={(el) => (sections.current[3] = el)} className="bg-white py-20 px-4 md:px-10 lg:px-20">
                <div className="text-center mb-14">
                    <h2 data-animate className="text-3xl md:text-4xl font-bold tracking-wide">
                        Popular Areas in Dubai
                    </h2>
                    <p data-animate className="mt-2 text-sm text-[#696969]">
                        Explore prime locations across the city
                    </p>
                </div>

                {/* ================= CARDS ================= */}
                <div className=" flex gap-6  overflow-x-auto pb-4 md:grid md:grid-cols-2  lg:grid-cols-4  md:overflow-visible ">
                    {areas.map((area, index) => (
                        <div data-animate
                            key={index}
                            className="group relative min-w-[280px] md:min-w-0 h-[200px] rounded-xl overflow-hidden cursor-pointer"
                        >
                            {/* IMAGE */}
                            <img
                                src={area.image}
                                alt={area.name}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* DARK OVERLAY */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent" />

                            {/* CONTENT */}
                            <div data-animate className="relative z-10 h-full flex flex-col justify-between p-4 text-white">

                                {/* TOP (EMPTY FOR BALANCE) */}
                                <div />

                                {/* BOTTOM */}
                                <div className="flex items-end justify-between">
                                    <div>
                                        <p className="flex items-center gap-1 text-sm md:text-base font-medium pb-2">
                                            <Icon icon="mdi:map-marker" />
                                            {area.name}
                                        </p>
                                        <p className="text-xs text-gray-200 mt-1">
                                            <Icon icon="mdi:builder" />{area.properties}
                                        </p>
                                    </div>

                                    <p className="text-xs text-gray-200">
                                        {area.price}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </section>
            {/* Popular Areas in Dubai SECTION END */}


            <section
                ref={(el) => (sections.current[4] = el)}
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
                            Not Sure Which Developer or
                            <br />
                            <span className="mt-2 inline-block">Property is Right?</span>
                        </h3>

                        <p
                            data-animate
                            className="mt-6 text-sm md:text-lg text-gray-300 tracking-wide md:max-w-2xl mx-auto"
                        >
                            Talk to a Dubai property expert. Get personalized recommendations based on your investment goals and lifestyle preferences.
                        </p>
                    </div>

                    <div data-animate className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center" >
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
                                WhatsApp Us
                            </div>
                        </button>

                        <button className="md:mt-10 cursor-pointer border border-white/40 relative bg-white/10 py-3 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]">
                            <div className=" px-[3.4rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover:text-black text-white">
                                Book a Call
                            </div>
                        </button>
                    </div>
                </div>
            </section>

        </>
    )
}


// // /* =================  FILTER BLOCK COMPONENTS
function FilterBlock({ title, items }) {
    return (
        <div className="mb-6">
            <p className="text-sm font-semibold mb-3">{title}</p>
            {items.map((item, i) => (
                <label key={i} className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <input type="checkbox" />
                    {item}
                </label>
            ))}
        </div>
    )
}

// // /* =================   PROPERTY CARD SECTION 
function PropertyCard({ item }) {
    return (
        <div className="group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-xl border border-black/5  transition-all duration-[900ms] ease-[cubic-bezier(.19,1,.22,1)] hover:-translate-y-2 hover:shadow-[0_60px_140px_rgba(212,175,55,0.28)] card-animate">
            <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-[#d7ac61]/25 via-transparent to-transparent" />

            <div className="relative h-[380px] sm:h-[480px] overflow-hidden">
                <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.12] group-hover:brightness-95 group-hover:contrast-110"
                />

                <div className="absolute top-4 left-4 z-10">
                    <span className="flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-gray-800 shadow">
                        <Icon icon="mdi:map-marker" className="text-gray-600" />
                        {item.location}
                    </span>
                </div>
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[20%]  bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),rgba(0,0,0,0.6))] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                <div className="border border-white/30 absolute bottom-4 left-4 right-4 rounded-xl bg-white/10 backdrop-blur-md px-4 py-3 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold text-white">
                            {item.developer}
                        </p>
                        <p className="text-xs text-gray-200">
                            {item.tag}
                        </p>
                    </div>

                    <div className="h-9 w-9 rounded-full bg-white  flex items-center justify-center shadow transition-transform duration-500 group-hover:rotate-45">
                        <Icon icon="mdi:arrow-top-right" className="text-black" />
                    </div>
                </div>
            </div>

            <div className="relative p-6 text-gray-900 duration-200">
                {/* <p className="text-[0.65rem] uppercase tracking-[0.35em] text-[#d7ac61]"> {item.location} </p> */}
                <h3 className="mt-2 text-lg font-medium leading-snug"> {item.title} </h3>

                {/* META */}
                <div className="mt-4 flex items-end justify-between">
                    <div>
                        <p className="text-xl font-semibold">{item.price}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{item.size}</p>
                    </div>
                    <span className="text-xs text-gray-500">{item.beds}</span>
                </div>

                {/* CTA */}

                <div className="mt-5 ">
                    <div className="relative group/button">
                        <Link to="/single" className="mt-4 w-fit relative flex items-center gap-2 rounded-full border bg-black px-3 py-2.5 text-sm font-medium text-white  group-hover/button:bg-gradient-to-b from-[#d7aC61] to-[#c0934c] transition-all duration-700 ease-[cubic-bezier(0.51,0.026,0.368,1.016)] hover:bg-[#D7AC61] hover:border-[#D7AC61]">
                            <div className="absolute flex px-2 py-1.5 justify-start items-center inset-0">
                                <div className="w-[0%] group-hover/button:w-full transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]"></div>
                                <div className="rounded-full shrink-0 flex justify-center items-center h-full aspect-square bg-white text-black text-sm font-medium
               transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] ">
                                    <div className=" text-black group-hover:text-black group-hover/button:-rotate-45 transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]">
                                        <Icon icon="mdi:arrow-right" className="w-full h-full text-xl" />
                                    </div>
                                </div>
                            </div>
                            <span className="pl-[1.9rem] text-sm pr-[1.1rem]  group-hover/button:pl-[1.1rem]  group-hover/button:pr-[1.9rem] transition-all duration-700">
                                View Projects
                            </span>
                        </Link>
                    </div>
                </div>

            </div>
            {/* FOCUS ICON */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center border border-[#d7ac61]/40 rounded-full opacity-0 scale-75 transition-all duration-[900ms] group-hover:opacity-100 group-hover:scale-100">
                    <Icon icon="material-symbols:filter-center-focus-outline-sharp" className="text-white" width="30" height="30" />
                </div>
            </div>
        </div>
    )
}
