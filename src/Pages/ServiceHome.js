
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesHomePage() {
    const sectionRef = useRef(null);

    useEffect(() => {
        // Lenis
        const lenis = new Lenis({
            smooth: true,
            duration: 1.1,
            easing: (t) => 1 - Math.pow(1 - t, 3),
        });

        const raf = (time) => {
            lenis.raf(time);
            requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);

        // GSAP
        const ctx = gsap.context(() => {
            gsap.from(".service-card", {
                y: 80,
                opacity: 0,
                scale: 0.95,
                stagger: 0.12,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
            });
        }, sectionRef);

        return () => {
            ctx.revert();
            lenis.destroy();
        };
    }, []);

    return (
        <>

            <section className="relative min-h-screen bg-black px-6 lg:px-24 py-28 overflow-hidden">

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* ================= COLUMN 1 ================= */}
                    <div className="space-y-8">

                        {/* Luxury Residential Sales */}
                        <div className="service-card bg-white rounded-2xl p-6 flex flex-col justify-between h-[280px]">
                            <div>
                                <h3 className="text-xl font-semibold mb-3">
                                    Luxury Residential Sales
                                </h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Strategically Selected Destinations Across Dubai That Define
                                    Prestige, Lifestyle Excellence, And Long-Term Investment Value.
                                </p>
                            </div>

                            {/* IMAGE PLACE */}
                            <div className="w-48 absolute h-32 rounded-xl overflow-hidden">
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-full h-full object-cover" />
                            </div>
                        </div>

                        {/* Investment Advisory */}
                        <div className="service-card bg-white rounded-2xl p-6 h-[420px]">
                            <h3 className="text-xl font-semibold mb-2">
                                Investment Advisory
                            </h3>
                            <p className="text-sm text-gray-600 mb-6">
                                Strategic Guidance For High-ROI Property Investments In Dubai
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-full h-20 bg-gray-200 rounded-lg" />
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-full h-20 bg-gray-300 rounded-lg" />
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-full h-20 bg-gray-200 rounded-lg" />
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-full h-20 bg-gray-300 rounded-lg" />
                            </div>
                        </div>

                    </div>

                    {/* ================= COLUMN 2 ================= */}
                    <div className="space-y-8 flex flex-col">

                        {/* Commercial Leasing */}
                        <div className="service-card relative rounded-2xl overflow-hidden h-[280px]">
                            <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/55" />
                            <div className="relative h-full p-6 flex flex-col justify-end text-white">
                                <h3 className="text-xl font-semibold">Commercial Leasing</h3>
                                <p className="text-sm text-white/80 mt-2">
                                    Prime Office Spaces And Retail Properties In Prestigious Locations
                                </p>
                            </div>
                        </div>

                        {/* SERVICES CENTER */}
                        <div className="flex items-center justify-center h-[120px]">
                            <h2 className="text-white text-5xl font-semibold tracking-wide">
                                Services
                            </h2>
                        </div>

                        {/* Developer Sales & Marketing */}
                        <div className="service-card bg-white rounded-2xl p-6 flex items-center justify-between h-[280px]">
                            <div>
                                <h3 className="text-xl font-semibold">
                                    Developer Sales & Marketing
                                </h3>
                                <p className="text-sm text-gray-600 mt-2">
                                    End-To-End Support For New Development Projects
                                </p>
                            </div>

                            {/* IMAGE PLACE */}
                            <div className="w-28 h-40 rounded-xl overflow-hidden">
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-full h-full object-cover" />
                            </div>
                        </div>

                    </div>

                    {/* ================= COLUMN 3 ================= */}
                    <div className="space-y-8">

                        {/* Rental & Property Management */}
                        <div className="service-card bg-white rounded-2xl overflow-hidden h-[420px]">
                            <div className="p-6">
                                <h3 className="text-xl font-semibold">
                                    Rental & Property Management
                                </h3>
                                <p className="text-sm text-gray-600 mt-2">
                                    Comprehensive Management Solutions For Property Owners
                                </p>
                            </div>

                            {/* IMAGE PLACE */}
                            <div className="w-full h-full">
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-full h-full object-cover" />
                            </div>
                        </div>

                        {/* Satisfied Client */}
                        <div className="service-card bg-[#5f6368] rounded-2xl p-6 flex flex-col justify-between h-[280px]">
                            <h3 className="text-lg font-semibold text-white">
                                Satisfied Client
                            </h3>

                            <div className="flex gap-3">
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-10 h-10 rounded-full bg-gray-300" />
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-10 h-10 rounded-full bg-gray-400" />
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-10 h-10 rounded-full bg-gray-200" />
                                <img src="https://www.rewariproperties.com/public/uploads/newsphotos/anticipating-a-surge-gurugram-property-rates-may-jump-by-70.jpg" alt="" className="w-10 h-10 rounded-full bg-gray-300" />
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
