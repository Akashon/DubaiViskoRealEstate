import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useNavigate } from "react-router-dom";
gsap.registerPlugin(ScrollTrigger);

const images = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D",
  "https://plus.unsplash.com/premium_photo-1682377521715-95d16dc51943?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8",
  "https://images.unsplash.com/photo-1602774895672-b553538bceb9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM1fHx8ZW58MHx8fHx8",
];

export default function PropertyHeroPremium() {
  const sectionRef = useRef(null);
  const priceRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate()


  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    slideChanged(s) {
      setCurrentSlide(s.track.details.rel);
    },
  });

  const pageRef = useRef(null);

  /* ================= GSAP INIT ================= */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".fade-up", {
        opacity: 0,
        y: 60,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: pageRef.current,
          start: "top 85%",
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  /* ================= KEEN SLIDER ================= */
  const [similerSliderRef] = useKeenSlider({
    loop: true,
    slides: { perView: 1.15, spacing: 16 },
    breakpoints: {
      "(min-width: 640px)": { slides: { perView: 2.2, spacing: 20 } },
      "(min-width: 1024px)": { slides: { perView: 3.2, spacing: 24 } },
    },
  });

  /* PRELOAD IMAGES */
  useEffect(() => {
    let count = 0;
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        count++;
        if (count === images.length) setLoaded(true);
      };
    });
  }, []);

  /* PARALLAX + PRICE */
  useEffect(() => {
    if (!loaded) return;

    gsap.to(".parallax-img", {
      yPercent: 10,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.fromTo(
      priceRef.current,
      { innerText: 0 },
      {
        innerText: 2500000,
        duration: 2,
        ease: "power3.out",
        snap: { innerText: 1 },
      }
    );
  }, [loaded]);

  const detailsRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      ".fade-up",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: detailsRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <>
      <section className="relative w-full min-h-screen bg-black overflow-hidden">
        {/* SKELETON */}
        {!loaded && (
          <div className="absolute inset-0 bg-gray-900  z-50" />
        )}

        {/* SLIDER */}
        <div ref={sliderRef} className="keen-slider h-screen">
          {images.map((img, i) => (
            <div key={i} className="keen-slider__slide relative">
              <img
                src={img}
                alt=""
                className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-[1200ms]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/10" />
            </div>
          ))}
        </div>

        {/* TOP LEFT */}
        <div className="absolute top-6 left-6 z-20">
          {/* <button className="backdrop-blur-xl bg-white/10 border border-white/20 px-5 py-2.5 rounded-full text-white flex items-center gap-2 shadow-xl hover:bg-white/20 transition">
            <Icon icon="mdi:arrow-left" className="text-lg" />
            Back
          </button> */}
          <button
            onClick={() => navigate(-1)}
            className="backdrop-blur-xl bg-white/10 border border-white/20 px-5 py-2.5 rounded-full text-white flex items-center gap-2 shadow-xl hover:bg-white/20 transition"
          >
            <Icon icon="mdi:arrow-left" className="text-lg" />
            Back
          </button>
        </div>

        {/* TOP RIGHT */}
        <div className="absolute top-6 right-6 z-20 flex gap-3">
          {["mdi:heart-outline", "mdi:share-variant-outline"].map((icon) => (
            <button
              key={icon}
              className="backdrop-blur-xl bg-white/10 border border-white/20 w-11 h-11 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition"
            >
              <Icon icon={icon} className="text-xl" />
            </button>
          ))}
        </div>

        {/* THUMBNAILS */}
        <div className="absolute bottom-72 left-1/2 -translate-x-1/2 z-20 hidden md:flex gap-4 ">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => slider.current?.moveToIdx(i)}
              className={`w-32 h-20 rounded-xl border-3 backdrop-blur-xl bg-white/10 overflow-hidden border transition-all duration-300 ${currentSlide === i
                ? "border-[#CAAB82] scale-105 shadow-2xl"
                : "border-white/30 hover:border-white/60"
                }`}
            >
              <img
                src={img}
                alt=""
                className="w-full h-full object-cover hover:scale-110 transition duration-700"
              />
            </button>
          ))}
        </div>

        {/* BOTTOM CONTROLS */}
        <div className="absolute md:bottom-48 bottom-64 left-1/2 -translate-x-1/2 z-20 backdrop-blur-xl bg-white/10 border border-white/20 rounded-full px-6 py-3 flex items-center gap-6 shadow-2xl">
          {/* DOTS */}
          <div className="flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => slider.current?.moveToIdx(i)}
                className={`h-2 rounded-full transition-all duration-300 ${currentSlide === i
                  ? "w-8 bg-[#CAAB82]"
                  : "w-2 bg-white/40"
                  }`}
              />
            ))}
          </div>

          {/* ARROWS */}
          <div className="flex gap-3">
            <button
              onClick={() => slider.current?.prev()}
              className="backdrop-blur-xl bg-white/10 border border-white/20 w-11 h-11 rounded-full flex items-center justify-center text-white hover:scale-110 transition"
            >
              <Icon icon="mdi:chevron-left" className="text-2xl" />
            </button>
            <button
              onClick={() => slider.current?.next()}
              className="backdrop-blur-xl bg-white/10 border border-white/20 w-11 h-11 rounded-full flex items-center justify-center text-white hover:scale-110 transition"
            >
              <Icon icon="mdi:chevron-right" className="text-2xl" />
            </button>
          </div>
        </div>

        {/* INFO BAR */}
        <div className="absolute bottom-0 left-0 w-full backdrop-blur-2xl bg-white/10 border-t border-white/20 z-30">
          <div className="px-6 lg:px-32 py-6 flex flex-col lg:flex-row justify-between gap-6 text-white">
            <div>
              <div className="flex gap-2 mb-2">
                <span className="text-xs md:text-sm font-semibold px-3 py-1 rounded-full bg-white/10 text-[#d7aC61]">
                  OFF-PLAN
                </span>
                <span className="text-xs md:text-sm font-semibold px-3 py-1 rounded-full text-[#d7aC61]">
                  EMAAR PROPERTIES
                </span>
              </div>

              <h1 className="text-2xl lg:text-5xl font-semibold tracking-wide">
                Marina Heights Residences
              </h1>

              <p className="text-sm md:text-lg text-white/70 flex items-center gap-2 mt-1">
                <Icon icon="mdi:map-marker-outline" />
                Dubai Marina, Dubai, UAE
              </p>
            </div>

            <div className="lg:text-right relative">
              <p className="text-sm text-white/60">Starting From</p>

              <div className="relative inline-block">
                <div className="absolute -inset-6 bg-[#d7aC61]/20 blur-3xl rounded-full" />
                <p className="relative text-4xl font-semibold tracking-wider text-[#d7aC61]">
                  AED 2,500,000
                </p>
              </div>

              <p className="text-xs md:text-base text-white/60 mt-1">
                AED 1,020 / Sq.Ft
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILS SECTION */}
      <section ref={detailsRef} className="bg-whtie px-6 lg:px-32 py-14">
        {/* STATS BAR */}
        <div className="bg-[#F9F8F6] rounded-2xl p-6 flex flex-wrap gap-16 items-center justify-between fade-up">
          {[
            { icon: "mdi:bed-outline", label: "Bedrooms", value: "3" },
            { icon: "mdi:bathtub-outline", label: "Bathrooms", value: "3" },
            { icon: "mdi:ruler-square", label: "Size", value: "2,450 Sq.Ft" },
            {
              icon: "mdi:calendar-check-outline",
              label: "Completion",
              value: "Q4 2025",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[#F4EFE9] flex items-center justify-center text-[#CAAB82]">
                <Icon icon={item.icon} className="text-2xl" />
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-500">{item.label}</p>
                <p className="text-sm md:text-base font-medium">{item.value}</p>
              </div>
            </div>
          ))}

          <button className="ml-auto bg-[#1C1C1E] text-white px-6 py-3 rounded-lg text-sm flex items-center gap-2">
            <Icon icon="mdi:phone-outline" />
            Enquiry Now
          </button>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-14 h-full">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-2 space-y-12 overflow-y-auto pr-4 ">
            {/* DESCRIPTION */}
            <div className="fade-up">
              <h2 className="text-3xl font-bold mb-5">Description</h2>
              <p className="text-sm md:text-base text-[#696969] leading-relaxed max-w-4xl">
                Marina Heights Residences offers an unparalleled living
                experience in the heart of Dubai Marina. These meticulously
                designed apartments feature floor-to-ceiling windows with
                stunning marina and sea views, premium finishes, and smart home
                technology throughout.
                <br />
                <br />
                The development includes world-class amenities such as an
                infinity pool, state-of-the-art fitness center, private cinema,
                and direct beach access. Located within walking distance of
                Marina Walk, residents enjoy easy access to fine dining, retail,
                and entertainment options.
              </p>
            </div>

            {/* PROPERTY HIGHLIGHTS */}
            <div className="fade-up">
              <h2 className="text-3xl font-bold mb-6">Property Highlights</h2>
              <div className="flex flex-wrap gap-4">
                {[
                  "Floor-to-Ceiling Windows",
                  "Smart Home Automation",
                  "Premium Italian Finishes",
                  "Marina & Sea Views",
                  "Private Balcony",
                  "Maid’s Room",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="px-4 py-2 rounded-lg bg-[#F9F6F0] text-sm md:text-base text-[#CAAB82] flex items-center gap-2"
                  >
                    <Icon icon="mdi:check-circle-outline" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* AMENITIES */}
            <div className="fade-up">
              <h2 className="text-3xl font-bold mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 ">
                {[
                  { icon: "mdi:pool", label: "Infinity Pool" },
                  { icon: "mdi:dumbbell", label: "Fitness Center" },
                  { icon: "mdi:car-parking-lights", label: "Covered Parking" },
                  { icon: "mdi:home-automation", label: "Smart Home" },
                  { icon: "mdi:account-tie", label: "Concierge" },
                  { icon: "mdi:movie-open-outline", label: "Cinema Room" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-4 flex items-center gap-3 border border-[#E6E6E6]"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#F9F6F0] flex items-center justify-center text-[#CAAB82]">
                      <Icon icon={item.icon} className="text-2xl" />
                    </div>
                    <p className="text-sm md:text-base font-medium">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= FLOOR PLANS ================= */}
            <div className="reveal">
              <h2 className="text-3xl font-bold mb-6">
                Floor Plans & Configurations
              </h2>

              {/* Tabs */}
              <div className="flex overflow-y-auto overflow-hide  gap-2 bg-[#F5F5F5] rounded-xl p-2 w-full justify-between shadow-soft mb-6">
                {["1BR", "2BR", "3BR", "4BR"].map((tab, i) => (
                  <button
                    key={i}
                    className={`px-20 py-2 rounded-lg text-sm md:text-base font-medium transition
                ${i === 0
                        ? "bg-white text-black"
                        : "text-[#696969] hover:bg-white bg-[#F9F8F6]"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Floor plan box */}
              <div className="bg-white rounded-2xl shadow-soft p-6 border border-[#E6E6E6]">
                <div className="grid md:grid-cols-3 gap-6 mb-6 text-sm">
                  <div>
                    <p className="text-[#696969] text-sm md:text-base">
                      Unit Type
                    </p>
                    <p className="font-medium text-sm md:text-base">1 BR</p>
                  </div>
                  <div>
                    <p className="text-[#696969] text-sm md:text-base">Size</p>
                    <p className="font-medium text-sm md:text-base">
                      880 Sq. Ft
                    </p>
                  </div>
                  <div>
                    <p className="text-[#696969] text-sm md:text-base">
                      Starting From
                    </p>
                    <p className="font-semibold text-[#CAAB82] text-sm md:text-base">
                      AED 2,100,000
                    </p>
                  </div>
                </div>

                <div className="h-[280px] md:h-[460px] rounded-xl text-sm md:text-base bg-[#F9F8F6] flex items-center justify-center text-[#696969] text-sm">
                  Floor Plan Preview
                </div>
              </div>
            </div>

            {/* ================= LOCATION ================= */}
            <div className="reveal">
              <h2 className="text-3xl font-bold mb-6">Location & Nearby</h2>

              <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
                <div className="h-[300px] md:h-[380px] text-sm md:text-base rounded-xl bg-[#F9F8F6] flex items-center justify-center text-[#696969] text-sm">
                  Interactive Map
                </div>
              </div>

              {/* Nearby Icons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 ">
                {[
                  {
                    icon: "mdi:shopping",
                    label: "Marina Mall",
                    time: "5 Min Walk",
                  },
                  {
                    icon: "mdi:school-outline",
                    label: "Dubai British School",
                    time: "10 Min Drive",
                  },
                  {
                    icon: "mdi:hospital-box-outline",
                    label: "Mediclinic",
                    time: "8 Min Drive",
                  },
                  {
                    icon: "mdi:train-variant",
                    label: "Metro Station",
                    time: "3 Min Walk",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl shadow-soft p-4 flex items-center gap-4 border border-[#E6E6E6]"
                  >
                    <div>
                      <Icon
                        icon={item.icon}
                        className="text-3xl text-[#CAAB82]"
                      />
                      <p className="text-sm md:text-base font-medium">
                        {item.label}
                      </p>
                      <p className="text-xs md:text-sm text-[#696969]">
                        {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="lg:col-span-1">
            <div className="space-y-8 lg:sticky lg:top-24">
              {/* INTEREST CARD */}
              <div className="bg-white rounded-2xl p-6 fade-up border border-[#E6E6E6]">
                <h3 className="font-semibold text-base md:text-xl mb-2">
                  Interested In This Property?
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Get expert advice from our property specialists
                </p>

                <div className="space-y-3">
                  <button className="w-full bg-[#1C1C1E]  text-white py-3 rounded-lg text-sm md:text-base">
                    Call Now
                  </button>
                  <button className="w-full border border-[#E6E6E6] py-3 rounded-lg text-sm md:text-base">
                    WhatsApp
                  </button>
                  <button className="w-full border border-[#E6E6E6] py-3 rounded-lg text-sm md:text-base flex items-center justify-center gap-2">
                    <Icon icon="mdi:calendar-outline" />
                    Schedule Visit
                  </button>
                </div>
              </div>

              {/* PAYMENT PLAN */}
              <div className="bg-white rounded-2xl p-6 fade-up border border-[#E6E6E6]">
                <h3 className="font-semibold text-base md:text-xl mb-4">
                  Payment Plan
                </h3>
                {[
                  { label: "Booking", value: "10%" },
                  { label: "During Construction", value: "50%" },
                  { label: "On Handover", value: "40%" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between text-sm md:text-base py-2 last:border-none"
                  >
                    <span className="text-[#696969]">{item.label}</span>
                    <span className="font-medium text-[#CAAB82]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* BROCHURE */}
              <div className="bg-[#1C1C1E] text-white rounded-2xl p-6 fade-up ">
                <h3 className="font-semibold text-base md:text-xl mb-1">
                  Download Brochure
                </h3>
                <p className="text-sm md:text-base text-[#696969] mb-4">
                  Get detailed information about this project
                </p>
                <div className="mt-9 py-4 w-full opacity-100 translate-y-0 lg:translate-y-6 lg:group-hover:opacity-100 lg:group-hover:translate-y-0transition-all duration-700 ease-out">
                  <button
                    to="/single-developer"
                    className="cursor-pointer relative bg-black w-full py-3.5 px-8 rounded-full text-white text-sm tracking-wide bg-gradient-to-r from-[#d7ac61] to-[#c0934c] hover:bg-gradient-to-r hover:from-[#c0934c] hover:to-[#fafafa] hover:text-black transition-all duration-700"
                  >
                    Explore Developer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className=" mx-auto px-6 lg:px-32 py-20 bg-[#F9F8F6]">
        <div className="reveal">
          <p className="text-sm md:text-base text-[#696969] mb-1">
            You may also like
          </p>
          <h2 className="text-4xl font-semibold mb-10">Similar Properties</h2>

          <div ref={similerSliderRef} className="keen-slider">
            {[1, 2, 3].map((i) => (
              <div key={i} className="keen-slider__slide">
                <div className="bg-white rounded-2xl border border-[#ECECEC] overflow-hidden transition hover:shadow-lg">
                  {/* IMAGE */}
                  <div className="relative h-[280px] overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1613553507747-5f8d62ad5904?w=900&auto=format&fit=crop&q=60"
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-5 space-y-3">
                    <p className="text-base tracking-wide text-[#C7A76A] font-medium uppercase">
                      Nakheel
                    </p>

                    <h3 className="text-lg md:text-2xl font-semibold leading-tight">
                      Palm Royal Villas
                    </h3>

                    <p className="text-sm md:text-lg text-[#696969] flex items-center gap-1">
                      <Icon
                        icon="mdi:map-marker-outline"
                        className="text-base"
                      />
                      Palm Jumeirah
                    </p>

                    {/* DIVIDER */}
                    <div className="h-px bg-[#EFEFEF] my-3" />

                    {/* META */}
                    <div className="flex items-center gap-4 text-sm md:text-lg text-[#696969]">
                      <span className="flex items-center gap-1">
                        <Icon icon="mdi:bed-outline" />5
                      </span>
                      <span className="flex items-center gap-1">
                        <Icon icon="mdi:bathtub-outline" />6
                      </span>
                      <span className="flex items-center gap-1">
                        <Icon icon="mdi:ruler-square" />
                        5,200 Sq.Ft
                      </span>
                    </div>

                    {/* PRICE */}
                    <div className="pt-2">
                      <p className="text-xs md:text-base text-[#696969]">
                        Starting From
                      </p>
                      <p className="text-sm md:text-lg font-semibold tracking-wide">
                        AED 8,900,000
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

