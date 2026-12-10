import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { CONTACT_INFO } from "../../data/liderData";

function LiderFooterMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid grid-cols-3 gap-[2.5px]">
        <span className="size-1.5 rounded-[1px] bg-[#1092bf]" />
        <span className="size-1.5 rounded-[1px] bg-[#38bdf8]/70" />
        <span className="size-1.5 rounded-[1px] bg-transparent" />
        <span className="size-1.5 rounded-[1px] bg-[#38bdf8]/70" />
        <span className="size-1.5 rounded-[1px] bg-white" />
        <span className="size-1.5 rounded-[1px] bg-[#1092bf]" />
        <span className="size-1.5 rounded-[1px] bg-[#1092bf]" />
        <span className="size-1.5 rounded-[1px] bg-transparent" />
        <span className="size-1.5 rounded-[1px] bg-[#38bdf8]" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[15px] font-bold tracking-[0.14em] text-white">LIDER</span>
        <span className="mt-0.5 text-[8px] font-medium tracking-[0.22em] text-white/50">
          TECHNOLOGIES
        </span>
      </div>
    </div>
  );
}

export default function Footer() {
  const footerRef = useRef(null);
  const canvasRef = useRef(null);

  // Oryzo-inspired cursor-reactive interactive particle grid (desktop only for mobile battery)
  useEffect(() => {
    const footer = footerRef.current;
    const canvas = canvasRef.current;
    if (!footer || !canvas) return;

    const isMobile = window.innerWidth < 768;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isMobile || reduceMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const mouse = { x: -9999, y: -9999 };
    let dots = [];

    const buildDots = () => {
      const rect = footer.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const spacing = 44;
      for (let x = spacing / 2; x < rect.width; x += spacing) {
        for (let y = spacing / 2; y < rect.height; y += spacing) {
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    buildDots();

    const onMove = (e) => {
      const rect = footer.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const render = () => {
      animId = requestAnimationFrame(render);
      const rect = footer.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const radius = 120;

        if (dist < radius && dist > 0) {
          const force = (1 - dist / radius) * 6;
          d.vx += (dx / dist) * force;
          d.vy += (dy / dist) * force;
        }

        d.vx += (d.ox - d.x) * 0.08;
        d.vy += (d.oy - d.y) * 0.08;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;

        const glow = dist < radius ? 0.65 : 0.14;
        ctx.fillStyle = dist < radius ? `rgba(56, 189, 248, ${glow})` : `rgba(255, 255, 255, ${glow})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, dist < radius ? 1.8 : 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    render();
    footer.addEventListener("pointermove", onMove);
    footer.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", buildDots);

    return () => {
      cancelAnimationFrame(animId);
      footer.removeEventListener("pointermove", onMove);
      footer.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", buildDots);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#050811]/90 px-4 py-16 backdrop-blur-2xl sm:px-8 lg:px-10 lg:py-20"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      />

      <div className="relative z-10 mx-auto max-w-[1240px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.15fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex">
              <LiderFooterMark />
            </Link>
            <p className="mt-5 max-w-[300px] text-[13px] leading-6 text-white/60">
              Engineering custom software, enterprise platforms, and mission-critical
              digital infrastructure from Accra for ambitious institutions.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="mt-6 inline-flex h-9 items-center rounded-full border border-white/15 bg-white/5 px-4 text-[11px] font-semibold uppercase tracking-wider text-white/75 transition-colors hover:border-[#38bdf8] hover:text-white"
            >
              Back to Top ↑
            </button>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38bdf8]">
              Explore
            </p>
            <ul className="mt-4 space-y-3 text-[13px] text-white/70">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/clients" className="transition-colors hover:text-white">
                  Clients
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38bdf8]">
              Company
            </p>
            <ul className="mt-4 space-y-3 text-[13px] text-white/70">
              <li>
                <Link to="/about#principles" className="transition-colors hover:text-white">
                  Principles
                </Link>
              </li>
              <li>
                <Link to="/about#team" className="transition-colors hover:text-white">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/about#careers" className="transition-colors hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact#faq" className="transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38bdf8]">
              Lider Labs Center
            </p>
            <div className="mt-4 space-y-3 text-[13px] leading-6 text-white/70">
              <p>{CONTACT_INFO.address}</p>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                className="block transition-colors hover:text-white"
              >
                {CONTACT_INFO.phone}
              </a>
              <a
                href="mailto:hello@liderlabs.com"
                className="block transition-colors hover:text-white"
              >
                hello@liderlabs.com
              </a>
              <Link
                to="/contact/sales"
                className="inline-flex pt-1 text-xs font-semibold text-[#38bdf8] transition-colors hover:text-white"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Lider Technologies Ltd. All rights reserved.</p>
          <p>{CONTACT_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}