
// this is my home page code and don't change my design change only animation and transiotion i want to added init builder property smooth butter animaiton  and trantion and give me full code

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import Lenis from "@studio-freight/lenis"
import { Icon } from "@iconify/react"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

gsap.registerPlugin(ScrollTrigger)

const developers = [
  {
    name: "EMAAR",
    tag: "Luxury & Branded Residences",
    title: "Luxury Living Redefined",
    stats: "40,000+ Homes · Since 2002",
    location: "DAMAC Hills, Business Bay",
    image: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1",
  },
  {
    name: "DAMAC",
    tag: "Luxury & Branded Residences",
    title: "Luxury Living Redefined",
    stats: "40,000+ Homes · Since 2002",
    location: "DAMAC Hills, Business Bay",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    name: "NAKHEEL",
    tag: "Luxury & Branded Residences",
    title: "Luxury Living Redefined",
    stats: "40,000+ Homes · Since 2002",
    location: "DAMAC Hills, Business Bay",
    image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
  },
  {
    name: "SOBHA",
    tag: "Luxury & Branded Residences",
    title: "Luxury Living Redefined",
    stats: "40,000+ Homes · Since 2002",
    location: "DAMAC Hills, Business Bay",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6",
  },
  {
    name: "MERAAS",
    tag: "Luxury & Branded Residences",
    title: "Luxury Living Redefined",
    stats: "40,000+ Homes · Since 2002",
    location: "DAMAC Hills, Business Bay",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
]

export default function App() {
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
  const [open, setOpen] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(null)
  const [preview, setPreview] = useState(null)

  const hero = useRef(null)
  const bg = useRef(null)
  const content = useRef(null)
  const search = useRef(null)
  const menuRef = useRef(null)
  const menuOverlay = useRef(null)
  const menuItems = useRef([])


  const [sliderRef] = useKeenSlider({
    loop: false,
    slides: {
      perView: 1.1,
      spacing: 20,
    },
    breakpoints: {
      "(min-width: 640px)": {
        slides: { perView: 2.2, spacing: 24 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 3.2, spacing: 28 },
      },
      "(min-width: 1280px)": {
        slides: { perView: 4, spacing: 10 },
      },
    },
  })


  /* ====================== LENIS + GSAP INIT ====================== */
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.07, // butter smooth
      smoothWheel: true,
      smoothTouch: false,
    })

    const raf = (time) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    lenis.on("scroll", ScrollTrigger.update)
    ScrollTrigger.refresh()

    /* ====================== HERO MASTER TIMELINE ====================== */
    const tl = gsap.timeline({
      defaults: { ease: "power4.out" },
    })

    tl.fromTo(
      bg.current,
      { scale: 1.35, filter: "brightness(0.6)", },
      { scale: 1.05, filter: "brightness(1)", duration: 2.6, }
    )

    tl.fromTo(
      content.current.children,
      { y: 120, opacity: 0, rotationX: 22, transformPerspective: 1200, filter: "blur(12px)", },
      { y: 0, opacity: 1, rotationX: 0, filter: "blur(0px)", duration: 1.5, stagger: 0.16, },
      "-=1.8"
    )

    tl.fromTo(
      search.current,
      { y: 40, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 1.1 },
      "-=0.9"
    )

    /* ====================== PARALLAX ====================== */
    gsap.to(bg.current, {
      y: 120,
      ease: "none",
      scrollTrigger: { trigger: hero.current, start: "top top", end: "bottom top", scrub: 1.2, },
    })

    /* ====================== DEVELOPER CARDS ====================== */
    gsap.fromTo(
      ".group",
      { y: 90, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.18, duration: 1.1, scrollTrigger: { trigger: ".group", start: "top 85%", }, }
    )

    return () => {
      ScrollTrigger.killAll()
      lenis.destroy()
    }
  }, [])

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
      <section ref={hero} className="relative min-h-[100vh] lg:min-h-[1090px] w-full overflow-hidden text-white" >
        {/* BG */}
        <div ref={bg} className="absolute inset-0 bg-cover bg-center scale-110 "
          style={{ backgroundImage: "url(https://api.visko.group/public/assets/img/uploads/ticket-docs/1766225741_cd66dabfe36e87891e5f.webp)", }} />
        <div className="absolute inset-0 bg-black/65" />

        {/* NAVBAR */}
        <div className="relative z-20 flex items-center justify-between px-4 sm:px-8 lg:px-12 py-4">
          <div>
            {/* <div className="text-xl font-semibold tracking-widest">VISKO</div>
            <div className="text-[10px] tracking-[0.3em] text-white/60"> REAL ESTATE </div> */}
            <img className="w-30" src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1767079710_638b89f1e84599189d51.webp" alt="" />
          </div>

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
        <div ref={content} className="relative z-20 mt-10 flex flex-col items-center text-center px-4 sm:px-6">
          <h1 className="text-[28px] sm:text-[40px] md:text-[64px] font-semibold">Luxury Living & Prime Investment in</h1>
          <h2 className="mt-2 text-[42px] sm:text-[56px] md:text-[70px] font-serif text-[#d7aC61]">DUBAI</h2>
          <p className=" mt-3 max-w-3xl text-xs sm:text-sm md:text-base text-white/75 leading-relaxed">
            {/* Every Few Minutes, A Premium Property Finds Its Owner In Dubai */}
            Exclusive residential and investment properties in Dubai’s most prestigious locations.
          </p>
          <p className=" mt-3 max-w-4xl text-[11px] sm:text-xs md:text-sm text-white/55 leading-relaxed">
            Expert guidance to help you make confident property decisions, offering carefully selected homes in Dubai’s prime locations for global buyers and smart investors.
          </p>

          <button
            className="mt-10 cursor-pointer border border-white/40 relative bg-white/10 py-3 rounded-full min-w-[8.5rem] min-h-[2.92rem] group max-w-full flex items-center justify-start hover:bg-white hover:text-black transition transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080]"
          >
            <div className="absolute flex px-1 py-0.5 justify-start items-center inset-0">
              <div className="w-[0%] group-hover:w-full transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]"></div>
              <div className="rounded-full shrink-0 flex justify-center items-center shadow-[inset_1px_-1px_3px_0_black] h-full aspect-square  bg-gradient-to-r from-[#d7aC61] to-[#c0934c] text-white text-sm font-medium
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

          {/* SEARCH BAR SECTION  */}
          <div ref={search} className="mt-6 w-full max-w-5xl flex flex-col lg:flex-row items-stretch lg:items-center gap-4 rounded-xl px-4 py-4"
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

        {/* DEVELOPER CARD SECTION  */}
        <section className="relative mt-20 z-10 py-6 px-4 sm:px-10">
          <div ref={sliderRef} className="keen-slider gap-2"> {developers.map((dev, i) => {
            const isActive = activeIndex === i;
            return (
              <div key={i} onClick={() => setActiveIndex(i)} className={`keen-slider__slide group relative w-[260px] sm:w-[320px] lg:w-[345px] h-[300px] flex-shrink-0 rounded-xl overflow-hidden rounded-xl transition-all  ${isActive ? "w-[460px]" : "hover:w-[460px]"} `}>
                <img src={dev.image} alt={dev.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                {!isActive && (
                  <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 group-hover:opacity-0 group-hover:scale-95">
                    <h3 className="text-3xl font-semibold tracking-widest text-white"> {dev.name} </h3> </div>)}
                <div className={`absolute inset-0 p-[22px] flex flex-col justify-end text-white transition-all duration-500 ease-out ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0"}`}>
                  {dev.tag && (<span className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 backdrop-blur text-[11px] w-fit">
                    <Icon icon="mdi:star" className="w-3 h-3" /> {dev.tag} </span>)}
                  <h3 className="text-xl font-bold pb-0">{dev.name} </h3>
                  <h4 className="text-[20px] font-semibold py-1">{dev.title}</h4>
                  <p className="text-[14px] mt-1">{dev.stats}</p>
                  <div className="mt-1 py-1 text-[12px] text-white/60 flex items-center gap-1"> <Icon icon="mdi:map-marker" className="w-3 h-3" />{dev.location} </div>
                  <div className="absolute bottom-[18px] right-[18px]">
                    <button
                      className=" relative h-[42px] w-[42px] rounded-full bg-white/90 shadow-[inset_1px_2px_5px_#00000080] overflow-hidden transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] hover:bg-white hover:bg-gradient-to-r from-[#d7aC61] to-[#c0934c]">
                      {/* Hover fill */}
                      <span className=" absolute inset-0 scale-0 hover:scale-100 rounded-full hover:bg-gradient-to-r from-[#d7aC61] to-[#c0934c] text-balc transition-transform duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] " />
                      {/* Arrow */}
                      <Link to="/single-developer"
                        className=" relative z-10 flex items-center justify-center h-full w-full text-black transition-transform duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] hover:-rotate-45 hover:translate-x-[2px] hover:text-white" >
                        <Icon icon="mdi:arrow-right" className="text-xl" />
                      </Link>
                    </button>
                  </div>
                </div>
              </div>);
          })}
          </div>
        </section >
      </section >
    </>
  )
}
