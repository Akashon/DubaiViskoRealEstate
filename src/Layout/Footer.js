// // this is final nice design code 


import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
    const footerRef = useRef(null);


    useEffect(() => {
        const ctx = gsap.context(() => {
            // gsap.from(".reveal", {
            //     scrollTrigger: {
            //         trigger: footerRef.current,
            //         start: "top 80%",
            //     },
            //     y: 50,
            //     opacity: 0,
            //     duration: 1.1,
            //     ease: "power4.out",
            //     stagger: 0.18,
            // });

            gsap.from(".reveal", {
                y: 40,
                opacity: 0,
                stagger: 0.12,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 85%",
                },
            })


            gsap.from(".logo-anim", {
                scrollTrigger: {
                    trigger: ".logo-anim",
                    start: "top 85%",
                },
                y: 30,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                delay: 0.2,
            });
        }, footerRef);

        return () => ctx.revert();
    }, []);

    return (
        <footer
            ref={footerRef}
            className=" relative overflow-hidden text-white
      bg-gradient-to-br from-[#041517] via-[#0A0A0A] to-[#d7ac61]/80 pt-12"
        >
            {/* Luxury diagonal texture */}
            <div
                className="absolute inset-0 opacity-[0.06]
        bg-[repeating-linear-gradient(135deg,#ffffff_0,#ffffff_1px,transparent_1px,transparent_18px)]"
            />

            {/* Depth overlay */}
            <div className="absolute inset-0 bg-black/20" />

            <div className="relative z-10 px-6 py-16 lg:px-20">
                {/* TOP GRID */}
                <div className="grid gap-12 lg:grid-cols-4">
                    {/* Newsletter */}

                    <div className="reveal">
                        {/* Inquiry Form */}
                        <div className="reveal">
                            <h2 className="text-3xl font-semibold leading-tight">
                                GET EXPERT ADVICE NOW!
                            </h2>

                            <form className="mt-6 space-y-3">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full rounded-lg  bg-white/10 px-4 py-1.5 text-sm text-white placeholder:text-white/60 outline-none ring-1 ring-white/15"
                                />
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="tel"
                                        placeholder="Contact Number"
                                        className="w-full rounded-lg  bg-white/10 px-4 py-1.5 text-sm text-white placeholder:text-white/60 outline-none ring-1 ring-white/15"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        className="w-full rounded-lg  bg-white/10 px-4 py-1.5 text-sm text-white placeholder:text-white/60 outline-none ring-1 ring-white/15"
                                    />
                                </div>
                                <textarea
                                    placeholder="Message"
                                    rows={2}
                                    className="w-full rounded-lg  bg-white/10 px-4 py-1.5 text-sm text-white placeholder:text-white/60 outline-none ring-1 ring-white/15 resize-none"
                                />
                                <button
                                    type="submit"
                                    className="w-full rounded-lg bg-gradient-to-r from-[#d7ac61] to-[#c0934c] px-4 py-1.5 text-sm text-sm font-medium hover:opacity-90 transition cursor-pointer"
                                >
                                    Send
                                </button>
                            </form>
                        </div>

                    </div>

                    {/* Services */}
                    <div className="reveal">
                        <h4 className="mb-5 font-semibold tracking-wide">Services</h4>
                        <ul className="space-y-3 text-sm text-white/70">
                            {[
                                "Developers",
                                "Hot Properties",
                                "Premium Properties",
                                "ROI Calculator",
                                "Off Plan Area",
                            ].map((item) => (
                                <li
                                    key={item}
                                    className="cursor-pointer hover:text-white transition"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div className="reveal">
                        <h4 className="mb-5 font-semibold tracking-wide">Resources</h4>
                        <ul className="space-y-3 text-sm text-white/70">
                            <li className="hover:text-white transition"> <a href="/#contact"> Contact Us</a> </li>
                            <li className="hover:text-white transition">About Us</li>
                            <li className="hover:text-white transition">Recognitions</li>
                            <li className="flex items-center gap-2 cursor-pointer">
                                Luxury Assets
                                <span className="rounded bg-gradient-to-r from-[#d7aC61] to-[#c0934c] px-2 py-0.5 text-xs">
                                    NEW
                                </span>
                            </li>
                            <li className="hover:text-white transition">News</li>
                            <li className="hover:text-white transition">Feedback</li>
                        </ul>
                    </div>

                    {/* Office */}
                    <div className="reveal">
                        <h4 className="mb-5 font-semibold tracking-wide">Our Office</h4>
                        <p className="text-sm text-white/70 leading-relaxed">
                            Burj Khalifa / Dubai Mall Metro Station, Dubai
                        </p>

                        <p className="mt-4 font-semibold">P: +1 (009) 544-7818</p>
                        <p className="text-sm text-white/70">
                            support@visko.com
                        </p>

                        <p className="mt-3 text-sm text-white/70">
                            ⏰ Mon–Fri 10am–10pm
                        </p>
                    </div>
                </div>

                {/* LOGO */}
                <div className="logo-anim mt-16 flex justify-center">
                    <img
                        src="https://api.visko.group/public/assets/img/uploads/ticket-docs/1767079710_638b89f1e84599189d51.webp"
                        alt="Visko Logo"
                        className="h-30 opacity-90"
                    />
                </div>

                {/* BOTTOM BAR */}
                <div
                    className="mt-16 flex flex-col items-center justify-between gap-6 
          border-t border-white/10 pt-6 text-sm text-white/60 lg:flex-row"
                >
                    <p>© 2025 Visko Real Estate. All rights reserved.</p>
                    <div className="flex gap-4  ">
                        {[
                            "mdi:facebook",
                            "mdi:instagram",
                            "mdi:twitter",
                            "mdi:linkedin",
                        ].map((icon, index) => (
                            <span
                                key={index}
                                className="group relative cursor-pointer w-12 h-12 flex items-center justify-center rounded-full bg-white/5 text-white/70 transition-all duration-300 ease-out
                                          hover:bg-white/10 hover:text-white hover:scale-110 hover:-translate-y-1 " >
                                <Icon icon={icon} className="text-2xl relative z-10" />

                                {/* glow ring */}
                                <span className=" pointer-events-none absolute inset-0 rounded-full border border-white/20 opacity-0 scale-100 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-125" /></span>
                        ))}
                    </div>

                    <div className="flex gap-4">
                        <span className="cursor-pointer hover:text-white transition">
                            Privacy Policy
                        </span>
                        <span className="cursor-pointer hover:text-white transition">
                            Terms & Condition
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";

// export default function Footer() {
//   const footerRef = useRef(null);

//   useEffect(() => {
//     gsap.fromTo(
//       footerRef.current.querySelectorAll(".animate"),
//       { opacity: 0, y: 40 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 1,
//         stagger: 0.15,
//         ease: "power3.out",
//       }
//     );
//   }, []);

//   return (
//     <footer
//       ref={footerRef}
//       className="relative bg-gradient-to-br from-[#06181b] to-[#0b2a2e] text-white overflow-hidden"
//     >
//       {/* Decorative Lines */}
//       <div className="absolute inset-0 opacity-10 bg-[linear-gradient(120deg,transparent_40%,rgba(255,255,255,0.1)_50%,transparent_60%)]" />

//       <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-10">
//         {/* Top Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 border-b border-white/10 pb-16">

//           {/* Newsletter */}
//           <div className="animate lg:col-span-1">
//             <h3 className="text-3xl font-semibold mb-6 leading-tight">
//               Subscribe to Our <br /> Newsletter.
//             </h3>

//             <div className="flex items-center bg-white/10 rounded-xl overflow-hidden">
//               <input
//                 type="email"
//                 placeholder="Enter email"
//                 className="flex-1 px-4 py-3 bg-transparent outline-none text-sm placeholder:text-white/60"
//               />
//               <button className="px-4 text-primary hover:scale-110 transition">
//                 ➤
//               </button>
//             </div>

//             <label className="flex items-center gap-2 text-sm mt-4 text-white/70">
//               <input type="checkbox" className="accent-primary" />
//               Agree to our <span className="underline">Terms & Condition</span>?
//             </label>
//           </div>

//           {/* Services */}
//           <div className="animate">
//             <h4 className="font-semibold mb-5">Services</h4>
//             <ul className="space-y-3 text-white/70 text-sm">
//               {[
//                 "Customer Experience",
//                 "Training Programs",
//                 "Business Strategy",
//                 "ESG Consulting",
//                 "Development Hub",
//               ].map((item, i) => (
//                 <li
//                   key={i}
//                   className="hover:text-white transition cursor-pointer"
//                 >
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Resources */}
//           <div className="animate">
//             <h4 className="font-semibold mb-5">Resources</h4>
//             <ul className="space-y-3 text-white/70 text-sm">
//               {[
//                 "Contact us",
//                 "Team Member",
//                 "Recognitions",
//                 "Careers",
//                 "News",
//                 "Feedback",
//               ].map((item, i) => (
//                 <li
//                   key={i}
//                   className="hover:text-white transition cursor-pointer flex items-center gap-2"
//                 >
//                   {item}
//                   {item === "Careers" && (
//                     <span className="text-xs bg-primary px-2 py-0.5 rounded-full">
//                       NEW
//                     </span>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Office */}
//           <div className="animate">
//             <h4 className="font-semibold mb-5">Our Office</h4>
//             <p className="text-white/70 text-sm mb-4 leading-relaxed">
//               993 Renner Burg, West Rond, <br />
//               MT 94251-030, USA.
//             </p>
//             <p className="text-sm mb-2">
//               <strong>P:</strong> +1 (009) 544-7818
//             </p>
//             <p className="text-sm mb-2">
//               <strong>M:</strong> support@bexon.com
//             </p>
//             <p className="text-sm text-white/60">
//               Mon-Fri 10am-10pm
//             </p>
//           </div>
//         </div>

//         {/* Brand Section */}
//         <div className="animate flex flex-col lg:flex-row items-center justify-between pt-12 gap-8">
//           <div className="flex items-center gap-5">
//             {/* <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
//               <div className="w-8 h-8 bg-white/90 rotate-45" />
//             </div>
//             <h1 className="text-6xl font-bold tracking-tight">Bexon</h1> */}
//             <img src="https://api.visko.group/public/assets/img/uploads/ticket-docs/Frame%20709%20(1).png" alt=""/>
//           </div>

//           {/* Social */}
//           <div className="flex gap-4">
//             {["f", "i", "x", "in"].map((icon, i) => (
//               <div
//                 key={i}
//                 className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition cursor-pointer"
//               >
//                 {icon}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Bottom */}
//         <div className="animate mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-white/60 gap-4">
//           <p>© 2025 Bexon. All rights reserved.</p>
//           <div className="flex gap-4">
//             <span className="hover:text-white cursor-pointer">Privacy Policy</span>
//             <span className="hover:text-white cursor-pointer">
//               Terms & Condition
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Scroll Top */}
//       <button className="fixed bottom-6 right-6 w-12 h-12 bg-white text-black rounded-full shadow-lg hover:scale-110 transition">
//         ↑
//       </button>
//     </footer>
//   );
// }


// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";

// export default function Footer() {
//     const footerRef = useRef(null);

//     useEffect(() => {
//         gsap.from(footerRef.current.querySelectorAll(".gsap"), {
//             opacity: 0,
//             y: 30,
//             duration: 0.8,
//             stagger: 0.12,
//             ease: "power2.out",
//         });
//     }, []);

//     return (
//         <footer
//             ref={footerRef}
//             className="relative bg-[#071c20] text-white overflow-hidden"
//         >
//             {/* subtle diagonal lines */}
//             <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.03)_0,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_12px)] opacity-40" />

//             <div className="relative max-w-[1400px] mx-auto px-8 pt-20">
//                 {/* TOP GRID */}
//                 <div className="grid grid-cols-1 lg:grid-cols-4 gap-14 border-b border-white/10 pb-16">

//                     {/* Newsletter */}
//                     <div className="gsap">
//                         <h3 className="text-[34px] font-semibold leading-tight mb-8">
//                             Subscribe to Our <br /> Newsletter.
//                         </h3>

//                         <div className="flex items-center bg-white/10 rounded-lg h-12 overflow-hidden">
//                             <input
//                                 type="email"
//                                 placeholder="Enter email"
//                                 className="flex-1 h-full px-4 bg-transparent outline-none text-sm placeholder:text-white/60"
//                             />
//                             <button className="px-4 text-[#1f9c9a]">
//                                 ➤
//                             </button>
//                         </div>

//                         <label className="flex items-center gap-2 mt-4 text-sm text-white/70">
//                             <input type="checkbox" className="accent-[#1f9c9a]" />
//                             Agree to our <span className="underline">Terms & Condition</span>?
//                         </label>
//                     </div>

//                     {/* Services */}
//                     <div className="gsap">
//                         <h4 className="font-semibold mb-6">Services</h4>
//                         <ul className="space-y-3 text-sm text-white/70">
//                             <li>Customer Experience</li>
//                             <li>Training Programs</li>
//                             <li>Business Strategy</li>
//                             <li>Training Program</li>
//                             <li>ESG Consulting</li>
//                             <li>Development Hub</li>
//                         </ul>
//                     </div>

//                     {/* Resources */}
//                     <div className="gsap">
//                         <h4 className="font-semibold mb-6">Resources</h4>
//                         <ul className="space-y-3 text-sm text-white/70">
//                             <li>Contact us</li>
//                             <li>Team Member</li>
//                             <li>Recognitions</li>
//                             <li className="flex items-center gap-2">
//                                 Careers
//                                 <span className="bg-[#1f9c9a] text-xs px-2 py-0.5 rounded-full">
//                                     NEW
//                                 </span>
//                             </li>
//                             <li>News</li>
//                             <li>Feedback</li>
//                         </ul>
//                     </div>

//                     {/* Office */}
//                     <div className="gsap">
//                         <h4 className="font-semibold mb-6">Our Office</h4>
//                         <p className="text-sm text-white/70 leading-relaxed mb-4">
//                             993 Renner Burg, West Rond, <br />
//                             MT 94251-030, USA.
//                         </p>
//                         <p className="text-sm mb-2">
//                             <strong>P:</strong> +1 (009) 544-7818
//                         </p>
//                         <p className="text-sm mb-2">
//                             <strong>M:</strong> support@bexon.com
//                         </p>
//                         <p className="text-sm text-white/60">
//                             Mon-Fri 10am-10pm
//                         </p>
//                     </div>
//                 </div>

//                 {/* BRAND */}
//                 <div className="gsap flex items-center gap-6 py-14 justify-center">
//                     {/* <div className="w-20 h-20 bg-[#1f9c9a] rounded-lg flex items-center justify-center">
//             <div className="w-10 h-10 bg-white rotate-45" />
//           </div>
//           <h1 className="text-[120px] font-bold leading-none tracking-tight">
//             Bexon
//           </h1> */}
//                     <img
//                         src="https://api.visko.group/public/assets/img/uploads/ticket-docs/Frame%20709%20(1).png"
//                         alt="Visko Logo"
//                         className="h-35 opacity-90"
//                     />
//                 </div>

//                 {/* BOTTOM */}
//                 <div className="gsap flex flex-col md:flex-row justify-between items-center border-t border-white/10 py-6 text-sm text-white/60">
//                     <p>© 2025 Bexon All right reserved</p>

//                     <div className="flex gap-6 mt-3 md:mt-0">
//                         <span>Privacy Policy</span>
//                         <span>Terms & Condition</span>
//                     </div>
//                 </div>
//             </div>

//         </footer>
//     );
// }
