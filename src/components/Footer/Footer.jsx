import { Link } from "react-router";
import { CONTACT_INFO } from "../../data/liderData";

const MARK_COLORS = [
  "#BCE3F4",
  "#39ACE0",
  "#196482",
  "#39ACE0",
  "#196482",
  "#113F54",
  "#196482",
  "#113F54",
  "#0B3448",
];

function LiderFooterMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid grid-cols-3 gap-[3px]" aria-hidden="true">
        {MARK_COLORS.map((color, i) => (
          <span
            key={i}
            className="size-2.5 rounded-[2px]"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[16px] font-bold tracking-[0.14em] text-white">
          LIDER
        </span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.22em] text-[#BCE3F4]/85">
          TECHNOLOGIES
        </span>
      </div>
    </div>
  );
}

function ColumnHeading({ children }) {
  return (
    <p className="flex h-8 items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BCE3F4]">
      {children}
    </p>
  );
}

const linkClass = "transition-colors duration-200 hover:text-[#BCE3F4]";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#196482] text-white">
      {/* Soft tonal depth, sits behind everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1B6A8A] via-[#196482] to-[#145670]"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 pb-6 pt-12 sm:px-8 lg:px-12">
        {/* Top strip: brand statement + CTA */}
        <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[720px] text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
            Engineering the invisible architecture of modern business.
          </p>
          <Link
            to="/contact/sales"
            className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-white px-6 text-[13px] font-semibold text-[#0B3448] transition-colors duration-300 hover:bg-[#BCE3F4] lg:self-auto"
          >
            Start a Project
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Middle grid */}
        <div className="grid grid-cols-2 items-start gap-x-8 gap-y-8 border-t border-white/15 pt-8 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr] lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex h-8 items-center">
              <Link to="/" className="inline-flex" aria-label="Lider Technologies home">
                <LiderFooterMark />
              </Link>
            </div>
            <p className="mt-3 max-w-[340px] text-[13px] leading-relaxed text-[#BCE3F4]/90">
              Custom software, enterprise platforms, and mission-critical digital
              infrastructure — built in Accra for ambitious institutions across Africa
              and beyond.
            </p>
          </div>

          {/* Explore */}
          <div>
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="mt-3 space-y-2 text-[14px] leading-snug text-white/90">
              <li>
                <Link to="/" className={linkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/clients" className={linkClass}>
                  Clients
                </Link>
              </li>
              <li>
                <Link to="/services" className={linkClass}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className={linkClass}>
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <ColumnHeading>Company</ColumnHeading>
            <ul className="mt-3 space-y-2 text-[14px] leading-snug text-white/90">
              <li>
                <Link to="/about#principles" className={linkClass}>
                  Principles
                </Link>
              </li>
              <li>
                <Link to="/about#team" className={linkClass}>
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/about#careers" className={linkClass}>
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact#faq" className={linkClass}>
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <ColumnHeading>Lider Labs Center</ColumnHeading>
            <div className="mt-3 space-y-2 text-[14px] leading-snug text-white/90">
              <p className="max-w-[280px] leading-relaxed text-white/80">
                {CONTACT_INFO.address}
              </p>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                className={`${linkClass} block w-fit`}
              >
                {CONTACT_INFO.phone}
              </a>
              <a
                href="mailto:hello@liderlabs.com"
                className={`${linkClass} block w-fit`}
              >
                hello@liderlabs.com
              </a>
              <Link
                to="/contact/sales"
                className="block w-fit pt-1 text-[13px] font-semibold text-[#BCE3F4] transition-colors duration-200 hover:text-white"
              >
                Start a Project →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5 text-[12px] text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Lider Technologies Ltd. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>{CONTACT_INFO.hours}</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="font-semibold text-white transition-colors duration-200 hover:text-[#BCE3F4]"
            >
              ↑ Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}