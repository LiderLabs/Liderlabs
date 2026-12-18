import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { useExperience } from "../../context/ExperienceContext";

const navLinks = [
  { name: "Home", path: "/", desc: "Interactive Experience" },
  { name: "About", path: "/about", desc: "Philosophy & Engineering" },
  { name: "Services", path: "/services", desc: "Enterprise Disciplines" },
  { name: "Contact", path: "/contact", desc: "Start a Project" },
];

const DARK_HERO_PATHS = ["/about"];

function LiderOfficialLogo({ isDaylight }) {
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

export default function Navbar() {
  const { isMenuOpen, setIsMenuOpen, pathname, activeRealmIndex } = useExperience();

  // Daylight (dark text on light page) applies to every inner route,
  // plus Home after the hero fades into the white dome.
  // Dark (white text) applies only to the Home hero (dark 3D backdrop).
  // Home turns light once you scroll onto the white sections.
  // Pages listed in DARK_HERO_PATHS start with a dark hero, so the navbar stays
  // white until you scroll past that hero.
  const [pastHero, setPastHero] = useState(false);
  const [overDarkHero, setOverDarkHero] = useState(false);

  useEffect(() => {
    const check = () => {
      if (pathname === "/") {
        const section = document.getElementById("water-works");
        if (section) {
          setPastHero(section.getBoundingClientRect().top <= window.innerHeight * 0.05);
        }
        setOverDarkHero(false);
        return;
      }

      setPastHero(false);
      if (DARK_HERO_PATHS.includes(pathname)) {
        const hero = document.querySelector("main section");
        setOverDarkHero(
          hero
            ? hero.getBoundingClientRect().bottom > 70
            : window.scrollY < window.innerHeight * 0.6
        );
      } else {
        setOverDarkHero(false);
      }
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  const isDaylight =
    pathname === "/" ? activeRealmIndex === 1 || pastHero : !overDarkHero;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-8 sm:pt-7">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3">
          {/* Left: Official Logo embedded directly on the page */}
          <div className="pointer-events-auto">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex items-center transition-opacity duration-300 hover:opacity-85"
            >
              <LiderOfficialLogo isDaylight={isDaylight} />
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
            {[
              { name: "About", path: "/about" },
              { name: "Services", path: "/services" },
              { name: "Contact", path: "/contact" },
            ].map((link) => (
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
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={[
                "inline-flex h-10 items-center justify-center rounded-full border px-4 text-[12px] font-medium backdrop-blur-md transition-colors md:hidden",
                isDaylight
                  ? "border-[#e5e5ea] bg-white/85 text-[#1d1d1f] hover:border-[#d2d2d7]"
                  : "border-white/15 bg-[#050811]/75 text-white hover:border-white/30",
              ].join(" ")}
            >
              {isMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Overlay */}
      <div
        className={[
          "fixed inset-0 z-[75] flex flex-col justify-between bg-[#050811]/95 px-6 pb-10 pt-28 backdrop-blur-2xl transition-all duration-500 sm:px-12 md:hidden",
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        <div className="mx-auto grid w-full max-w-[600px] gap-1">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className="group flex items-baseline justify-between border-b border-white/10 py-5 transition-colors hover:border-[#1092bf]/60"
            >
              <span className="text-3xl font-semibold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-2">
                {item.name}
              </span>
              <span className="text-xs text-white/45 transition-colors group-hover:text-[#38bdf8]">
                {item.desc}
              </span>
            </Link>
          ))}
        </div>

        <div className="mx-auto flex w-full max-w-[600px] flex-wrap items-center justify-between gap-4 text-xs text-white/50">
          <span>hello@liderlabs.com · +233 55 288 7039</span>
          <span>Lider Technologies Ltd</span>
        </div>
      </div>
    </>
  );
}