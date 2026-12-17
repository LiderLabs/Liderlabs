import { Link } from "react-router";
import { CLIENT_LOGOS } from "../../data/liderData";
import aboutHero from "../../assets/images/about-hero.jpg";
import aboutInside from "../../assets/images/about-inside.jpg";
import aboutProducts from "../../assets/images/about-products.jpg";

const FACTS = [
  { label: "Founded", value: "2018" },
  { label: "Parent", value: "OakHill Capital Holdings" },
  { label: "Headquarters", value: "Accra, Ghana" },
  { label: "Reach", value: "Global delivery from Accra" },
];

const SETS_US_APART = [
  {
    title: "Purpose-driven solutions",
    body: "We start with your problem, not the stack.",
    Sketch: SketchTarget,
  },
  {
    title: "Tailored technology",
    body: "We shape the system around how you work.",
    Sketch: SketchKey,
  },
  {
    title: "Scalable and future-ready",
    body: "Built to grow with new users and markets.",
    Sketch: SketchArrowUp,
  },
  {
    title: "End-to-end expertise",
    body: "One team carries the work from start to finish.",
    Sketch: SketchCircle,
  },
  {
    title: "Strong partnership",
    body: "We work as part of your team, not outside it.",
    Sketch: SketchHandshake,
  },
];

const INDUSTRIES = [
  { label: "Banking", Sketch: SketchBank },
  { label: "Education", Sketch: SketchBook },
  { label: "Healthcare", Sketch: SketchPulse },
  { label: "Logistics", Sketch: SketchTruck },
  { label: "Telecom", Sketch: SketchSignal },
  { label: "Government", Sketch: SketchPillar },
  { label: "Retail", Sketch: SketchCart },
];

const TECH_STACK = [
  { label: "React", Sketch: SketchAtom },
  { label: "Node.js", Sketch: SketchHex },
  { label: "PostgreSQL", Sketch: SketchElephant },
  { label: "AWS", Sketch: SketchCloud },
  { label: "Docker", Sketch: SketchWhale },
  { label: "Kubernetes", Sketch: SketchHelm },
  { label: "Figma", Sketch: SketchPen },
];

function SketchFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <filter id="about-sketch-wobble" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" />
        </filter>
      </defs>
    </svg>
  );
}

/* ---------- Facts icons ---------- */

function SketchFlag() {
  return (
    <svg viewBox="0 0 120 120" className="h-14 w-14" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M34 20 L34 104" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M34 26 C56 18 78 30 100 24 L100 60 C78 66 56 54 34 62 Z" stroke="#BCE3F4" strokeWidth="3" />
        <circle cx="34" cy="18" r="3.5" fill="#EAF4FA" />
      </g>
    </svg>
  );
}

function SketchBuilding() {
  return (
    <svg viewBox="0 0 120 120" className="h-14 w-14" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 100 L22 48 L58 48 L58 100" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M58 100 L58 32 L96 32 L96 100" stroke="#EAF4FA" strokeWidth="3" />
        <path d="M22 100 L98 100" stroke="#BCE3F4" strokeWidth="3" />
        <path d="M34 62 L44 62 M34 74 L44 74 M70 46 L82 46 M70 58 L82 58 M70 70 L82 70" stroke="#EAF4FA" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

function SketchNetwork() {
  return (
    <svg viewBox="0 0 120 120" className="h-14 w-14" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="60" cy="60" r="10" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="24" cy="30" r="6" stroke="#EAF4FA" strokeWidth="2.8" />
        <circle cx="96" cy="30" r="6" stroke="#EAF4FA" strokeWidth="2.8" />
        <circle cx="24" cy="90" r="6" stroke="#EAF4FA" strokeWidth="2.8" />
        <circle cx="96" cy="90" r="6" stroke="#EAF4FA" strokeWidth="2.8" />
        <path d="M30 34 L52 55 M68 55 L90 34 M30 86 L52 65 M68 65 L90 86" stroke="#BCE3F4" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

function SketchStack() {
  return (
    <svg viewBox="0 0 120 120" className="h-14 w-14" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="30" y="28" width="60" height="18" rx="3" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="30" y="51" width="60" height="18" rx="3" stroke="#EAF4FA" strokeWidth="3" />
        <rect x="30" y="74" width="60" height="18" rx="3" stroke="#BCE3F4" strokeWidth="3" />
      </g>
    </svg>
  );
}

const FACT_ICONS = [SketchFlag, SketchBuilding, SketchStack, SketchNetwork];

/* ---------- What sets us apart icons ---------- */

function SketchTarget() {
  return (
    <svg viewBox="0 0 120 120" className="h-12 w-12" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="60" cy="60" r="40" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="60" cy="60" r="24" stroke="#BCE3F4" strokeWidth="2.8" />
        <circle cx="60" cy="60" r="8" stroke="#39ACE0" strokeWidth="2.8" />
        <path d="M60 60 L92 28" stroke="#FFFFFF" strokeWidth="2.8" />
      </g>
    </svg>
  );
}

function SketchKey() {
  return (
    <svg viewBox="0 0 120 120" className="h-12 w-12" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="42" cy="46" r="18" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M54 58 L98 100" stroke="#BCE3F4" strokeWidth="2.8" />
        <path d="M82 84 L94 72" stroke="#39ACE0" strokeWidth="2.8" />
        <path d="M70 72 L82 60" stroke="#39ACE0" strokeWidth="2.8" />
      </g>
    </svg>
  );
}

function SketchArrowUp() {
  return (
    <svg viewBox="0 0 120 120" className="h-12 w-12" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 96 L98 20" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M58 20 L98 20 L98 60" stroke="#BCE3F4" strokeWidth="3" />
        <path d="M22 78 L42 78 M22 62 L34 62" stroke="#39ACE0" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

function SketchCircle() {
  return (
    <svg viewBox="0 0 120 120" className="h-12 w-12" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M92 40 A40 40 0 1 0 98 74" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M94 20 L92 42 L70 40" stroke="#BCE3F4" strokeWidth="3" />
        <circle cx="60" cy="60" r="10" stroke="#39ACE0" strokeWidth="2.6" />
      </g>
    </svg>
  );
}

function SketchHandshake() {
  return (
    <svg viewBox="0 0 120 120" className="h-12 w-12" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 60 L42 42 L60 56 L78 42 L104 60" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M42 60 L58 74 L74 58" stroke="#BCE3F4" strokeWidth="2.8" />
        <path d="M28 78 C44 84 58 84 72 78" stroke="#39ACE0" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

/* ---------- Industry sketches ---------- */

function SketchBank() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 48 L60 22 L100 48" stroke="#196482" strokeWidth="2.6" />
        <path d="M28 48 L28 90 M46 48 L46 90 M74 48 L74 90 M92 48 L92 90" stroke="#39ACE0" strokeWidth="2.4" />
        <path d="M20 94 L100 94" stroke="#113F54" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

function SketchBook() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 30 C38 24 52 26 60 32 C68 26 82 24 98 30 L98 90 C82 84 68 86 60 92 C52 86 38 84 22 90 Z" stroke="#196482" strokeWidth="2.4" />
        <path d="M60 32 L60 92" stroke="#39ACE0" strokeWidth="2.2" />
        <path d="M30 48 L50 46 M30 60 L50 58 M70 46 L90 48 M70 58 L90 60" stroke="#39ACE0" strokeWidth="2" />
      </g>
    </svg>
  );
}

function SketchPulse() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 62 C28 30 50 24 60 42 C70 24 92 30 104 62" stroke="#196482" strokeWidth="2.4" />
        <path d="M24 70 L42 70 L50 52 L60 86 L70 58 L78 70 L96 70" stroke="#39ACE0" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

function SketchTruck() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="16" y="40" width="60" height="40" rx="4" stroke="#196482" strokeWidth="2.4" />
        <path d="M76 52 L98 52 L104 66 L104 80 L76 80" stroke="#39ACE0" strokeWidth="2.4" />
        <circle cx="34" cy="86" r="7" stroke="#113F54" strokeWidth="2.4" />
        <circle cx="88" cy="86" r="7" stroke="#113F54" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

function SketchSignal() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 96 L60 70" stroke="#113F54" strokeWidth="2.6" />
        <circle cx="60" cy="60" r="6" stroke="#196482" strokeWidth="2.4" />
        <path d="M40 40 A28 28 0 0 1 80 40" stroke="#39ACE0" strokeWidth="2.4" />
        <path d="M28 28 A44 44 0 0 1 92 28" stroke="#196482" strokeWidth="2.2" />
        <path d="M16 16 A62 62 0 0 1 104 16" stroke="#39ACE0" strokeWidth="2" />
      </g>
    </svg>
  );
}

function SketchPillar() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 34 L98 34" stroke="#196482" strokeWidth="2.6" />
        <path d="M30 34 L36 90 M54 34 L56 90 M66 34 L64 90 M90 34 L84 90" stroke="#39ACE0" strokeWidth="2.4" />
        <path d="M20 94 L100 94" stroke="#113F54" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

function SketchCart() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 34 L32 34 L42 76 L90 76 L100 46 L36 46" stroke="#196482" strokeWidth="2.4" />
        <circle cx="48" cy="92" r="6" stroke="#113F54" strokeWidth="2.4" />
        <circle cx="82" cy="92" r="6" stroke="#113F54" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

/* ---------- Tech stack sketches ---------- */

function SketchAtom() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="60" cy="60" r="7" stroke="#196482" strokeWidth="2.4" />
        <ellipse cx="60" cy="60" rx="42" ry="18" stroke="#39ACE0" strokeWidth="2.2" />
        <ellipse cx="60" cy="60" rx="42" ry="18" transform="rotate(60 60 60)" stroke="#39ACE0" strokeWidth="2.2" />
        <ellipse cx="60" cy="60" rx="42" ry="18" transform="rotate(-60 60 60)" stroke="#39ACE0" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

function SketchHex() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 16 L98 38 L98 82 L60 104 L22 82 L22 38 Z" stroke="#196482" strokeWidth="2.4" />
        <path d="M48 48 L72 48 M48 72 L72 72" stroke="#39ACE0" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

function SketchElephant() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 68 C24 42 42 28 62 28 C84 28 100 44 100 66 L100 88" stroke="#196482" strokeWidth="2.4" />
        <path d="M24 68 C20 80 26 92 40 92 L44 78" stroke="#196482" strokeWidth="2.4" />
        <path d="M44 62 L56 62 M72 62 L84 62" stroke="#39ACE0" strokeWidth="2.2" />
        <path d="M60 44 C62 52 64 56 64 64" stroke="#39ACE0" strokeWidth="2" />
      </g>
    </svg>
  );
}

function SketchCloud() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M34 82 C18 82 18 60 34 60 C34 42 60 36 68 52 C86 44 104 58 96 74 C104 80 98 82 90 82 Z" stroke="#196482" strokeWidth="2.4" />
        <path d="M46 88 L46 100 M60 88 L60 100 M74 88 L74 100" stroke="#39ACE0" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

function SketchWhale() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 62 C26 42 52 36 72 46 C88 54 94 66 102 58 L102 72 C90 80 80 84 64 84 C42 84 20 80 22 62 Z" stroke="#196482" strokeWidth="2.4" />
        <path d="M60 60 L70 60" stroke="#39ACE0" strokeWidth="2.2" />
        <path d="M46 88 C58 94 74 94 84 88" stroke="#39ACE0" strokeWidth="2" />
      </g>
    </svg>
  );
}

function SketchHelm() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="60" cy="60" r="14" stroke="#196482" strokeWidth="2.4" />
        <path d="M60 24 L60 46 M60 74 L60 96 M24 60 L46 60 M74 60 L96 60 M34 34 L50 50 M70 70 L86 86 M86 34 L70 50 M50 70 L34 86" stroke="#39ACE0" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

function SketchPen() {
  return (
    <svg viewBox="0 0 120 120" className="h-9 w-9" aria-hidden="true" filter="url(#about-sketch-wobble)">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 92 L34 74 L82 26 L94 38 L46 86 Z" stroke="#196482" strokeWidth="2.4" />
        <path d="M74 34 L86 46" stroke="#39ACE0" strokeWidth="2.2" />
        <path d="M28 92 L38 82" stroke="#113F54" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

export default function About() {
  return (
    <main className="relative z-10 bg-[#f5f5f7] text-[#1d1d1f]">
      <SketchFilters />

      {/* HERO — split composition: navy copy side + photo side with eased fade */}
      <section className="relative isolate overflow-hidden bg-[#0B3448] text-white lg:h-[92svh] lg:min-h-[680px]">
        {/* Copy */}
        <div className="relative z-10 flex flex-col justify-center px-4 pb-14 pt-32 sm:px-8 lg:h-full lg:w-[46%] lg:pb-20 lg:pl-[max(3rem,calc((100vw_-_1240px)/2_+_3rem))] lg:pr-8 lg:pt-36">
          <h1 className="text-balance text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white">
            We build the technology that{" "}
            <span className="block text-[#39ACE0]">world systems run on.</span>
          </h1>

          <p className="mt-7 max-w-[480px] text-[16px] leading-relaxed text-white/80 sm:text-[18px]">
            From education to health, finance to logistics, we build software
            that companies thrive on and infrastructure that empowers ambitious
            businesses everywhere.
          </p>

          <div className="mt-9">
            <Link
              to="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-[13px] font-semibold text-[#0B3448] transition-transform duration-300 hover:scale-105"
            >
              Start a project
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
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
        </div>

        {/* Photo */}
        <div className="relative aspect-[4/3] lg:absolute lg:inset-y-0 lg:left-[36%] lg:right-0 lg:aspect-auto">
          <img
            src={aboutHero}
            alt="Lider Technologies workspace in Accra, Ghana"
            className="absolute inset-0 size-full object-cover object-left"
          />

          {/* Brand tint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0B3448]/20"
          />

          {/* Phones: photo melts into the copy above it */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 lg:hidden"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #0B3448 0%, rgba(11,52,72,0.7) 14%, rgba(11,52,72,0.25) 34%, rgba(11,52,72,0) 55%)",
            }}
          />

          {/* Desktop: long eased fade from solid navy into the photo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0B3448 0%, rgba(11,52,72,0.96) 6%, rgba(11,52,72,0.86) 14%, rgba(11,52,72,0.68) 24%, rgba(11,52,72,0.46) 34%, rgba(11,52,72,0.26) 45%, rgba(11,52,72,0.1) 58%, rgba(11,52,72,0) 72%)",
            }}
          />

          {/* Grounds the bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/3 lg:block"
            style={{
              backgroundImage:
                "linear-gradient(0deg, rgba(11,52,72,0.55) 0%, rgba(11,52,72,0) 100%)",
            }}
          />
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-12">
        {/* WHO WE ARE */}
        <section className="grid gap-12 pb-24 pt-20 sm:pt-28 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <h2 className="max-w-[620px] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#1d1d1f]">
              Driving digital transformation with passion and expertise.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-[#86868b]">
              <p>
                Lider Technologies Ltd is a technology solutions and product
                development company dedicated to helping organizations embrace
                digital transformation through practical, scalable, and
                user-centered innovation. As part of OakHill Capital Holdings, we
                combine technical expertise with business insight to deliver
                solutions that create measurable value.
              </p>
              <p>
                Since our origins in 2018, we have evolved into a focused
                technology firm serving clients across multiple industries. From
                custom software and enterprise platforms to infrastructure and
                automation solutions, we design systems that improve operational
                efficiency, enhance service delivery, and support sustainable
                growth.
              </p>
            </div>
          </div>

          <aside className="rounded-[2rem] bg-[#196482] p-6 text-white sm:p-8">
            <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em] text-white">
              At a glance
            </h3>
            <ul className="mt-5 divide-y divide-white/15">
              {FACTS.map((fact, i) => {
                const Icon = FACT_ICONS[i % FACT_ICONS.length];
                return (
                  <li key={fact.label} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                    <div className="shrink-0">
                      <Icon />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[14px] font-normal text-[#BCE3F4]">
                        {fact.label}
                      </p>
                      <p className="mt-0.5 text-[16px] font-semibold text-white">
                        {fact.value}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </aside>
        </section>

        {/* INSIDE LIDER — both images wired in */}
        <section className="border-t border-[#e5e5ea] py-24">
          <h2 className="max-w-[720px] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#1d1d1f]">
            Inside Lider.
          </h2>
          <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-[#86868b]">
            Together we build tomorrow — from our workspace in Accra to the
            systems our clients run in production every day.
          </p>

          <div className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-2">
            {/* Slot 1 — product composite */}
            <figure className="overflow-hidden rounded-[2rem] bg-white">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#113F54]">
                <img
                  src={aboutProducts}
                  alt="Lider products running in production"
                  loading="lazy"
                  className="size-full object-cover object-center"
                />
              </div>
              <figcaption className="px-5 py-4">
                <p className="text-[14px] font-semibold text-[#1d1d1f]">
                  Live systems, running daily.
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#86868b]">
                  Washlab, Tali, Grid, and Porta running in production for banks,
                  institutions, and operators.
                </p>
              </figcaption>
            </figure>

            {/* Slot 2 — workspace + team at work */}
            <figure className="overflow-hidden rounded-[2rem] bg-white">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#113F54]">
                <img
                  src={aboutInside}
                  alt="Lider Labs Center, Accra — engineers working together"
                  loading="lazy"
                  className="size-full object-cover object-center"
                />
              </div>
              <figcaption className="px-5 py-4">
                <p className="text-[14px] font-semibold text-[#1d1d1f]">
                  Inside Lider Labs Center.
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#86868b]">
                  Architects, engineers, and product people working side by side
                  in Accra.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* WHAT WE DO */}
        <section className="border-t border-[#e5e5ea] py-24">
          <h2 className="max-w-[760px] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#1d1d1f]">
            We build custom software, enterprise platforms, and the
            infrastructure underneath them.
          </h2>
          <p className="mt-6 max-w-[680px] text-[15px] leading-7 text-[#86868b]">
            Banks, institutions, and operators hire us to ship the systems they
            can&apos;t afford to get wrong: ERP and workflow engines,
            multi-tenant web platforms, secure infrastructure, and the physical
            and network systems those platforms live on.
          </p>
        </section>
      </div>

      {/* WHAT SETS US APART — full-bleed deep navy band */}
      <section className="relative my-6 overflow-hidden bg-[#0B3448] py-24 text-white">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-12">
          <h2 className="max-w-[620px] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
            What sets us apart
          </h2>

          <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
            {SETS_US_APART.map(({ title, body, Sketch }) => (
              <div key={title} className="flex items-start gap-5">
                <div className="shrink-0">
                  <Sketch />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em] text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#BCE3F4]/85">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-12">
        {/* INDUSTRIES + TECHNOLOGY */}
        <section className="grid gap-16 py-24 lg:grid-cols-2">
          <div>
            <h2 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
              Industries we serve
            </h2>
            <p className="mt-4 max-w-[420px] text-[14px] leading-relaxed text-[#86868b]">
              We work with teams building critical systems where reliability
              matters most.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-2">
              {INDUSTRIES.map(({ label, Sketch }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="text-[#1092bf]">
                    <Sketch />
                  </span>
                  <span className="text-[14px] font-medium text-[#1d1d1f]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
              Technology we work with
            </h2>
            <p className="mt-4 max-w-[420px] text-[14px] leading-relaxed text-[#86868b]">
              A pragmatic stack chosen per project, not by trend. These are the
              tools that show up most often in our work.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-2">
              {TECH_STACK.map(({ label, Sketch }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="text-[#1092bf]">
                    <Sketch />
                  </span>
                  <span className="text-[14px] font-medium text-[#1d1d1f]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* TRUSTED ECOSYSTEM */}
        <section className="border-t border-[#e5e5ea] py-24">
          <div>
            <h2 className="max-w-[680px] text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#1d1d1f]">
              Trusted by leading businesses in Ghana &amp; beyond.
            </h2>
            <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-[#86868b]">
              Powering the mission-critical backbones of industry titans and
              institutions.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 items-center gap-x-10 gap-y-12 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.name}
                className="flex h-24 items-center justify-center transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  loading="lazy"
                  className="max-h-16 w-auto max-w-[85%] object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Invisible anchors */}
        <span id="principles" className="block scroll-mt-28" aria-hidden="true" />
        <span id="team" className="block scroll-mt-28" aria-hidden="true" />

        {/* CAREERS */}
        <section
          id="careers"
          className="my-24 scroll-mt-28 rounded-[2rem] bg-[#196482] p-8 text-white sm:p-12 lg:p-16"
        >
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-[680px]">
              <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
                Build the future with us.
              </h2>
              <p className="mt-4 max-w-[600px] text-[15px] leading-relaxed text-[#BCE3F4]">
                We are always looking for visionary engineers, system architects,
                and designers to build transformative digital infrastructure
                across the continent and beyond.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-[13px] font-semibold text-[#0B3448] transition-transform duration-300 hover:scale-105"
              >
                View open roles
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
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
          </div>
        </section>
      </div>
    </main>
  );
}