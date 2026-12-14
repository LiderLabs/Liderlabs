import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { gsap, useGSAP } from "../../lib/gsap";
import { useExperience } from "../../context/ExperienceContext";
import {
  CLIENT_LOGOS,
  CONTACT_INFO,
  CONTACT_STATS,
  ENGINEERING_PRINCIPLES,
  ENTERPRISE_SERVICES,
  PROCESS_STORY,
  PROVEN_SYSTEMS,
} from "../../data/liderData";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (v) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};

const INTRO_TEXT_DELAY_MS = 180;
let heroIntroPlayed = false;

const ROOM_DEFAULTS = {
  light: { bg: "#ffffff" },
  dark: { bg: "#000000" },
};

const SERVICE_SURFACES = [
  { top: "#EAF4FA", band: "#BCE3F4", tones: ["#39ACE0", "#196482"], text: "#0B3448" },
  { top: "#0B3448", band: "#082636", tones: ["#39ACE0", "#196482"], text: "#FFFFFF" },
  { top: "#BCE3F4", band: "#39ACE0", tones: ["#EAF4FA", "#196482"], text: "#0B3448" },
  { top: "#196482", band: "#124F6C", tones: ["#BCE3F4", "#39ACE0"], text: "#FFFFFF" },
  { top: "#FFFFFF", band: "#EAF4FA", tones: ["#39ACE0", "#BCE3F4"], text: "#0B3448" },
  { top: "#113F54", band: "#0B3448", tones: ["#39ACE0", "#BCE3F4"], text: "#FFFFFF" },
];

const SERVICE_SHORT_COPY = {
  enterprise: "ERP, workflow engines, and systems built to keep running.",
  web: "Fast web platforms and multi-tenant commerce that scale with demand.",
  security: "CCTV, access control, and physical security in one system.",
  automation: "Connect your systems and automate repetitive work.",
  advisory: "Code audits, cloud strategy, and clear modernization roadmaps.",
  networking: "Zero-trust networks, SD-WAN, and connectivity that stays up.",
};

const seeded = (seed, c, r) => {
  const x = Math.sin((seed + 1) * 127.1 + c * 311.7 + r * 74.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ---------- 6 static service card motifs ---------- */

function MotifGridMatrix({ tones }) {
  const cols = 9, rows = 5, pitch = 48, size = 40;
  const cells = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const d = (c / (cols - 1)) * 0.55 + (r / (rows - 1)) * 0.45;
      if (seeded(0, c, r) > d * 1.1 - 0.1) continue;
      cells.push({
        key: `${c}-${r}`,
        x: 480 - size - (cols - 1 - c) * pitch,
        y: 240 - size - (rows - 1 - r) * pitch,
        fill: seeded(7, c, r) < d * 0.8 ? tones[1] : tones[0],
        opacity: 0.65 + 0.35 * d,
      });
    }
  }
  return (
    <svg viewBox="0 0 480 240" preserveAspectRatio="xMaxYMax meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {cells.map((cell) => (
        <rect key={cell.key} x={cell.x} y={cell.y} width={size} height={size} rx="2" fill={cell.fill} opacity={cell.opacity} />
      ))}
    </svg>
  );
}

function MotifRisingBars({ tones }) {
  const bars = Array.from({ length: 14 }).map((_, i) => {
    const x = 24 + i * 32;
    const h = 40 + seeded(2, i, 0) * 120;
    return { x, h, fill: i % 3 === 0 ? tones[1] : tones[0] };
  });
  return (
    <svg viewBox="0 0 480 240" preserveAspectRatio="xMaxYMax meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={240 - b.h} width="20" height={b.h} rx="3" fill={b.fill} opacity="0.85" />
      ))}
    </svg>
  );
}

function MotifScannerSweep({ tones }) {
  const dots = [];
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 12; c += 1) {
      dots.push({
        cx: 30 + c * 36, cy: 60 + r * 42, r: 6,
        fill: seeded(3, c, r) > 0.5 ? tones[1] : tones[0],
        opacity: 0.5 + seeded(4, c, r) * 0.5,
      });
    }
  }
  return (
    <svg viewBox="0 0 480 240" preserveAspectRatio="xMaxYMax meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {dots.map((d, i) => <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={d.fill} opacity={d.opacity} />)}
    </svg>
  );
}

function MotifOrbitFlow({ tones }) {
  return (
    <svg viewBox="0 0 480 240" preserveAspectRatio="xMaxYMax meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect x="382" y="152" width="36" height="36" rx="4" fill={tones[1]} opacity="0.9" />
      <rect x="360" y="50" width="32" height="32" rx="4" fill={tones[0]} opacity="0.95" />
      <rect x="466" y="148" width="28" height="28" rx="4" fill={tones[0]} opacity="0.85" />
      <rect x="262" y="140" width="24" height="24" rx="4" fill={tones[0]} opacity="0.75" />
    </svg>
  );
}

function MotifStackedSteps({ tones }) {
  const steps = [
    { x: 40, y: 200 }, { x: 100, y: 170 }, { x: 160, y: 140 },
    { x: 220, y: 110 }, { x: 280, y: 80 }, { x: 340, y: 50 }, { x: 400, y: 20 },
  ];
  return (
    <svg viewBox="0 0 480 240" preserveAspectRatio="xMaxYMax meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {steps.map((st, i) => (
        <rect key={i} x={st.x} y={st.y} width="44" height="44" rx="4"
          fill={i % 2 === 0 ? tones[0] : tones[1]} opacity={0.55 + i * 0.05} />
      ))}
    </svg>
  );
}

function MotifSignalWave({ tones }) {
  return (
    <svg viewBox="0 0 480 240" preserveAspectRatio="xMaxYMax meet" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx="420" cy="180" r={40 + i * 24} fill="none" stroke={tones[i % 2]} strokeWidth="4" opacity={0.85 - i * 0.15} />
      ))}
      <circle cx="420" cy="180" r="14" fill={tones[1]} />
    </svg>
  );
}

const MOTIF_BY_INDEX = [MotifGridMatrix, MotifRisingBars, MotifScannerSweep, MotifOrbitFlow, MotifStackedSteps, MotifSignalWave];

function ServiceSlideCard({ service, surface, index }) {
  const copy = SERVICE_SHORT_COPY[service.id] || service.description;
  const Motif = MOTIF_BY_INDEX[index % MOTIF_BY_INDEX.length];

  return (
    <Link
      to={`/services#${service.id}`}
      aria-label={`${service.title}. Learn more`}
      style={{ backgroundColor: surface.top, color: surface.text }}
      className="group relative block aspect-[4/5] w-[78vw] max-w-[400px] shrink-0 snap-start overflow-hidden rounded-[2rem] sm:w-[370px] lg:w-[410px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.03] hover:shadow-[0_28px_60px_-20px_rgba(0,0,0,0.28)]"
    >
      <div className="relative z-10 px-7 pt-8 sm:px-8 sm:pt-9">
        <h3 className="text-[1.7rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[1.95rem]">
          {service.title}
        </h3>
        <p className="mt-3 max-w-[30ch] text-[15px] leading-snug tracking-[-0.01em] sm:text-[16px]" style={{ opacity: 0.8 }}>
          {copy}
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[40%] overflow-hidden" style={{ backgroundColor: surface.band }}>
        <Motif tones={surface.tones} />
      </div>

      <span className="absolute bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0B3448] transition-transform duration-300 group-hover:scale-110">
        <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
          <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}

/* ============================================================
   HAND-DRAWN SVGs — colored with Lider brand palette
   ============================================================ */

function SketchFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <filter id="sketch-wobble" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" />
        </filter>
      </defs>
    </svg>
  );
}

function SketchCompass() {
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20" aria-hidden="true" filter="url(#sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="60" cy="60" r="38" stroke="#39ACE0" strokeWidth="2.4" />
        <circle cx="60" cy="60" r="6" stroke="#113F54" strokeWidth="2.4" />
        <path d="M60 22 L68 56 L96 60 L68 64 L60 98 L52 64 L24 60 L52 56 Z" stroke="#196482" strokeWidth="2.2" />
        <circle cx="60" cy="60" r="2.5" fill="#BCE3F4" />
      </g>
    </svg>
  );
}

function SketchRuler() {
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20" aria-hidden="true" filter="url(#sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 88 L92 16 L106 30 L32 102 Z" stroke="#196482" strokeWidth="2.4" />
        <path d="M30 76 L38 84" stroke="#39ACE0" strokeWidth="2.2" />
        <path d="M40 66 L48 74" stroke="#39ACE0" strokeWidth="2.2" />
        <path d="M50 56 L58 64" stroke="#39ACE0" strokeWidth="2.2" />
        <path d="M60 46 L68 54" stroke="#39ACE0" strokeWidth="2.2" />
        <path d="M70 36 L78 44" stroke="#39ACE0" strokeWidth="2.2" />
        <path d="M80 26 L88 34" stroke="#39ACE0" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

function SketchGauge() {
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20" aria-hidden="true" filter="url(#sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 78 A40 40 0 0 1 100 78" stroke="#39ACE0" strokeWidth="2.4" />
        <path d="M60 78 L82 46" stroke="#113F54" strokeWidth="2.6" />
        <circle cx="60" cy="78" r="6" stroke="#196482" strokeWidth="2.4" />
        <path d="M28 78 L34 78 M86 78 L92 78 M60 38 L60 44" stroke="#196482" strokeWidth="2" opacity="0.7" />
      </g>
    </svg>
  );
}

function SketchEye() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16" aria-hidden="true" filter="url(#sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 60 C36 28 84 28 106 60 C84 92 36 92 14 60 Z" stroke="#196482" strokeWidth="2.4" />
        <circle cx="60" cy="60" r="14" stroke="#39ACE0" strokeWidth="2.2" />
        <circle cx="60" cy="60" r="5" fill="#113F54" />
      </g>
    </svg>
  );
}

function SketchShield() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16" aria-hidden="true" filter="url(#sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 14 L100 28 C100 62 88 90 60 106 C32 90 20 62 20 28 Z" stroke="#196482" strokeWidth="2.4" />
        <path d="M42 60 L56 74 L80 46" stroke="#39ACE0" strokeWidth="2.6" />
      </g>
    </svg>
  );
}

function SketchSprout() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16" aria-hidden="true" filter="url(#sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 104 L60 46" stroke="#196482" strokeWidth="2.4" />
        <path d="M60 60 C40 58 30 44 34 28 C50 30 62 42 60 60 Z" stroke="#39ACE0" strokeWidth="2.2" />
        <path d="M60 48 C80 46 90 32 86 16 C70 18 58 30 60 48 Z" stroke="#39ACE0" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

function SketchHandshake() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16" aria-hidden="true" filter="url(#sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 60 L44 44 L60 56 L76 44 L100 60" stroke="#196482" strokeWidth="2.4" />
        <path d="M44 60 L58 72 L72 58" stroke="#39ACE0" strokeWidth="2.4" />
        <path d="M30 76 C44 82 58 82 70 76" stroke="#113F54" strokeWidth="2" opacity="0.8" />
      </g>
    </svg>
  );
}

const PROCESS_SKETCHES = [SketchCompass, SketchRuler, SketchGauge];
const PRINCIPLE_SKETCHES = [SketchEye, SketchShield, SketchSprout, SketchHandshake];

function SolidDomeBackdrop({ sectionRef }) {
  const pathRef = useRef(null);
  const rimRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    let smoothRise = 0;
    let lastEdgeY = -1;

    const tick = () => {
      const host = sectionRef?.current;
      const pathEl = pathRef.current;
      const rimEl = rimRef.current;

      if (host && pathEl) {
        const rect = host.getBoundingClientRect();
        const vh = Math.max(window.innerHeight, 1);
        const rise = clamp01(1 - rect.top / vh);
        smoothRise += (rise - smoothRise) * 0.2;

        const flatten = smoothstep((smoothRise - 0.65) / 0.35);
        const edgeY = 0.15 * (1 - flatten);
        const ctrlY = -0.055 * (1 - flatten);

        if (Math.abs(edgeY - lastEdgeY) > 0.0004) {
          lastEdgeY = edgeY;
          pathEl.setAttribute(
            "d",
            `M 0 ${edgeY.toFixed(4)} Q 0.5 ${ctrlY.toFixed(4)} 1 ${edgeY.toFixed(4)} L 1 1 L 0 1 Z`
          );
          if (rimEl) rimEl.style.opacity = (1 - flatten).toFixed(3);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [sectionRef]);

  return (
    <div aria-hidden="true" className="pointer-events-none sticky top-0 z-0 h-[100dvh] w-full overflow-hidden">
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="lider-solid-dome-clip" clipPathUnits="objectBoundingBox">
            <path ref={pathRef} d="M 0 0.1500 Q 0.5 -0.0550 1 0.1500 L 1 1 L 0 1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        style={{ clipPath: "url(#lider-solid-dome-clip)", WebkitClipPath: "url(#lider-solid-dome-clip)" }}
        className="relative h-full w-full bg-white"
      >
        <div ref={rimRef} className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#f5f5f7]/50 to-transparent" />
      </div>
    </div>
  );
}

function ProductMedia({ project, preferVideo = false, className = "", style }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const canShowVideo = preferVideo && project.video && !videoFailed;
  const canShowImage = !canShowVideo && project.image && !imageFailed;
  const canFallbackVideo = !preferVideo && !project.image && project.video && !videoFailed;

  if (canShowVideo || canFallbackVideo) {
    return (
      <video autoPlay loop muted playsInline poster={project.image || undefined}
        onError={() => setVideoFailed(true)} className={className} style={style}>
        <source src={project.video} type="video/mp4" />
      </video>
    );
  }

  if (canShowImage) {
    return (
      <img src={project.image} alt={project.name} loading="lazy"
        onError={() => setImageFailed(true)} className={className} style={style} />
    );
  }

  return (
    <div aria-hidden="true" className="flex size-full items-center justify-center p-6">
      <p className="text-2xl font-semibold tracking-tight text-[#1d1d1f]/30">{project.name}</p>
    </div>
  );
}

function ArrowRight({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  const mainRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroActionsRef = useRef(null);
  const statementSectionRef = useRef(null);
  const showcaseRootRef = useRef(null);

  const { setActiveRealmIndex, setActiveWorkIndex, isEntered } = useExperience();

  const scrollerRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const servicesWithSurface = useMemo(
    () =>
      ENTERPRISE_SERVICES.map((service, i) => ({
        service,
        surface: SERVICE_SURFACES[i % SERVICE_SURFACES.length],
      })),
    []
  );

  const syncScroller = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    syncScroller();
    window.addEventListener("resize", syncScroller);
    return () => window.removeEventListener("resize", syncScroller);
  }, []);

  const scrollServices = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const [first, second] = [el.children[0], el.children[1]];
    const step = first && second ? second.offsetLeft - first.offsetLeft : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const displaySystems = useMemo(
    () =>
      PROVEN_SYSTEMS.filter(
        (project) =>
          !`${project.id || ""} ${project.name || ""}`.toLowerCase().includes("styleo")
      ),
    []
  );

  const [introRevealed, setIntroRevealed] = useState(
    () =>
      heroIntroPlayed ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  );

  useEffect(() => { setActiveRealmIndex(0); }, [setActiveRealmIndex]);

  useEffect(() => {
    if (!isEntered || introRevealed) return;
    const timer = setTimeout(() => setIntroRevealed(true), INTRO_TEXT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isEntered, introRevealed]);

  useEffect(() => { if (introRevealed) heroIntroPlayed = true; }, [introRevealed]);

  useEffect(() => {
    let rafId = 0;
    const syncIntro = () => {
      const vh = Math.max(window.innerHeight, 1);
      const rawT = clamp01(window.scrollY / (vh * 1.9));

      const heroOpacity = 1 - smoothstep((rawT - 0.04) / 0.24);
      const heroScale = 1 + clamp01(rawT / 0.34) * 0.08;
      if (heroSectionRef.current) {
        const el = heroSectionRef.current;
        el.style.opacity = heroOpacity.toFixed(4);
        el.style.visibility = heroOpacity > 0.005 ? "visible" : "hidden";
        el.style.transform = `scale(${heroScale.toFixed(4)})`;
      }
      if (heroActionsRef.current) {
        heroActionsRef.current.style.pointerEvents = heroOpacity > 0.25 ? "auto" : "none";
      }

      const statementOpacity =
        rawT >= 0.22
          ? smoothstep((rawT - 0.22) / 0.16) * (1 - smoothstep((rawT - 0.62) / 0.22))
          : 0;
      const statementScale = 0.94 + smoothstep((rawT - 0.22) / 0.22) * 0.06;
      if (statementSectionRef.current) {
        const el = statementSectionRef.current;
        el.style.opacity = statementOpacity.toFixed(4);
        el.style.visibility = statementOpacity > 0.005 ? "visible" : "hidden";
        el.style.transform = `scale(${statementScale.toFixed(4)})`;
      }

      rafId = window.requestAnimationFrame(syncIntro);
    };

    rafId = window.requestAnimationFrame(syncIntro);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const targets = gsap.utils.toArray("[data-scroll-card]");
      targets.forEach((item, idx) => {
        const alt = idx % 2 === 0 ? -1 : 1;
        const isLarge = item.hasAttribute("data-scroll-large");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 95%",
            end: "bottom 5%",
            scrub: 0.85,
          },
        });

        tl.fromTo(
          item,
          {
            y: isLarge ? 56 : 42,
            scale: isLarge ? 0.91 : 0.93,
            rotateX: isLarge ? 7.5 : 6,
            rotateZ: alt * (isLarge ? 1.8 : 1.25),
            autoAlpha: 0.15,
            transformPerspective: 1400,
          },
          { y: 0, scale: 1, rotateX: 0, rotateZ: 0, autoAlpha: 1, ease: "power2.out", duration: 0.36 }
        )
          .to(item, { y: 0, scale: 1, rotateX: 0, rotateZ: 0, autoAlpha: 1, duration: 0.28 })
          .to(item, {
            y: isLarge ? -32 : -24,
            scale: 0.95,
            rotateX: isLarge ? -5.5 : -4,
            rotateZ: -alt * (isLarge ? 1.1 : 0.8),
            autoAlpha: 0.38,
            ease: "power2.in",
            duration: 0.36,
          });

        const media = item.querySelector("[data-scroll-media]");
        if (media) {
          gsap.fromTo(
            media,
            { yPercent: -5, scale: 1.16 },
            {
              yPercent: 5,
              scale: 1.08,
              ease: "none",
              scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
      });

      return () => {};
    },
    { scope: mainRef, revertOnUpdate: true }
  );

  const scrollToWorks = () => {
    document.getElementById("water-works")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroReveal = introRevealed
    ? "visible translate-y-0 opacity-100"
    : "invisible translate-y-3 opacity-0";

  return (
    <main ref={mainRef} className="relative">
      <SketchFilters />

      {/* PART 1: 290vh Sticky 3D Homepage Intro */}
      <div className="pointer-events-none relative z-0 h-[290vh]">
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <section
            ref={heroSectionRef}
            className="pointer-events-none absolute inset-0 px-4 pb-5 pt-20 will-change-transform sm:px-8 sm:pt-28 [@media(min-height:760px)]:pb-20 min-[900px]:pb-16"
          >
            <div className="mx-auto flex h-full w-full max-w-[1380px] flex-col min-[900px]:flex-row-reverse min-[900px]:items-center min-[900px]:gap-6">
              <div data-hero-stage className="min-h-0 w-full flex-1 min-[900px]:h-full" />

              <div
                ref={heroActionsRef}
                className="pointer-events-auto mx-auto w-full max-w-[720px] text-center min-[900px]:mx-0 min-[900px]:w-[56%] min-[900px]:shrink-0 min-[900px]:text-left"
              >
                <h1
                  data-hero-title
                  className="text-[clamp(1.9rem,min(9vw,5.4svh),4.25rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)] min-[900px]:text-[clamp(2.5rem,min(5vw,9.5svh),5.2rem)]"
                >
                  We engineer the invisible architecture of{" "}
                  <span className="text-[#1092bf]">modern business.</span>
                </h1>
                <p className={`mx-auto mt-4 max-w-[590px] text-[14px] leading-relaxed text-white/75 transition-all duration-700 sm:mt-6 sm:text-[18px] min-[900px]:mx-0 ${heroReveal}`}>
                  Lider Technologies builds custom software, enterprise platforms, and digital
                  infrastructure for the world&apos;s most ambitious companies.
                </p>
                <div className={`mt-5 flex items-center justify-center gap-3 transition-all duration-700 sm:mt-9 sm:gap-4 min-[900px]:justify-start ${heroReveal}`}>
                  <Link to="/contact/sales" className="inline-flex h-11 w-full max-w-[230px] items-center justify-center whitespace-nowrap rounded-full bg-white px-3 text-[13px] font-semibold text-[#050811] transition-transform duration-300 hover:scale-105 sm:h-12 sm:w-auto sm:px-8">
                    Start a Project
                  </Link>
                  <button type="button" onClick={scrollToWorks} className="inline-flex h-11 w-full max-w-[230px] items-center justify-center whitespace-nowrap rounded-full border border-white/20 bg-[#050811]/60 px-3 text-[13px] font-medium text-white backdrop-blur-md transition-colors hover:border-[#1092bf] sm:h-12 sm:w-auto sm:px-8">
                    View Proven Systems
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section
            ref={statementSectionRef}
            style={{ opacity: 0, visibility: "hidden" }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center will-change-transform"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#38bdf8]">
              Lider Technologies
            </p>
            <h2 className="mt-4 max-w-[900px] text-[clamp(2rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
              We build the technology that{" "}
              <span className="text-[#1092bf]">African systems run on.</span>
            </h2>
            <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.28em] text-white/55">
              (Keep Scrolling)
            </p>
          </section>
        </div>
      </div>

      {/* PART 2 */}
      <section id="water-works" ref={showcaseRootRef} className="relative z-10 -mt-[100dvh] overflow-x-clip bg-transparent">
        <SolidDomeBackdrop sectionRef={showcaseRootRef} />

        <div className="relative z-10 -mt-[70dvh] pb-24 pt-10 md:pt-0 bg-[#f5f5f7]">
          
          {/* 1. PROVEN SYSTEMS */}
          <div className="w-full">
            <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-12 pt-24 pb-10">
              <h2 className="max-w-[740px] text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#1d1d1f]">
                Real products built for everyday scale.
              </h2>
            </div>

            <div className="w-full px-2 sm:px-3 lg:px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                {displaySystems.map((project, idx) => {
                  const originalIdx = PROVEN_SYSTEMS.findIndex((p) => p.id === project.id);
                  const isDark = project.theme === "dark";
                  const roomBg = project.cardBg || (isDark ? ROOM_DEFAULTS.dark.bg : ROOM_DEFAULTS.light.bg);

                  return (
                    <Link
                      key={project.id}
                      to={`/clients#${project.id}`}
                      onClick={() => setActiveWorkIndex(originalIdx >= 0 ? originalIdx : idx)}
                      style={{ backgroundColor: roomBg }}
                      className={["group relative block overflow-hidden aspect-[4/3]", isDark ? "text-white" : "text-[#1d1d1f]"].join(" ")}
                    >
                      <div className="relative z-10 flex w-full flex-col items-center px-6 pt-9 text-center sm:px-10 sm:pt-11">
                        <h3 className="text-[2rem] sm:text-[2.5rem] lg:text-[2.9rem] font-semibold tracking-[-0.035em] leading-none">
                          {project.name}
                        </h3>
                        <p className={`mt-3 line-clamp-2 max-w-[400px] text-[15px] sm:text-[17px] leading-snug tracking-[-0.01em] ${isDark ? "text-white/80" : "text-[#1d1d1f]/70"}`}>
                          {project.tagline || project.description}
                        </p>
                        <span className={["mt-5 inline-flex h-9 items-center justify-center rounded-full px-5 text-[14px] font-medium transition-colors", isDark ? "bg-white text-[#050811] group-hover:bg-white/85" : "bg-[#1092bf] text-white group-hover:bg-[#0f5874]"].join(" ")}>
                          Learn more
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 top-[42%]">
                        <ProductMedia project={project} preferVideo={true} className="h-full w-full object-cover" style={{ objectPosition: project.mediaPosition || "50% 50%" }} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. SERVICES */}
          <div className="mt-20 pt-20 sm:mt-24 sm:pt-28">
            <div className="mx-auto max-w-[1240px] px-4 pb-10 sm:px-8 lg:px-12">
              <h2 className="max-w-[900px] text-balance text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1d1d1f]">
                What we do. <span className="text-[#86868b]">Engineered end to end.</span>
              </h2>
            </div>

            <div
              ref={scrollerRef}
              onScroll={syncScroller}
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 pl-4 pr-4 scroll-pl-4 sm:gap-5 sm:pl-8 sm:pr-8 sm:scroll-pl-8 lg:gap-6 lg:pl-12 lg:pr-12 lg:scroll-pl-12 min-[1240px]:pl-[calc((100%-1240px)/2+3rem)] min-[1240px]:pr-[calc((100%-1240px)/2+3rem)] min-[1240px]:scroll-pl-[calc((100%-1240px)/2+3rem)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {servicesWithSurface.map(({ service, surface }, i) => (
                <ServiceSlideCard key={service.id} service={service} surface={surface} index={i} />
              ))}
            </div>

            <div className="mx-auto mt-8 flex max-w-[1240px] items-center justify-end px-4 sm:px-8 lg:px-12">
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => scrollServices(-1)} disabled={!canPrev} aria-label="Previous service" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] transition-colors hover:bg-[#d2d2d7] disabled:cursor-default disabled:opacity-40 disabled:hover:bg-[#e8e8ed]">
                  <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button type="button" onClick={() => scrollServices(1)} disabled={!canNext} aria-label="Next service" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] transition-colors hover:bg-[#d2d2d7] disabled:cursor-default disabled:opacity-40 disabled:hover:bg-[#e8e8ed]">
                  <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* 3. PROCESS & ENGINEERING CULTURE */}
          <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-12 mt-32 pt-20 sm:mt-40 sm:pt-28">
            <div className="pb-16">
              <h2 className="max-w-[760px] text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1d1d1f]">
                Built with accountability, resilience, and scale in mind.
              </h2>
            </div>

            {/* PROCESS */}
            <div className="grid gap-14 lg:grid-cols-3 lg:gap-10">
              {PROCESS_STORY.map((step, idx) => {
                const Sketch = PROCESS_SKETCHES[idx % PROCESS_SKETCHES.length];
                return (
                  <Link
                    key={step.id}
                    data-scroll-card
                    to="/services#process"
                    className="group flex items-start gap-6 will-change-transform"
                  >
                    <div className="shrink-0">
                      <Sketch />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="max-w-[320px] text-[1.55rem] font-semibold leading-[1.12] tracking-[-0.03em] text-[#1d1d1f]">
                        {step.title}
                      </h3>
                      <p className="mt-4 max-w-[380px] text-[14px] leading-relaxed text-[#86868b]">
                        {step.description}
                      </p>
                      <div className="mt-8 flex items-center justify-end border-t border-[#e5e5ea] pt-5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1092bf] shadow-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-105">
                          <ArrowRight className="h-5 w-5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* PRINCIPLES */}
            <div className="mt-28">
              <div className="mb-10">
                <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                  How we work
                </h3>
              </div>

              <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
                {ENGINEERING_PRINCIPLES.map((principle, idx) => {
                  const Sketch = PRINCIPLE_SKETCHES[idx % PRINCIPLE_SKETCHES.length];
                  return (
                    <Link
                      key={principle.title}
                      data-scroll-card
                      to="/about#principles"
                      className="group flex items-start gap-6 will-change-transform"
                    >
                      <div className="shrink-0">
                        <Sketch />
                      </div>
                      <div className="min-w-0">
                        <h3 className="max-w-[380px] text-[1.4rem] font-semibold leading-[1.15] tracking-[-0.025em] text-[#1d1d1f]">
                          {principle.title}
                        </h3>
                        <p className="mt-3 max-w-[460px] text-[14px] leading-relaxed text-[#86868b]">
                          {principle.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4. PARTNERS */}
          <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-12 mt-32 pt-20 sm:mt-40 sm:pt-28">
            <div className="pb-12">
              <h2 className="max-w-[740px] text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1d1d1f]">
                Trusted by banks, institutions, and high-growth operators.
              </h2>
            </div>

            <Link
              data-scroll-card
              to="/clients#partners"
              className="group grid grid-cols-2 items-center gap-x-8 gap-y-10 py-4 sm:grid-cols-4 lg:grid-cols-7 will-change-transform"
            >
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={client.name}
                  className="flex h-14 items-center justify-center transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    loading="lazy"
                    className="max-h-9 w-auto object-contain"
                  />
                </div>
              ))}
            </Link>
          </div>

          {/* 5. CONTACT */}
          <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-12 mt-32 pt-20 sm:mt-40 sm:pt-24">
            <div
              data-scroll-card
              className="rounded-[2rem] bg-[#196482] p-8 sm:p-12 lg:p-16 text-white will-change-transform"
            >
              <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
                <div className="max-w-[640px]">
                  <h2 className="text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                    Ready to architect your next mission-critical system?
                  </h2>
                  <p className="mt-5 text-[14px] leading-relaxed text-[#BCE3F4]">
                    {CONTACT_INFO.address}
                    <br />
                    {CONTACT_INFO.hours} · {CONTACT_INFO.responseTime}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact/sales"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-[13px] font-semibold text-[#0B3448] transition-transform duration-300 hover:scale-105"
                  >
                    Contact Sales
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact#hub"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 px-6 text-[13px] font-medium text-white transition-colors hover:border-white"
                  >
                    Accra Hub &amp; FAQ
                  </Link>
                </div>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
                {CONTACT_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[1.8rem] font-semibold tracking-[-0.02em] text-white">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[13px] text-[#BCE3F4]/80">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </section>
    </main>
  );
}