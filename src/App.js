
// import "./App.css";
// import { useEffect, useState } from "react";
// import { HashRouter, Routes, Route, useLocation } from "react-router-dom";

// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import Lenis from "@studio-freight/lenis";

// import PageLoader from "./Components/PageLoader";
// import Home from "./Home";
// import AboutSection from "./Pages/About";
// import WipeSection from "./Pages/Testing";
// import Developers from "./Pages/Developers";
// import FullInfoProperty from "./Pages/FullInfoProperty";
// import SingleDevelopers from "./Pages/SingleDevelopers";
// import ContactUs from "./Pages/Contact-us";

// /* ================= GSAP PLUGIN ================= */
// gsap.registerPlugin(ScrollTrigger);

// /* ================= SMOOTH SCROLL ================= */
// function SmoothWrapper({ children }) {
//   useEffect(() => {
//     const lenis = new Lenis({
//       duration: 1.2,
//       easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
//       smoothWheel: true,
//     });

//     function raf(time) {
//       lenis.raf(time);
//       ScrollTrigger.update();
//       requestAnimationFrame(raf);
//     }
//     requestAnimationFrame(raf);

//     ScrollTrigger.scrollerProxy(document.body, {
//       scrollTop(value) {
//         return arguments.length
//           ? lenis.scrollTo(value, { immediate: true })
//           : lenis.scroll;
//       },
//       getBoundingClientRect() {
//         return {
//           top: 0,
//           left: 0,
//           width: window.innerWidth,
//           height: window.innerHeight,
//         };
//       },
//     });

//     lenis.on("scroll", ScrollTrigger.update);
//     ScrollTrigger.refresh();

//     return () => lenis.destroy();
//   }, []);

//   return children;
// }

// /* ================= ROUTE ANIMATION ================= */
// function AnimatedRoutes() {
//   const location = useLocation();

//   useEffect(() => {
//     gsap.fromTo(
//       ".page",
//       { opacity: 0, y: 40, filter: "blur(10px)" },
//       {
//         opacity: 1,
//         y: 0,
//         filter: "blur(0px)",
//         duration: 1,
//         ease: "power4.out",
//       }
//     );
//   }, [location.pathname]);

//   return (
//     <Routes location={location} key={location.pathname}>
//       <Route
//         path="/"
//         element={
//           <div className="page">
//             <Home />
//           </div>
//         }
//       />
//       <Route
//         path="/about"
//         element={
//           <div className="page">
//             <AboutSection />
//           </div>
//         }
//       />
//       <Route
//         path="/testing"
//         element={
//           <div className="page">
//             <WipeSection />
//           </div>
//         }
//       />
//       <Route
//         path="/developers"
//         element={
//           <div className="page">
//             <Developers />
//           </div>
//         }
//       />
//       <Route
//         path="/single"
//         element={
//           <div className="page">
//             <FullInfoProperty />
//           </div>
//         }
//       />
//       <Route
//         path="/single-developer"
//         element={
//           <div className="page">
//             <SingleDevelopers />
//           </div>
//         }
//       />
//       <Route
//         path="/contact"
//         element={
//           <div className="page">
//             <ContactUs />
//           </div>
//         }
//       />
//     </Routes>

//   );
// }

// /* ================= APP ================= */
// export default function App() {
//   const [loaded, setLoaded] = useState(false);

//   return (
//     <>
//       {!loaded && (
//         <PageLoader loadingTime={2500} onComplete={() => setLoaded(true)} />
//       )}

//       {loaded && (
//         <SmoothWrapper>
//           <HashRouter>
//             <AnimatedRoutes />
//           </HashRouter>
//         </SmoothWrapper>
//       )}
//     </>
//   );
// }

import "./App.css"
import { useEffect, useState } from "react"
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "@studio-freight/lenis"

import PageLoader from "./Components/PageLoader"
import Home from "./Home"
import WipeSection from "./Pages/Testing"
import Developers from "./Pages/Developers"
import FullInfoProperty from "./Pages/FullInfoProperty"
import SingleDevelopers from "./Pages/SingleDevelopers"
import ContactUs from "./Pages/Contact-us"
import AllProperties from "./Pages/AllProperties"
import AboutSection from "./Pages/AboutHome"
import AboutHomeSection from "./Pages/AboutHome"
import AboutUs from "./Pages/About"

/* ================= GSAP PLUGIN ================= */
gsap.registerPlugin(ScrollTrigger)

/* ================= SCROLL TO TOP (REACT ONLY) ================= */
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Wait one frame so animations can mount first
    requestAnimationFrame(() => {
      window.scrollTo(0, 0)
    })
  }, [pathname])

  return null
}

/* ================= SMOOTH SCROLL ================= */
function SmoothWrapper({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      ScrollTrigger.update()
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return children
}

/* ================= ROUTE ANIMATION ================= */
function AnimatedRoutes() {
  const location = useLocation()

  useEffect(() => {
    gsap.fromTo(
      ".page",
      { opacity: 0, y: 40, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power4.out",
      }
    )
  }, [location.pathname])

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<div className="page"><Home /></div>} />
      {/* <Route path="/about" element={<div className="page"><AboutHomeSection /></div>} /> */}
      <Route path="/about" element={<div className="page"><AboutUs /></div>} />
      <Route path="/testing" element={<div className="page"><WipeSection /></div>} />
      <Route path="/developers" element={<div className="page"><Developers /></div>} />
      <Route path="/single" element={<div className="page"><FullInfoProperty /></div>} />
      <Route path="/single-developer" element={<div className="page"><SingleDevelopers /></div>} />
      <Route path="/contact" element={<div className="page"><ContactUs /></div>} />
      <Route path="/properties" element={<div className="page"><AllProperties /></div>} />

    </Routes>
  )
}

/* ================= APP ================= */
export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {!loaded && (
        <PageLoader loadingTime={2500} onComplete={() => setLoaded(true)} />
      )}

      {loaded && (
        <SmoothWrapper>
          <HashRouter>
            <ScrollToTop />   {/* ✅ SAFE SCROLL RESET */}
            <AnimatedRoutes />
          </HashRouter>
        </SmoothWrapper>
      )}
    </>
  )
}
