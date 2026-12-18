import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { useExperience } from "../../context/ExperienceContext";

const MENU_FONT =
  'font-[-apple-system,BlinkMacSystemFont,"SF_Pro_Display","SF_Pro_Text",Inter,"Helvetica_Neue",Arial,sans-serif] antialiased';

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

function LiderOfficialLogo({ isDaylight }) {
  /* isDaylight here means "the logo sits on a light background" */
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <svg
        viewBox="0 0 92 76"
        fill="none"
        aria-hidden="true"
        className="h-8 w-auto shrink-0 sm:h-9"
      >
        {/* Top Row */}
        <rect x="2" y="6" width="15" height="15" fill="#BCE3F4" />
        <rect x="26" y="0" width="15" height="15" fill="#39ACE0" />
        <rect x="48" y="5" width="15" height="15" fill="#196482" />
        <rect x="68" y="0" width="22" height="22" fill="#113F54" />

        {/* Middle Row */}
        <rect x="11" y="28" width="16" height="16" fill="#16617D" />
        <rect x="42" y="26" width="22" height="22" fill="#104B66" />
        <rect x="68" y="26" width="22" height="22" fill="#0B3448" />

        {/* Bottom Row */}
        <rect x="16" y="52" width="22" height="22" fill="#124F6C" />
        <rect x="42" y="52" width="22" height="22" fill="#0C394F" />
        <rect
          x="68"
          y="52"
          width="22"
          height="22"
          fill="#05070B"
          stroke="#38BDF8"
          strokeOpacity={isDaylight ? "0" : "0.28"}
          strokeWidth="1"
        />
      </svg>

      <div className="flex flex-col leading-none transition-colors duration-500">
        <div className="flex items-end gap-0.5">
          <span
            className={[
              "text-[20px] font-black tracking-[-0.02em] transition-colors duration-500 sm:text-[23px]",
              isDaylight ? "text-[#0d162b]" : "text-white",
            ].join(" ")}
          >
            LIDER
          </span>
          <span
            className={[
              "mb-[2px] text-[7px] font-semibold transition-colors duration-500",
              isDaylight ? "text-[#334155]" : "text-white/60",
            ].join(" ")}
          >
            ®
          </span>
        </div>
        <span
          className={[
            "mt-0.5 text-[7px] font-medium tracking-[0.23em] transition-colors duration-500 sm:text-[7.5px]",
            isDaylight ? "text-[#334155]" : "text-white/75",
          ].join(" ")}
        >
          TECHNOLOGIES, LTD.
        </span>
      </div>
    </div>
  );
}

/* ---------- Logo tone: read what is actually behind the logo ---------- */

let colorProbe;
function readColor(css) {
  colorProbe = colorProbe || document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  colorProbe.canvas.width = colorProbe.canvas.height = 1;
  colorProbe.clearRect(0, 0, 1, 1);
  colorProbe.fillStyle = "#000";
  colorProbe.fillStyle = css;
  colorProbe.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = colorProbe.getImageData(0, 0, 1, 1).data;
  return { r, g, b, a: a / 255 };
}

/* true = light background, false = dark, null = cannot tell */
function toneBehind(el) {
  const box = el.getBoundingClientRect();
  const stack = document.elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2);
  for (const node of stack) {
    if (node.closest("header, #mobile-menu")) continue;
    if (["IMG", "VIDEO", "CANVAS"].includes(node.tagName)) return null;
    const { r, g, b, a } = readColor(getComputedStyle(node).backgroundColor);
    if (a < 0.5) continue;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.55;
  }
  return null;
}

export default function Navbar() {
  const { isMenuOpen, setIsMenuOpen, pathname, activeRealmIndex } = useExperience();

  // Daylight (dark text on light page) applies to every inner route,
  // plus Home after the hero fades into the white dome.
  // Dark (white text) applies only to the Home hero (dark 3D backdrop).
  const isDaylight =
    pathname !== "/" || (pathname === "/" && activeRealmIndex === 1);

  // Logo colour follows the surface behind it, so it stays readable on every page
  const logoRef = useRef(null);
  const [logoOnLight, setLogoOnLight] = useState(null);

  useEffect(() => {
    const measure = () => {
      let light = null;
      if (isMenuOpen && window.innerWidth < 768) {
        light = false; // dark phone menu
      } else if (pathname === "/") {
        // Home: the white section takes over the top of the screen as it scrolls up
        const works = document.getElementById("water-works");
        const covered = works && works.getBoundingClientRect().top < window.innerHeight * 0.1;
        light = Boolean(covered) || activeRealmIndex === 1;
      } else if (logoRef.current) {
        light = toneBehind(logoRef.current);
      }
      setLogoOnLight(light);
    };
    measure();
    const timer = setInterval(measure, 200);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [pathname, activeRealmIndex, isMenuOpen]);

  // Lock page scroll and allow Escape while the phone menu is open
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen, setIsMenuOpen]);

  return (
    <>
      <header
        className={[
          "pointer-events-none fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-8 sm:pt-7",
        ].join(" ")}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3">
          {/* Left: Official Logo embedded directly on the page */}
          <div ref={logoRef} className="pointer-events-auto">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex items-center transition-opacity duration-300 hover:opacity-85"
            >
              <LiderOfficialLogo isDaylight={logoOnLight ?? isDaylight} />
            </Link>
          </div>

          {/* Center: Desktop Nav Links */}
          <nav
            className={[
              "pointer-events-auto hidden items-center gap-8 rounded-full border px-7 py-2.5 backdrop-blur-md transition-colors duration-500 md:flex",
              isDaylight
                ? "border-[#e5e5ea] bg-white/85"
                : "border-white/10 bg-[#050811]/75",
            ].join(" ")}
          >
            {navLinks.slice(1).map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  [
                    "text-[13px] font-medium tracking-wide transition-colors duration-300",
                    isActive
                      ? isDaylight
                        ? "text-[#1092bf]"
                        : "text-[#38bdf8]"
                      : isDaylight
                      ? "text-[#1d1d1f]/80 hover:text-[#1d1d1f]"
                      : "text-white/80 hover:text-white",
                  ].join(" ")
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right: Start Project + Mobile Menu button */}
          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
            <Link
              to="/contact/sales"
              className={[
                "hidden h-10 items-center justify-center rounded-full px-5 text-[12px] font-semibold transition-all duration-300 hover:scale-105 sm:inline-flex",
                isDaylight
                  ? "bg-[#0d162b] text-white shadow-[0_8px_24px_rgba(13,22,43,0.18)]"
                  : "bg-white text-[#050811]",
              ].join(" ")}
            >
              Start a Project
            </Link>

            <button
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={[
                "inline-flex size-10 items-center justify-center rounded-full border backdrop-blur-md transition-colors md:hidden",
                isMenuOpen
                  ? "border-white/20 bg-white/10 text-white"
                  : isDaylight
                  ? "border-[#e5e5ea] bg-white/85 text-[#1d1d1f] hover:border-[#d2d2d7]"
                  : "border-white/15 bg-[#050811]/75 text-white hover:border-white/30",
              ].join(" ")}
            >
              <span className="sr-only">{isMenuOpen ? "Close menu" : "Open menu"}</span>
              <span aria-hidden="true" className="relative block h-3 w-[18px]">
                <span className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ${isMenuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ${isMenuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Overlay */}
      <div
        id="mobile-menu"
        className={[
          MENU_FONT,
          "fixed inset-0 z-[75] flex flex-col bg-[#161617]/[0.96] px-7 pb-8 pt-24 backdrop-blur-2xl backdrop-saturate-150 transition-opacity duration-300 sm:px-12 md:hidden",
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        <nav aria-label="Main menu" className="mx-auto w-full max-w-[600px] flex-1 pt-8">
          <ul>
            {navLinks.map((item, i) => (
              <li
                key={item.path}
                className={`transition-all duration-500 ease-out motion-reduce:transition-none ${isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}
                style={{ transitionDelay: isMenuOpen ? `${100 + i * 60}ms` : "0ms" }}
              >
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    [
                      "block py-2.5 text-[1.75rem] font-semibold leading-tight tracking-[-0.015em] transition-colors",
                      isActive ? "text-[#2997ff]" : "text-[#f5f5f7] active:text-[#2997ff]",
                    ].join(" ")
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-auto w-full max-w-[600px]">
          <Link
            to="/contact/sales"
            onClick={() => setIsMenuOpen(false)}
            className="flex h-12 w-full items-center justify-center rounded-full bg-[#1092bf] text-[17px] font-normal text-white active:bg-[#0f7fa6]"
          >
            Start a Project
          </Link>
          <p className="mt-5 text-center text-xs leading-5 text-[#86868b]">
            hello@liderlabs.com · +233 55 288 7039
          </p>
        </div>
      </div>
    </>
  );
}