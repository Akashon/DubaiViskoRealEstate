// FEATURE PROPERTY SECTION CODE
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import { Icon } from "@iconify/react"
import { Link } from "react-router-dom"
gsap.registerPlugin(ScrollTrigger)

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
    location: "Dubai Marina",
    developer: "DAMAC Properties",
    tag: "Premium Lifestyle Living",
    title: "Marina Pearl Residences",
    price: "AED 1,800,000",
    beds: "1–3 Beds",
    size: "1,450 sq.ft",
    image: "https://plus.unsplash.com/premium_photo-1724122064181-f1e56c449b9a",
  },
  {
    id: 3,
    location: "Palm Jumeirah",
    developer: "Nakheel",
    tag: "Iconic Island Communities",
    title: "Palm Oceanic Villas",
    price: "AED 8,500,000",
    beds: "5–7 Beds",
    size: "6,200 sq.ft",
    image: "https://plus.unsplash.com/premium_photo-1680806489346-8d7e5f4630d9",
  },
  {
    id: 4,
    location: "Business Bay",
    developer: "Meraas",
    tag: "Innovative Urban Living",
    title: "Business Bay Heights",
    price: "AED 1,200,000",
    beds: "1–2 Beds",
    size: "980 sq.ft",
    image: "https://plus.unsplash.com/premium_photo-1683888229114-183b04b18e4d",
  },
  {
    id: 5,
    location: "Dubai Hills Estate",
    developer: "Emaar Properties",
    tag: "Luxury Waterfront Developer",
    title: "Emirates Hills Estate",
    price: "AED 4,750,000",
    beds: "4–6 Beds",
    size: "4,100 sq.ft",
    image: "https://plus.unsplash.com/premium_photo-1672330527956-78fbebc06cdb",
  },
]

export default function FeaturedPropertiesLight() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardsRef = useRef([])

  const [sliderRef] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    slides: { perView: 1.1, spacing: 20 },
    breakpoints: {
      "(min-width: 640px)": { slides: { perView: 2.2, spacing: 24 } },
      "(min-width: 1024px)": { slides: { perView: 3.2, spacing: 28 } },
      "(min-width: 1280px)": { slides: { perView: 4.5, spacing: 32 } },
    },
  })

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true })

      tl.fromTo(
        sectionRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
      )
        .fromTo(
          headingRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          "-=0.6"
        )

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
        onEnter: () => tl.play(),
      })
    })

    return () => ctx.revert()
  }, [])

  gsap.utils.toArray(".card-animate").forEach((card) => {
    const img = card.querySelector("img")
    const content = card.querySelector(".relative.p-6")

    card.addEventListener("mouseenter", () => {
      gsap.to(img, {
        scale: 1.14,
        duration: 1.6,
        ease: "power3.out"
      })
      gsap.to(content, {
        y: -6,
        duration: 0.8,
        ease: "power2.out"
      })
    })

    card.addEventListener("mouseleave", () => {
      gsap.to(img, {
        scale: 1,
        duration: 1.2,
        ease: "power3.out"
      })
      gsap.to(content, {
        y: 0,
        duration: 0.8,
        ease: "power2.out"
      })
    })
  })


  return (
    <section ref={sectionRef} className="relative py-28 px-4 md:px-10 lg:px-20 overflow-hidden bg-[#f8f9fb]" >
      {/* 🎥 LIGHT VIDEO */}
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-20 " >
        <source
          src="https://cdn.coverr.co/videos/coverr-dubai-skyline-day-9381/1080p.mp4"
          type="video/mp4"
        />
      </video>

      {/* SOFT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-white" />

      <div className="relative z-10">
        {/* HEADING */}
        <div ref={headingRef} className="mb-16 max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.4em] text-[#d7ac61] mb-4 text-center">
            EXCLUSIVE COLLECTION
          </p>
          <h2 className="text-3xl md:text-5xl font-light text-gray-900 text-center">
            Dubai’s Most
            <span className="block font-semibold">
              Prestigious Properties
            </span>
          </h2>
          <p className="pt-4 text-center max-w-xl mx-auto">Handpicked properties located in landmark destinations, offering exceptional lifestyle value and long-term growth.</p>
        </div>

        {/* SLIDER */}
        <div ref={sliderRef} className="keen-slider">
          {properties.map((item, index) => (
            <div key={item.id} ref={(el) => (cardsRef.current[index] = el)} className="keen-slider__slide group cursor-pointer" >

              <div className="group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-xl border border-black/5  transition-all duration-[900ms] ease-[cubic-bezier(.19,1,.22,1)] hover:-translate-y-2 hover:shadow-[0_60px_140px_rgba(212,175,55,0.28)] card-animate">

                {/* GOLD AURA EDGE */}
                <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-[#d7ac61]/25 via-transparent to-transparent" />

                {/* IMAGE */}
                <div className="relative h-[380px] sm:h-[480px] overflow-hidden">
                  <img src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.12] group-hover:brightness-95 group-hover:contrast-110" />

                  {/* LOCATION BADGE */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-gray-800 shadow">
                      <Icon icon="mdi:map-marker" className="text-gray-600" />
                      {item.location}
                    </span>
                  </div>
                  <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[20%]  bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  {/* VIGNETTE */}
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

                  {/* FOCUS ICON */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-16 items-center justify-center border border-[#d7ac61]/40 rounded-full opacity-0 scale-75 transition-all duration-[900ms] group-hover:opacity-100 group-hover:scale-100">
                      <Icon icon="material-symbols:filter-center-focus-outline-sharp" className="text-white" width="30" height="30" />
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
                    <div className="relative group/button w-fit">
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

