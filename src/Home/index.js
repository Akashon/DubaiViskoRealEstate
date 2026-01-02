
import BenefitsSection from "../Components/BenefitsSection";
import FeaturedProperties from "../Components/FeaturedProperties";
import Hero from "../Components/Hero";
import PrimeLocations from "../Components/PrimeLocation";
import PropertyVideoSection from "../Components/propertyVideoSection";
import ServicesSection from "../Components/ServicesSection";
import TheDesign from "../Components/theDesign";
import Footer from "../Layout/Footer";
import BuyersAndInvester from "../Pages/BuyersAndInvester";
import ExpertGuide from "../Components/expertGuide";
import AboutHomeSection from "../Pages/AboutHome";
// const Home = () => {

//     // HEADER SECTION FUNCTION
//     const [menuOpen, setMenuOpen] = useState(false);
//     const [openDropdown, setOpenDropdown] = useState("");
//     const location = useLocation();
//     // const handleNavClick = (id) => {
//     //     setMenuOpen(false);
//     //     if (location.pathname !== "/") {
//     //         navigate(`/#${id}`);
//     //     } else {
//     //         const section = document.getElementById(id);
//     //         if (section) {
//     //             section.scrollIntoView({ behavior: "smooth" });
//     //         }
//     //     }
//     // };
//     const handleNavClick = (id) => {
//         setMenuOpen(false);
//         if (location.pathname !== "/") {
//             navigate(`/#${id}`);
//             setTimeout(() => {
//                 const section = document.getElementById(id);
//                 if (section) section.scrollIntoView({ behavior: "smooth" });
//             }, 500);
//         } else {
//             const section = document.getElementById(id);
//             if (section) section.scrollIntoView({ behavior: "smooth" });
//         }
//     };

//     const [isOpen, setIsOpen] = useState(false);
//     const toggleDropdown = (menu) => {
//         setOpenDropdown(openDropdown === menu ? "" : menu);
//     };
//     // HEADER SECTION FUNCTION


//     const scrollRef = useRef(null);
//     const navigate = useNavigate();

//     const [developers, setDevelopers] = useState([]);
//     const [subcategory, setSubcategory] = useState("Residential");
//     const [locations, setLocations] = useState([]);
//     const [types, setTypes] = useState([]);
//     const [sqFts, setSqFts] = useState([]);

//     const [selectedLocation, setSelectedLocation] = useState("");
//     const [selectedType, setSelectedType] = useState("");
//     const [selectedSqFt, setSelectedSqFt] = useState("");
//     const [loading, setLoading] = useState(false);


//     useEffect(() => {
//         fetchAllDevelopers();
//         fetchFilters("Residential", "", "", "");
//     }, []);

//     const fetchAllDevelopers = async () => {
//         try {
//             const res = await fetch("https://apimanager.viskorealestate.com/fetch-all-developers");
//             const data = await res.json();
//             setDevelopers(data.developers || []);
//         } catch (err) {
//             // console.error(err);
//         }
//     };

//     const fetchFilters = async (subc = "Residential", location, plot, sqFt) => {
//         try {
//             const url = `https://apimanager.viskorealestate.com/fetch-homepage-filters?subcategory=${subc}&location=${location}&type=${plot}&sq_ft=${sqFt}`;
//             const response = await fetch(url);
//             const data = await response.json();
//             // if (data.status) {
//             //     setLocations(data.locations || []);
//             //     setTypes(data.types || []);
//             //     setSqFts(Array.isArray(data.sqFts) ? data.sqFts : []);
//             // }
//             if (data.status) {
//                 setLocations(data.locations || []);
//                 setTypes(data.types || []);
//                 const sqFtArray = data.sqFts ? Object.values(data.sqFts) : [];
//                 setSqFts(sqFtArray);
//             } else {
//                 setSqFts([]);
//             }
//         } catch (error) {
//             // console.error("Failed to fetch filters:", error);
//         }
//     };

//     const selectLocation = (location) => {
//         setSelectedLocation(location);
//         if (subcategory === "Residential") {
//             setSelectedType("");
//             fetchFilters("Residential", location);
//         } else {
//             setSelectedType("Plot");
//             fetchFilters("Residential", location, "plot");
//         }
//     };

//     const selectPlot = (plot) => {
//         setSelectedType(plot);
//         fetchFilters("Residential", selectedLocation, plot);
//     };

//     const changeSubcategory = (subc) => {
//         setSubcategory(subc);
//         if (subc === "Residential") {
//             setSelectedLocation("");
//             setSelectedType("");
//             setSelectedSqFt("");
//             fetchFilters("", "", "");
//         } else if (subc === "Plot") {
//             setSelectedType("Plot");
//             selectLocation("AB-bypass-road");
//         }
//     };

//     {/* EXPLORE BUTTON GSAP ANIMATION SECTION START */ }
//     const buttonRef = useRef(null);
//     const sparklesRef = useRef([]);
//     useEffect(() => {
//         sparklesRef.current.forEach((sparkle, i) => {
//             gsap.to(sparkle, {
//                 y: -10,
//                 x: Math.random() * 10 - 5,
//                 opacity: 0.8,
//                 repeat: -1,
//                 yoyo: true,
//                 delay: i * 0.3,
//                 duration: 1.5 + Math.random(),
//                 ease: "sine.inOut",
//             });
//         });
//     }, []);

//     const btnRef = useRef(null);
//     useEffect(() => {
//         gsap.to(btnRef.current, {
//             boxShadow:
//                 "0 0 20px 5px rgba(255, 200, 50, 0.6), 0 0 40px 10px rgba(255, 100, 0, 0.5)",
//             repeat: -1,
//             yoyo: true,
//             duration: 1.5,
//             ease: "power1.inOut",
//         });
//     }, []);
//     {/* EXPLORE BUTTON GSAP ANIMATION SECTION START */ }

//     const handleSearch = () => {
//         if (subcategory === "Residential" && (!selectedLocation || !selectedType || !selectedSqFt)) return;
//         if (subcategory === "Plot" && (!selectedLocation || !selectedSqFt)) return;

//         setLoading(true);

//         setTimeout(() => {
//             const formattedSubc = subcategory.toLowerCase();
//             const formattedLocation = selectedLocation.replace(/\s+/g, "-").toLowerCase();
//             const formattedType = selectedType ? selectedType.replace(/\s+/g, "-").toLowerCase() : "";
//             const formattedSqFt = selectedSqFt || "0";

//             let seoPath = "";

//             if (formattedSubc === "plot") {
//                 seoPath = `/properties/${formattedSubc}-property-in-indore-${formattedLocation}-${formattedSqFt}-sqFt`;
//             } else {
//                 seoPath = `/properties/${formattedSubc}-property-in-indore-${formattedLocation}-${formattedType}-${formattedSqFt}-sqFt`;
//             }
//             navigate(seoPath);
//             setLoading(false);
//         }, 1500);
//     };


//     const loopItems = [...developers, ...developers];
//     const isDisabled =
//         loading ||
//         (subcategory === "Residential" && (!selectedLocation || !selectedType || !selectedSqFt)) ||
//         (subcategory === "Plot" && (!selectedLocation || !selectedSqFt));

//     /* ------------ REFS for Animation ------------ */
//     const heroRef = useRef(null);
//     const textRef = useRef(null);
//     const searchBoxRef = useRef(null);
//     const exploreButton = useRef(null);
//     const carouselRef = useRef(null);
//     const devCardsRef = useRef([]);

//     /* ------------ GSAP Animations ------------ */
//     useEffect(() => {
//         const ctx = gsap.context(() => {
//             // Hero Background fade-in
//             gsap.from(heroRef.current, {
//                 opacity: 0,
//                 duration: 1.2,
//                 ease: "power2.out",
//             });

//             // Heading + Paragraph reveal
//             gsap.from(textRef.current.children, {
//                 y: 60,
//                 opacity: 0,
//                 duration: 1,
//                 stagger: 0.2,
//                 delay: 0.4,
//                 ease: "power3.out",
//             });

//             // Search Box slide-up
//             gsap.from(searchBoxRef.current, {
//                 y: 80,
//                 opacity: 0,
//                 duration: 1,
//                 delay: 1.2,
//                 ease: "back.out(1.7)",
//             });
//             gsap.from(exploreButton.current, {
//                 y: 40,
//                 opacity: 0,
//                 duration: 1,
//                 delay: 0.3,
//                 ease: "back.out(1.10)",
//             });

//             // Carousel infinite scroll
//             const track = carouselRef.current;
//             const distance = track.scrollWidth / 2;

//             const carouselAnim = gsap.to(track, {
//                 x: -distance,
//                 duration: 20,
//                 ease: "linear",
//                 repeat: -1,
//             });

//             // Pause/resume on hover
//             track.addEventListener("mouseenter", () => carouselAnim.pause());
//             track.addEventListener("mouseleave", () => carouselAnim.resume());

//             // Developer Cards Animation
//             devCardsRef.current.forEach((card, idx) => {
//                 gsap.from(card, {
//                     scrollTrigger: {
//                         trigger: card,
//                         start: "top 80%",
//                     },
//                     y: 50,
//                     opacity: 0,
//                     scale: 0.95,
//                     duration: 0.8,
//                     delay: idx * 0.1,
//                     ease: "power3.out",
//                 });
//             });
//         });

//         return () => ctx.revert();
//     }, [developers]);


//     return (
//         <>
//             {/* === MOBILE NAVBAR === */}
//             <div className="lg:hidden">
//                 <nav className="bg-white shadow-sm rounded-b-2xl px-4 py-3 flex justify-between items-center relative z-50 py-5 shadow">
//                     <img
//                         src="https://api.visko.group/public/assets/img/uploads/ticket-docs/visko%20realestate%20logo.webp"
//                         alt="Logo"
//                         className="h-10 cursor-pointer"
//                         onClick={() => navigate("/")}
//                     />
//                     <button aria-label="menus" onClick={() => setMenuOpen(!menuOpen)} className="text-gray-700 hover:text-blue-600 focus:outline-none cursor-pointer" >
//                         {menuOpen ? (<Icon icon="mdi:close" className="w-6 h-6" />) : (<Icon icon="mdi:menu" className="w-6 h-6" />)}
//                     </button>
//                 </nav>
//                 {menuOpen && (<div className="fixed inset-0 bg-black/40 z-40" onClick={() => setMenuOpen(false)} />)}
//                 <div className={`fixed top-0 left-0 h-full w-80 bg-neutral-900 text-white p-4 z-50 transform transition-transform duration-300 flex flex-col ${menuOpen ? "translate-x-0" : "-translate-x-full"
//                     }`} >
//                     <div className="flex justify-between items-center mb-4">
//                         <img src="https://api.visko.group/public/assets/img/uploads/ticket-docs/visko%20realestate%20logo.webp" alt="Logo" className="h-10" />
//                         <div className="flex gap-3 items-center">
//                             <button onClick={() => (window.location.href = "tel:9238154587")}> <Icon icon="material-symbols:call-outline-sharp" className=" text-[#F26A33] text-2xl" /></button>
//                             <Icon icon="mdi:close" className="text-2xl cursor-pointer" onClick={() => setMenuOpen(false)} />
//                         </div>
//                     </div>
//                     <hr className="border-gray-600 mb-4" />
//                     {/* Menu items */}
//                     <div className="space-y-4 grid-col-1 grid">
//                         <button onClick={() => { navigate("/"); setMenuOpen(false); }}
//                             className="w-full text-left cursor-pointer"
//                         >
//                             <i className="fa fa-home mr-2"></i> Home
//                         </button>

//                         <button onClick={() => { navigate("/about"); setMenuOpen(false); }}
//                             className="w-full text-left cursor-pointer" >
//                             <i className="bi bi-file-earmark-person-fill mr-2"></i> About Us
//                         </button>

//                         <button onClick={() => { navigate("/all-property-listing"); setMenuOpen(false); }}
//                             className="w-full text-left cursor-pointer"
//                         >
//                             <i className="bi bi-building mr-2"></i> Our Properties
//                         </button>

//                         <button onClick={() => { navigate("/all-godrej-properties"); setMenuOpen(false); }}
//                             className="w-full text-left cursor-pointer"
//                         >
//                             <i className="bi bi-building mr-2"></i> Godrej x Visko Projects
//                         </button>

//                         <button
//                             onClick={() => handleNavClick("services")}
//                             className="cursor-pointer w-full text-left cursor-pointer"
//                         >
//                             <i className="fa fa-gears mr-2"></i> Services
//                         </button>
//                                                 <a
//                             href="/#favourite"
//                             className="cursor-pointer w-full text-left cursor-pointer"
//                         >
//                             <i className="fa fa-gears mr-2"></i> Favourite
//                         </a>

//                         <button onClick={() => { navigate("/contact"); setMenuOpen(false); }}
//                             className="w-full text-left cursor-pointer"
//                         >
//                             <i className="bi bi-person-lines-fill mr-2"></i> Contact
//                         </button>

//                         {/* Dropdown */}
//                         <button
//                             onClick={() => toggleDropdown("guide")}
//                             className="cursor-pointer w-full flex justify-between items-center border border-gray-600 px-3 py-2 mt-2 rounded cursor-pointer"
//                         >
//                             <span>
//                                 <i className="bi bi-clipboard-check-fill mr-2"></i> Buyer’s Guide
//                             </span>
//                             <i
//                                 className={`bi ${openDropdown === "guide" ? "bi-dash" : "bi-plus"
//                                     }`}
//                             ></i>
//                         </button>

//                         {openDropdown === "guide" && (
//                             <div className="ml-4 py-2 gap-y-3 space-y-1 grid-col-1 grid bg-gray-800 rounded">
//                                 <button onClick={() => { navigate("/guide/home-loan-guide"); setMenuOpen(false); }}
//                                     className="cursor-pointer text-left"
//                                 >
//                                     <i className="bi bi-house-down mr-2"></i> Home loan Guide
//                                 </button>
//                                 <button onClick={() => { navigate("/guide/investment-on-property"); setMenuOpen(false); }}
//                                     className="cursor-pointer text-left"
//                                 >
//                                     <i className="fa fa-percent mr-2"></i> Investment on Property
//                                 </button>
//                                 <button onClick={() => { navigate("/guide/tax-benifit-on-home-loan"); setMenuOpen(false); }}
//                                     className="cursor-pointer text-left"
//                                 >
//                                     <i className="bi bi-kanban mr-2"></i> Tax benefits on Home Loans
//                                 </button>
//                             </div>
//                         )}
//                     </div>

//                     {/* Social icons (pushed to bottom) */}
//                     <div className="flex gap-3 mt-auto pt-6">
//                         <Icon
//                             icon="mdi:facebook"
//                             className="border p-2 rounded-full bg-[#377C91] text-4xl cursor-pointer"
//                             onClick={() =>
//                                 window.open("https://www.facebook.com/share/15LiXRFYN6/?mibextid=wwXIfr", "_blank")
//                             }
//                         />
//                         <Icon
//                             icon="mdi:linkedin"
//                             className="border p-2 rounded-full bg-[#377C91] text-4xl cursor-pointer"
//                             onClick={() =>
//                                 window.open("https://www.linkedin.com/company/107878931/admin/dashboard/", "_blank")
//                             }
//                         />
//                         <Icon
//                             icon="mdi:instagram"
//                             className="border p-2 rounded-full bg-[#377C91] text-4xl cursor-pointer"
//                             onClick={() =>
//                                 window.open("https://www.instagram.com/viskorealestate?igsh=NHNmZGwxZnUycHJj", "_blank")
//                             }
//                         />
//                         <Icon
//                             icon="ri:twitter-x-fill"
//                             className="border p-2 rounded-full bg-[#377C91] text-4xl cursor-pointer"
//                             onClick={() => window.open("https://twitter.com/viskorealestate", "_blank")}
//                         />
//                     </div>

//                 </div>

//             </div>

//             {/* === DESKTOP NAVBAR === */}
//             <header className="bg-white shadow-sm rounded-b-[30px] z-30 fixed top-0 left-0 w-full mx-auto">
//                 {/* RIGHT SIDE DIWALI LANTERN */}
//                 {/* <div className="absolute md:left-36 left-32 md:top-7 top-12 -translate-y-1/2 animate-lampFloat">
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="w-16 h-36 drop-shadow-[0_0_20px_rgba(255,165,0,0.7)]">
//                         <line x1="64" y1="0" x2="64" y2="30" stroke="#fbc02d" strokeWidth="2" />
//                         <rect x="44" y="30" width="40" height="60" rx="6" ry="6" fill="#ff9800" stroke="#f57f17" strokeWidth="3" />
//                         <rect x="50" y="35" width="28" height="50" rx="4" ry="4" fill="url(#lanternGlow)" />
//                         <line x1="44" y1="50" x2="84" y2="50" stroke="#fff176" strokeWidth="2" />
//                         <line x1="44" y1="70" x2="84" y2="70" stroke="#fff176" strokeWidth="2" />
//                         <defs>
//                             <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%"> <stop offset="0%" stopColor="#fff59d" stopOpacity="1" /> <stop offset="100%" stopColor="#ffeb3b" stopOpacity="0.5" /></radialGradient>
//                         </defs>
//                     </svg>
//                 </div> */}

//                 <div className="max-w-screen-2xl mx-auto px-4">
//                     {/* === DESKTOP NAVBAR === */}
//                     <div className="hidden lg:flex items-center justify-between py-4">
//                         {/* Logo */}
//                         <img
//                             src="https://api.visko.group/public/assets/img/uploads/ticket-docs/Frame%20709%20(1).png"
//                             alt="Logo"
//                             className="xl:h-[52px] h-[40px] cursor-pointer"
//                             onClick={() => navigate("/")}
//                         />

//                         {/* Nav Links */}
//                         <ul className="flex items-center xl:gap-8 gap-6 xl:text-[15px] text-[14px]">
//                             <li>
//                                 <button
//                                     onClick={() => navigate("/")}
//                                     className="cursor-pointer font-semibold text-black hover:text-[#F26A33]"
//                                 >
//                                     Home
//                                 </button>
//                             </li>
//                             <li>
//                                 <button
//                                     onClick={() => navigate("/about")}
//                                     className="cursor-pointer font-semibold text-black hover:text-[#F26A33]"
//                                 >
//                                     About Us
//                                 </button>
//                             </li>
//                             <li>
//                                 <button
//                                     onClick={() => handleNavClick("services")}
//                                     className="cursor-pointer font-semibold text-black hover:text-[#F26A33]"
//                                 >
//                                     Services
//                                 </button>
//                             </li>
//                             <li>
//                                 <button
//                                     onClick={() => navigate("/all-property-listing")}
//                                     className="cursor-pointer font-semibold text-black hover:text-[#F26A33]"
//                                 >
//                                     Our Properties
//                                 </button>
//                             </li>
//                             <li>
//                                 <button
//                                     onClick={() => navigate("/all-godrej-properties")}
//                                     className="cursor-pointer font-semibold text-black hover:text-[#F26A33]"
//                                 >
//                                     Godrej x Visko Projects
//                                 </button>
//                             </li>

//                             {/* Dropdown */}
//                             <li
//                                 className="relative group"
//                                 onMouseEnter={() => setIsOpen(true)}
//                                 onMouseLeave={() => setIsOpen(false)}
//                             >
//                                 <button
//                                     onClick={() => setIsOpen(!isOpen)}
//                                     className="cursor-pointer bg-[#377C91] text-white xl:text-[15px] text-[14px] xl:px-4 px-4 xl:py-2 py-1.5 rounded-full font-semibold flex items-center gap-1"
//                                 >
//                                     Buyer’s Guide
//                                     <Icon
//                                         icon="material-symbols:keyboard-arrow-down-rounded"
//                                         className={`text-xl transition-transform duration-300 ${isOpen ? "rotate-180" : ""
//                                             }`}
//                                     />
//                                 </button>

//                                 <ul
//                                     className={`absolute left-0 top-full mt-2 bg-white rounded shadow-md w-56 overflow-hidden transition-all duration-300 ease-in-out transform origin-top ${isOpen
//                                         ? "opacity-100 scale-y-100 visible"
//                                         : "opacity-0 scale-y-0 invisible"
//                                         }`}
//                                 >
//                                     <li>
//                                         <button
//                                             onClick={() => navigate("/guide/home-loan-guide")}
//                                             className="cursor-pointer block px-4 py-2 hover:bg-gray-100 font-semibold w-full text-left"
//                                         >
//                                             Home Loan Guide
//                                         </button>
//                                     </li>
//                                     <li>
//                                         <button
//                                             onClick={() => navigate("/guide/investment-on-property")}
//                                             className="cursor-pointer block px-4 py-2 hover:bg-gray-100 font-semibold w-full text-left"
//                                         >
//                                             Investment on Property
//                                         </button>
//                                     </li>
//                                     <li>
//                                         <button
//                                             onClick={() => navigate("/guide/tax-benifit-on-home-loan")}
//                                             className="cursor-pointer block px-4 py-2 hover:bg-gray-100 font-semibold w-full text-left"
//                                         >
//                                             Tax Benefits on Home Loans
//                                         </button>
//                                     </li>
//                                 </ul>
//                             </li>
//                         </ul>

//                         {/* Contact Button */}
//                         <div className="gap-x-4 space-x-0 md:flex ">
//                             {/* ❤️ FAVORITE ICON */}

//                             <a href="/#favourite"
//                                 onClick={() => navigate("/contact")}
//                                 className="cursor-pointer relative inline-flex items-center justify-center xl:px-6 px-6 xl:py-2 py-1.5 rounded-full overflow-hidden font-medium tracking-tighter xl:text-[15px] text-[14px] text-white border border-[#F26A33] rounded-full group"
//                             >
//                                 <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-[#F26A33] rounded-full group-hover:w-56 group-hover:h-56"></span>
//                                 <span className="relative text-[#F26A33] hover:text-white flex gap-1 items-center">Favorite <Icon icon="mdi:heart" className=" w-5 h-5" /></span>
//                             </a>
//                             <button
//                                 onClick={() => navigate("/contact")}
//                                 className="cursor-pointer relative inline-flex items-center justify-center xl:px-10 px-6 xl:py-2 py-1.5 rounded-full overflow-hidden font-medium tracking-tighter xl:text-[15px] text-[14px] text-white bg-[#F26A33] rounded-full group"
//                             >
//                                 <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-gray-800 rounded-full group-hover:w-56 group-hover:h-56"></span>
//                                 <span className="relative">Contact Us</span>
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </header>

//             <div className="w-full">
//                 {/* === HERO SECTION  === */}
//                 <div
//                     ref={heroRef}
//                     className="relative flex flex-col items-center justify-center text-center px-4 overflow-hidden xl:min-h-[800px]  pt-6 min-h-[700px] lg:min-h-[650px]"
//                     style={{
//                         backgroundImage: "linear-gradient(rgba(41,41,41,0.4), rgba(0,0,0,0.3)), url('https://testapi.remarkhr.com/priv-assets/others/f735d5fa242f87be4f54f00ba287ecbedd8fbfaa.webp')",
//                         backgroundSize: "cover",
//                         backgroundPosition: "center",
//                     }} >

//                     {/* EXPLORE BUTTON GSAP ANIMATION SECTION START */}
//                     {/* <div className="text-center md:flex gap-4 -pt-12 px-6 items-center" ref={exploreButton}>
//                         <div className="flex justify-center">
//                             <img className="md:w-80 w-48 " src="https://api.visko.group/public/assets/img/uploads/ticket-docs/Gemini_Generated_Image_4ut3is4ut3is4ut3-Photoroom_1.webp" alt="" />
//                         </div>
//                         <div className="items-center ">
//                             <p className="bg-gradient-to-r 
//                                 from-slate-950 via-orange-600 text-sm to-amber-700 px-2 my-2 text-white border-2 rounded bg-gray-900 rounded-lg shadow-[0_0_6px_2px_rgba(255,255,0,0.8)]" > 15th Oct - 25th Oct 2025</p>
//                             <button aria-label="explore offer"
//                                 ref={btnRef}
//                                 className="relative overflow-hidden group cursor-pointer h-12 w-56 rounded-lg 
//                                 border-2 border-amber-200 text-white font-extrabold bg-gradient-to-r 
//                                 from-amber-700 via-orange-600 to-slate-950 shadow-md 
//                                 hover:shadow-amber-400/60 transition-all duration-500"
//                             >
//                                 <Link to="/explore-offer">
//                                     {[...Array(6)].map((_, i) => (
//                                         <div
//                                             key={i}
//                                             ref={(el) => (sparklesRef.current[i] = el)}
//                                             className="absolute w-1 h-1 rounded-full bg-yellow-300 shadow-[0_0_10px_2px_rgba(255,255,0,0.8)]"
//                                             style={{
//                                                 top: `${Math.random() * 40 + 5}%`,
//                                                 left: `${Math.random() * 80 + 10}%`,
//                                             }}
//                                         ></div>
//                                     ))}
//                                     <div className="absolute z-10 w-48 h-48 rounded-full group-hover:scale-150 transition-all duration-500 ease-in-out bg-amber-200/50 opacity-50 delay-150 group-hover:delay-75"></div>
//                                     <div className="absolute z-10 w-40 h-48 rounded-full group-hover:scale-150 transition-all duration-500 ease-in-out bg-gray-800 opacity-50 delay-150 group-hover:delay-100"></div>
//                                     <div className="absolute z-10 w-32 h-32 rounded-full group-hover:scale-150 transition-all duration-500 ease-in-out bg-orange-500/50 opacity-60 delay-150 group-hover:delay-150"></div>
//                                     <div className="absolute z-10 w-24 h-24 rounded-full group-hover:scale-150 transition-all duration-500 ease-in-out bg-amber-800 opacity-70 delay-150 group-hover:delay-200"></div>

//                                     <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
//                                         <div className="w-3 h-3 bg-amber-300 rounded-full animate-ping"></div>
//                                     </div>

//                                     <span className="absolute top-0 left-2 text-yellow-400 animate-pulse">✨</span>
//                                     <span className="absolute bottom-0 right-2.5 text-orange-300 animate-pulse">✨</span>

//                                     <p className="z-20 relative text-lg tracking-wide"> Explore Now 🪔</p>
//                                 </Link>
//                             </button>
//                         </div>
//                     </div> */}
//                     {/* EXPLORE BUTTON GSAP ANIMATION SECTION END */}
//                     <div className="w-full" ref={searchBoxRef}>
//                         <div className="xl:max-w-screen-lg max-w-screen-md mx-auto">
//                             <div className="flex lg:justify-start  gap-4 ml-8 mt-3">
//                                 {["Residential", "Plot"].map((tab) => (
//                                     <button aria-label="tab" key={tab} onClick={() => changeSubcategory(tab)} className={`px-5 py-2 rounded-t-lg font-medium cursor-pointer ${subcategory === tab
//                                         ? "bg-[#F26A33] text-white border-t-2 " : "bg-black/40 text-white border-t-2"}`} > {tab} </button>
//                                 ))}
//                             </div>

//                             <div className="mt-0 xl:py-4 bg-white lg:rounded-full rounded-2xl shadow-md p-3 flex flex-wrap md:flex-nowrap gap-3 items-center grid lg:grid-cols-5">

//                                 {subcategory === "Plot" ?
//                                     <select className="flex-1 bg-gray-100 px-4 py-3 rounded-full outline-none text-gray-700">
//                                         <option value="Residential">Residential</option>
//                                     </select>
//                                     : ''}

//                                 <div className="relative flex-1 lg:col-span-2 group">
//                                     <select value={selectedLocation} onChange={(e) => selectLocation(e.target.value)} className="w-full appearance-none bg-gray-100 px-4 py-3 rounded-full outline-none text-gray-700 pr-10">
//                                         <option value="">Location</option>
//                                         {locations.map((loc, idx) => (<option key={idx} value={loc}> {loc} </option>))}
//                                     </select>
//                                     <Icon icon="mdi:chevron-down" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-transform duration-300 group-focus-within:rotate-180" width="22" />
//                                 </div>

//                                 {subcategory === "Residential" && (
//                                     <div className="relative flex-1 group">
//                                         <select value={selectedType} onChange={(e) => selectPlot(e.target.value)} className="w-full appearance-none bg-gray-100 px-4 py-3 rounded-full outline-none text-gray-700 pr-10">
//                                             <option value="">Property Type</option>
//                                             {types.map((type, idx) => (
//                                                 <option key={idx} value={type}> {type} </option>
//                                             ))}
//                                         </select>
//                                         <Icon icon="mdi:chevron-down" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-transform duration-300 group-focus-within:rotate-180" width="22" />
//                                     </div>
//                                 )}

//                                 <div className="relative flex-1 group">
//                                     <select value={selectedSqFt} onChange={(e) => setSelectedSqFt(e.target.value)} className="w-full appearance-none bg-gray-100 px-4 py-3 rounded-full outline-none text-gray-700 pr-10" >
//                                         <option value="">Area Size (sq ft)</option>
//                                         {sqFts.map((sq, idx) => (<option key={idx} value={sq}> {sq} </option>))}
//                                     </select>
//                                     <Icon icon="mdi:chevron-down" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-transform duration-300 group-focus-within:rotate-180" width="22" />
//                                 </div>

//                                 <button aria-label="search property" onClick={handleSearch} disabled={isDisabled}
//                                     className={`xl:w-48 px-6 py-2 rounded-full flex items-center justify-center gap-2 text-white font-medium transition-all duration-300 cursor-pointer 
//                                     ${isDisabled ? "bg-gray-400 cursor-not-allowed" : "bg-[#F26A33] hover:bg-orange-600 hover:scale-105 active:scale-95 shadow-md"} `}>
//                                     {loading ? (
//                                         <span className="flex items-center gap-2">
//                                             <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" >
//                                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" ></circle>
//                                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"></path>
//                                             </svg>
//                                             Searching...
//                                         </span>
//                                     ) : (
//                                         <> <Icon icon="material-symbols:search" width="20" /> Search </>
//                                     )}
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* === DEVELOPER CAROUSEL === */}
//                 <div className="relative z-10 xl:max-w-7xl max-w-3xl mx-auto px-4 py-12 xl:-mt-44 -mt-28 overflow-hidden">
//                     <div ref={carouselRef} className="flex gap-5">
//                         {loopItems.map((dev, idx) => (
//                             <button
//                                 onClick={() =>
//                                     navigate(`/developer/${dev.developer_slug}`)
//                                 } key={idx} ref={(el) => (devCardsRef.current[idx] = el)}
//                                 className="flex-shrink-0 w-[250px] h-[220px] bg-black rounded-2xl relative overflow-hidden border border-slate-600 cursor-pointer">
//                                 <div className="flex items-center justify-center h-full">
//                                     <img src={dev.developer_logo} alt={dev.developer_name} className="max-h-[150px] max-w-[80%] object-contain" />
//                                 </div>
//                                 <div className="absolute inset-0 bg-black/40 p-4 text-center flex flex-col justify-center text-white">
//                                     <h5 className="font-bold text-xl">{dev.developer_name}</h5>
//                                     <small>Location – {dev.developer_city}</small>
//                                     <div className="my-1">{"★".repeat(4)}{"☆".repeat(1)}</div>
//                                     <div className="bg-[#ececec]/80 text-black px-2 py-1 mt-2 rounded-full text-sm">
//                                         Starting From {dev.developer_starting_sqft}/sq.ft
//                                     </div>
//                                 </div>
//                             </button>
//                         ))}
//                     </div>
//                 </div>
//             </div>

//             {/* <motion.div initial="hidden" whileInView="visible" variants={fadeInUp} viewport={{ once: true }}> */}
//             {/* <OffersPopupModel /> */}
//             {/* </motion.div> */}

//         </>
//     );
// };

function Home() {
  return <>
    <Hero />
    {/* <TestimonialsScroll /> */}


    <AboutHomeSection />
    <FeaturedProperties />
    {/* <ServicesHomePage/> */}
    {/* <SmoothScroll> */}
    <PrimeLocations />
    <ServicesSection />
    {/* </SmoothScroll> */}
    {/* <PropertyVideoSection /> */}
    <BuyersAndInvester />
    <TheDesign />
    <BenefitsSection />

    <ExpertGuide />

    {/* <div className="bg-black">
      <PropertyVideoSection />
    </div> */}
    <Footer />



  </>
}
export default Home;


