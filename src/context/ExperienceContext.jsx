import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";

const ExperienceContext = createContext(null);

export function ExperienceProvider({ children }) {
  const { pathname } = useLocation();
  const [isEntered, setIsEntered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeRealmIndex, setActiveRealmIndex] = useState(0);
  const [transitionTrigger, setTransitionTrigger] = useState(0);

  // Synced 3D Product Showcase state (shared between SceneCanvas raycasting & DOM UI)
  const [activeWorkIndex, setActiveWorkIndex] = useState(0);
  const [inspectedProject, setInspectedProject] = useState(null);

  // Responsive performance flag for mobile WebGL throttling
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  const scrollProgressRef = useRef(0);
  const pointerDragRef = useRef({ x: 0, y: 0, isDragging: false });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setInspectedProject(null);
    setTransitionTrigger((prev) => prev + 1);
    scrollProgressRef.current = 0;
    window.scrollTo(0, 0);

    if (pathname === "/services") setActiveRealmIndex(1);
    else if (pathname === "/clients") setActiveRealmIndex(2);
    else if (pathname === "/about") setActiveRealmIndex(3);
    else if (pathname.startsWith("/contact")) setActiveRealmIndex(4);
    else setActiveRealmIndex(0);
  }, [pathname]);

  const enterExperience = useCallback(() => {
    setIsEntered(true);
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        isEntered,
        enterExperience,
        isMenuOpen,
        setIsMenuOpen,
        activeRealmIndex,
        setActiveRealmIndex,
        activeWorkIndex,
        setActiveWorkIndex,
        inspectedProject,
        setInspectedProject,
        isMobile,
        transitionTrigger,
        scrollProgressRef,
        pointerDragRef,
        pathname,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used within ExperienceProvider");
  }
  return ctx;
}