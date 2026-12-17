import { useEffect } from "react";
import { Route, Routes } from "react-router";
import Lenis from "lenis";

import { gsap, ScrollTrigger } from "./lib/gsap";
import { ExperienceProvider, useExperience } from "./context/ExperienceContext";
import SceneCanvas from "./canvas/SceneCanvas";
import PreloaderGate from "./components/HUD/PreloaderGate";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToHash from "./components/ScrollToHash";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Services from "./pages/Services/Services";
import Clients from "./pages/Clients/Clients";
import Contact from "./pages/Contact/Contact";
import ContactSales from "./pages/Contact/ContactSales";

function AppShell() {
  const { scrollProgressRef, pathname } = useExperience();
  const isHome = pathname === "/";

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ({ progress }) => {
      scrollProgressRef.current = progress || 0;
      ScrollTrigger.update();
    });

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [scrollProgressRef, pathname]);

  return (
    <div
      className={[
        "relative flex min-h-screen flex-col",
        // Home sits on top of the persistent 3D canvas — keep the wrapper transparent.
        // Inner routes get a clean light surface so the 3D never bleeds through.
        isHome ? "text-white" : "bg-[#f5f5f7] text-[#1d1d1f]",
        "selection:bg-[#1092bf] selection:text-white",
      ].join(" ")}
    >
      {/* Persistent 3D World across ALL routes */}
      <SceneCanvas />

      {/* Cinema Gate & Minimal HUD */}
      <PreloaderGate />
      <Navbar />
      <ScrollToHash />

      {/* DOM Content Layer */}
      <div className="relative z-10 flex-1 pointer-events-none [&_*]:pointer-events-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact/sales" element={<ContactSales />} />
        </Routes>
      </div>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ExperienceProvider>
      <AppShell />
    </ExperienceProvider>
  );
}