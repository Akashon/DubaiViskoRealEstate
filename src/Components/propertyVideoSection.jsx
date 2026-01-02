// // import { useEffect, useRef, useState } from "react";
// // import { gsap } from "gsap";
// // import { ScrollTrigger } from "gsap/ScrollTrigger";

// // // GSAP setup
// // gsap.registerPlugin(ScrollTrigger);

// // export default function PropertyVideoSection({
// //     titleLine1 = "Dubai — Built for",
// //     titleLine2 = "Global Investors",
// //     subtitle = "A city designed for growth, lifestyle and long-term value.",
// //     image = "https://pngimg.com/d/house_PNG29.png",
// //     videoUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ",
// // }) {
// //     const sectionRef = useRef(null);
// //     const imageRef = useRef(null);
// //     const overlayRef = useRef(null);
// //     const titleRef = useRef(null);
// //     const subRef = useRef(null);

// //     const [open, setOpen] = useState(false);

// //     useEffect(() => {
// //         const ctx = gsap.context(() => {
// //             // Parallax image
// //             gsap.fromTo(
// //                 imageRef.current,
// //                 { scale: 1.25, y: 120 },
// //                 {
// //                     scale: 1,
// //                     y: 0,
// //                     ease: "none",
// //                     scrollTrigger: {
// //                         trigger: sectionRef.current,
// //                         start: "top bottom",
// //                         end: "bottom top",
// //                         scrub: true,
// //                     },
// //                 }
// //             );

// //             // Overlay depth
// //             gsap.fromTo(
// //                 overlayRef.current,
// //                 { opacity: 0.2 },
// //                 {
// //                     opacity: 1,
// //                     scrollTrigger: {
// //                         trigger: sectionRef.current,
// //                         start: "top 70%",
// //                         end: "top 20%",
// //                         scrub: true,
// //                     },
// //                 }
// //             );

// //             // Text synced with scroll
// //             gsap.fromTo(
// //                 titleRef.current,
// //                 { y: 80, opacity: 0 },
// //                 {
// //                     y: 0,
// //                     opacity: 1,
// //                     scrollTrigger: {
// //                         trigger: sectionRef.current,
// //                         start: "top 65%",
// //                         end: "top 35%",
// //                         scrub: true,
// //                     },
// //                 }
// //             );

// //             gsap.fromTo(
// //                 subRef.current,
// //                 { y: 40, opacity: 0 },
// //                 {
// //                     y: 0,
// //                     opacity: 1,
// //                     scrollTrigger: {
// //                         trigger: sectionRef.current,
// //                         start: "top 55%",
// //                         end: "top 30%",
// //                         scrub: true,
// //                     },
// //                 }
// //             );
// //         }, sectionRef);

// //         return () => ctx.revert();
// //     }, []);

// //     return (
// //         <>
// //             <section
// //                 ref={sectionRef}
// //                 className="relative w-full bg-[#f6efe6] py-10 md:py-16 overflow-hidden"
// //             >
// //                 {/* Floating light streaks */}
// //                 <div className="pointer-events-none absolute inset-0 z-10">
// //                     <span className="absolute left-[10%] top-[20%] h-40 w-1 rounded-full bg-white/20 blur-md animate-pulse" />
// //                     <span className="absolute left-[80%] top-[30%] h-52 w-1 rounded-full bg-orange-400/30 blur-md animate-pulse" />
// //                     <span className="absolute left-[50%] top-[70%] h-32 w-1 rounded-full bg-white/15 blur-md animate-pulse" />
// //                 </div>

// //                 <div className="relative mx-auto w-[92%] max-w-screen-2xl overflow-hidden rounded-[28px]">
// //                     {/* IMAGE */}
// //                     <img
// //                         ref={imageRef}
// //                         src={image}
// //                         alt="Premium Architecture"
// //                         className="h-[260px] w-full object-cover sm:h-[340px] md:h-[460px] lg:h-[560px]"
// //                     />

// //                     {/* OVERLAY */}
// //                     <div
// //                         ref={overlayRef}
// //                         className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/20"
// //                     />

// //                     {/* TOP NOTCH CURVE */}
// //                     <div className="absolute left-1/2 top-0 z-20 h-10 w-20 -translate-x-1/2 rounded-b-full bg-[#f6efe6]" />
// //                     {/* GLASS CONTENT */}
// //                     <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
// //                         <div className="max-w-4xl rounded-3xl border border-white/30 bg-white/10 px-6 py-8 text-center backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:px-10 sm:py-10">
// //                             <h1
// //                                 ref={titleRef}
// //                                 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-7xl"
// //                             >
// //                                 {titleLine1}
// //                                 <br className="hidden sm:block" />
// //                                 <span className="block bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
// //                                     {titleLine2}
// //                                 </span>
// //                             </h1>

// //                             <p
// //                                 ref={subRef}
// //                                 className="mx-auto mt-4 max-w-2xl text-sm font-light text-white/85 sm:text-base md:text-lg"
// //                             >
// //                                 {subtitle}
// //                             </p>
// //                         </div>
// //                     </div>

// //                     {/* PLAY BUTTON */}
// //                     <div className="absolute inset-0 z-30 flex items-center justify-center">
// //                         <button
// //                             onClick={() => setOpen(true)}
// //                             className="group relative flex h-20 w-20 items-center justify-center rounded-full border border-white/40 bg-white/25 backdrop-blur-xl transition hover:scale-110 md:h-24 md:w-24"
// //                         >
// //                             <span className="absolute inset-0 rounded-full bg-orange-500/30 opacity-0 blur-xl transition group-hover:opacity-100" />
// //                             <span className="absolute inset-[-6px] rounded-full border border-orange-400/40" />
// //                             <svg
// //                                 className="relative ml-1 h-8 w-8 fill-orange-400 md:h-10 md:w-10"
// //                                 viewBox="0 0 24 24"
// //                             >
// //                                 <path d="M8 5v14l11-7z" />
// //                             </svg>
// //                         </button>
// //                     </div>
// //                 </div>
// //             </section>

// //             {/* VIDEO MODAL */}
// //             {open && (
// //                 <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-md">
// //                     <button
// //                         onClick={() => setOpen(false)}
// //                         className="absolute right-6 top-6 text-white/80 hover:text-white text-3xl"
// //                     >
// //                         ×
// //                     </button>
// //                     <div className="w-[90%] max-w-4xl aspect-video overflow-hidden rounded-2xl">
// //                         <iframe
// //                             className="h-full w-full"
// //                             src={videoUrl}
// //                             title="Video"
// //                             allow="autoplay; fullscreen"
// //                             allowFullScreen
// //                         />
// //                     </div>
// //                 </div>
// //             )}
// //         </>
// //     );
// // }



import { useEffect, useRef, } from "react";
import { gsap } from "gsap";
import { useState } from "react";


export default function PropertyVideoSection() {
    const containerRef = useRef(null);
    const playRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const videoUrl =
        "https://www.youtube.com/embed/Scxs7L0vhZ4?autoplay=1&mute=1";


    const [open, setOpen] = useState(false);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(
            containerRef.current,
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 1.2 }
        )
            .fromTo(
                playRef.current,
                { scale: 0.5, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" },
                "-=0.5"
            )
            .fromTo(
                titleRef.current,
                { y: 50, opacity: 0, skewY: 5 },
                { y: 0, opacity: 1, skewY: 0, duration: 0.9 },
                "-=0.4"
            )
            .fromTo(
                subtitleRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                "-=0.6"
            );
    }, []);

    return (
        <div className="px-6 py-6 md:px-12 lg:px-24">
            <section
                ref={containerRef}
                className="relative w-full min-h-[650px] flex items-center justify-center overflow-hidden rounded-3xl bg-black shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
            >
                {/* Background Image */}
                <img
                    src="https://conkriti-architects.pages.dev/assets/House1-e29c2fd6.png"
                    alt="Dubai Property"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
                />

                {/* Glass Overlay */}
                <div className="absolute inset-0 bg-black/40  rounded-3xl" />

                {/* Top & Bottom Curves */}
                <div className="absolute left-1/2 top-0 z-20 w-26 h-12 -translate-x-1/2 rounded-b-full bg-[#d7ac61]/20" />
                <div className="absolute left-1/2 bottom-0 z-20 w-26 h-12 -translate-x-1/2 rounded-t-full bg-[#d7ac61]/20" />

                {/* Content */}
                <div className="relative z-10 text-center max-w-4xl px-4">
                    {/* Play Button */}

                    <div
                        ref={playRef}
                        onClick={() => setOpen(true)}
                        className="mx-auto mb-8 w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center cursor-pointer hover:scale-110 hover:bg-white/20 transition-all duration-500"
                    >
                        <div className="w-0 h-0 ml-1 border-l-[16px] border-l-white border-y-[12px] border-y-transparent" />
                    </div>

                    {/* Title */}
                    <h2
                        ref={titleRef}
                        className="text-white font-extrabold leading-tight tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-7xl drop-shadow-lg"
                    >
                        Dubai <span className="mx-2">—</span> Built for <br />
                        <span className="text-[#d7ac61]">Global Investors</span>
                    </h2>

                    {/* Subtitle */}
                    <p
                        ref={subtitleRef}
                        className="mt-6 text-white/80 text-sm sm:text-base md:text-lg drop-shadow-sm"
                    >
                        A city designed for growth, lifestyle and long-term value.
                    </p>
                </div>
            </section>
            {open && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-md">
                    <button
                        onClick={() => setOpen(false)}
                        className="absolute right-6 top-6 text-white/80 hover:text-white text-3xl"
                    >
                        ×
                    </button>
                    <div className="w-[90%] max-w-4xl aspect-video overflow-hidden rounded-2xl">
                        <iframe
                            className="h-full w-full"
                            src={videoUrl}
                            title="Video"
                            allow="autoplay; fullscreen"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
        </div>

    );
}
