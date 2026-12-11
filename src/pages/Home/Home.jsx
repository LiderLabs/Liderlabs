import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { gsap, useGSAP } from "../../lib/gsap";
import { useExperience } from "../../context/ExperienceContext";
import {
  ABOUT_CAPABILITIES,
  CLIENT_LOGOS,
  CONTACT_INFO,
  CONTACT_STATS,
  DIGITAL_SOLUTIONS,
  ENGINEERING_PRINCIPLES,
  ENTERPRISE_SERVICES,
  METRICS,
  PROCESS_STORY,
  PROVEN_SYSTEMS,
  TEAM,
  TESTIMONIALS,
} from "../../data/liderData";
import FoldingShowcase from "./FoldingShowcase";
import MoonRealmDome from "./MoonRealmDome";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (v) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};

const INTRO_TEXT_DELAY_MS = 180;
let heroIntroPlayed = false;

export default function Home() {
  const mainRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroActionsRef = useRef(null);
  const statementSectionRef = useRef(null);
  const showcaseRootRef = useRef(null);
  const liquidRef = useRef({ v: 0 });
  const { setActiveRealmIndex, setActiveWorkIndex, isEntered } = useExperience();

  const [glStatus, setGlStatus] = useState("init");
  const glReady = glStatus === "ready";

  const [introRevealed, setIntroRevealed] = useState(
    () =>
      heroIntroPlayed ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  );

  useEffect(() => {
    setActiveRealmIndex(0);
  }, [setActiveRealmIndex]);

  useEffect(() => {
    if (!isEntered || introRevealed) return;
    const timer = setTimeout(() => setIntroRevealed(true), INTRO_TEXT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isEntered, introRevealed]);

  useEffect(() => {
    if (introRevealed) heroIntroPlayed = true;
  }, [introRevealed]);

  // Direct-DOM scroll choreography for Part 1 (0 React re-renders during scroll = silky smooth video)
  useEffect(() => {
    let rafId = 0;

    const syncIntro = () => {
      const vh = Math.max(window.innerHeight, 1);
      // Part 1 stays sticky across 1.9 * vh while Part 2 (-mt-[100dvh]) pulls up from 0.9 * vh -> 1.9 * vh
      const rawT = clamp01(window.scrollY / (vh * 1.9));

      // 1. Hero fades out cleanly across rawT = 0.04 -> 0.28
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

      // 2. Scene 2 ("African systems run on.") shines over full-screen bento-server.mp4,
      // then fades smoothly right as the rising Moon Dome sweeps past center screen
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

  // Unified Unseen-style 3D scroll choreography across all curated page sections
  // (plus DOM fallback for Proven Systems when WebGL FoldingShowcase isn't active)
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const targets = [
        ...(glReady ? [] : gsap.utils.toArray("[data-showcase-item]")),
        ...gsap.utils.toArray("[data-scroll-card]"),
      ];

      targets.forEach((item, idx) => {
        const alt = idx % 2 === 0 ? -1 : 1;
        const isLarge =
          item.hasAttribute("data-showcase-item") || item.hasAttribute("data-scroll-large");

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
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateZ: 0,
            autoAlpha: 1,
            ease: "power2.out",
            duration: 0.36,
          }
        )
          .to(item, {
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateZ: 0,
            autoAlpha: 1,
            duration: 0.28,
          })
          .to(item, {
            y: isLarge ? -32 : -24,
            scale: 0.95,
            rotateX: isLarge ? -5.5 : -4,
            rotateZ: -alt * (isLarge ? 1.1 : 0.8),
            autoAlpha: 0.38,
            ease: "power2.in",
            duration: 0.36,
          });

        const media = item.querySelector("[data-gl-media], [data-scroll-media]");
        if (media) {
          gsap.fromTo(
            media,
            { yPercent: -5, scale: 1.16 },
            {
              yPercent: 5,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    },
    { scope: mainRef, dependencies: [glReady], revertOnUpdate: true }
  );

  const scrollToWorks = () => {
    document
      .getElementById("water-works")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroReveal = introRevealed
    ? "visible translate-y-0 opacity-100"
    : "invisible translate-y-3 opacity-0";

  return (
    <main ref={mainRef} className="relative">
      {/* PART 1: 290vh Sticky 3D Homepage Intro (pinned while Moon Dome pulls up over it) */}
      <div className="pointer-events-none relative z-0 h-[290vh]">
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {/* SCENE 1: HERO */}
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
                <p
                  className={`mx-auto mt-4 max-w-[590px] text-[14px] leading-relaxed text-white/75 transition-all duration-700 sm:mt-6 sm:text-[18px] min-[900px]:mx-0 ${heroReveal}`}
                >
                  Lider Technologies builds custom software, enterprise platforms, and digital
                  infrastructure for the world&apos;s most ambitious companies.
                </p>
                <div
                  className={`mt-5 flex items-center justify-center gap-3 transition-all duration-700 sm:mt-9 sm:gap-4 min-[900px]:justify-start ${heroReveal}`}
                >
                  <Link
                    to="/contact/sales"
                    className="inline-flex h-11 w-full max-w-[230px] items-center justify-center whitespace-nowrap rounded-full bg-white px-3 text-[13px] font-semibold text-[#050811] transition-transform duration-300 hover:scale-105 sm:h-12 sm:w-auto sm:px-8"
                  >
                    Start a Project
                  </Link>
                  <button
                    type="button"
                    onClick={scrollToWorks}
                    className="inline-flex h-11 w-full max-w-[230px] items-center justify-center whitespace-nowrap rounded-full border border-white/20 bg-[#050811]/60 px-3 text-[13px] font-medium text-white backdrop-blur-md transition-colors hover:border-[#1092bf] sm:h-12 sm:w-auto sm:px-8"
                  >
                    View Proven Systems
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-4 hidden flex-col items-center gap-2 text-white/45 [@media(min-height:760px)]:flex min-[900px]:flex">
              <span className="text-[10px] font-medium uppercase tracking-[0.22em]">Scroll</span>
              <div className="h-6 w-[1px] bg-gradient-to-b from-white/50 to-transparent sm:h-7" />
            </div>
          </section>

          {/* SCENE 2: STATEMENT + KEEP-SCROLLING TRANSITION */}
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

      {/* PART 2: MOON REALM DOME (pulls up by scroll over Part 1 & houses the entire cards showcase) */}
      <section
        id="water-works"
        ref={showcaseRootRef}
        className="relative z-10 -mt-[100dvh] overflow-x-clip bg-transparent text-white"
      >
        {/* Sticky Moon Realm Video Dome: curves as it pulls up, opens full-bleed across all cards */}
        <MoonRealmDome sectionRef={showcaseRootRef} />

        {/* Subtle grain overlay */}
        <div className="cinema-grain pointer-events-none absolute inset-0 z-[1] opacity-20" />

        {/* Cards content starts cleanly inside the rising dome */}
        <div className="relative z-10 -mt-[70dvh] px-4 pb-32 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1160px]">
            {/* ================================================================
                1. CLIENTS / PROVEN SYSTEMS (WebGL FoldingShowcase)
                ================================================================ */}
            <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7dd3fc]">
                  Systems / Proven Works
                </p>
                <h2 className="mt-3 max-w-[740px] text-[clamp(2.1rem,4.6vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">
                  Real products built for everyday scale.
                </h2>
              </div>
              <p className="max-w-[360px] text-[13px] leading-6 text-[#cbd5e1] sm:text-[14px]">
                Scroll through each flagship system below. Click any showcase to open it on the
                Clients page.
              </p>
            </div>

            <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32 lg:space-y-40">
              {PROVEN_SYSTEMS.map((project, idx) => (
                <Link
                  key={project.id}
                  data-showcase-item
                  to={`/clients#${project.id}`}
                  onClick={() => setActiveWorkIndex(idx)}
                  className="group block will-change-transform"
                >
                  <div
                    data-gl-card
                    className={
                      glReady ? "opacity-0 transition-opacity duration-300" : "opacity-100"
                    }
                  >
                    <div className="mb-5 flex flex-col justify-between gap-4 sm:mb-7 sm:flex-row sm:items-end">
                      <div>
                        <p
                          data-gl-text
                          data-gl-color="#7dd3fc"
                          className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]"
                        >
                          {String(idx + 1).padStart(2, "0")} /{" "}
                          {String(PROVEN_SYSTEMS.length).padStart(2, "0")} · {project.category}
                        </p>
                        <h3
                          data-gl-text
                          data-gl-color="#ffffff"
                          className="mt-2 text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-none tracking-[-0.03em] text-white transition-colors duration-300 group-hover:text-[#7dd3fc]"
                        >
                          {project.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-4">
                        <span
                          data-gl-text
                          data-gl-pill
                          data-gl-color="#bae6fd"
                          className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#bae6fd]"
                        >
                          {project.status}
                        </span>
                        <span
                          data-gl-text
                          data-gl-color="#ffffff"
                          className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:translate-x-1.5"
                        >
                          Explore →
                        </span>
                      </div>
                    </div>

                    <div
                      data-gl-frame
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#060d15] shadow-[0_32px_90px_rgba(2,12,18,0.55)]"
                    >
                      {project.video ? (
                        <video
                          data-gl-media
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="size-full object-cover will-change-transform"
                        >
                          <source src={project.video} type="video/mp4" />
                        </video>
                      ) : (
                        <img
                          data-gl-media
                          src={project.image}
                          alt={project.name}
                          loading="lazy"
                          className="size-full object-cover object-top will-change-transform"
                        />
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#38bdf8]/10 via-transparent to-white/5 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050b12]/75 via-[#050b12]/20 to-transparent" />
                    </div>

                    <p
                      data-gl-text
                      data-gl-wrap
                      data-gl-color="#cbd5e1"
                      className="mt-5 max-w-[680px] text-[14px] leading-relaxed text-[#cbd5e1] sm:mt-6 sm:text-[16px]"
                    >
                      {project.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* ================================================================
                2. SERVICES / DIGITAL SOLUTIONS & ENTERPRISE SYSTEMS (/services)
                ================================================================ */}
            <div className="mt-32 border-t border-white/15 pt-20 sm:mt-40 sm:pt-28">
              <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7dd3fc]">
                    Services / Capabilities
                  </p>
                  <h2 className="mt-3 max-w-[740px] text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white">
                    Software &amp; infrastructure engineered end to end.
                  </h2>
                </div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.18em] text-[#7dd3fc] transition-transform duration-300 hover:translate-x-1 lg:self-auto"
                >
                  All Services →
                </Link>
              </div>

              {/* Digital Craftsmanship Cards (links to /services#<sol.id>) */}
              <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
                {DIGITAL_SOLUTIONS.map((sol, idx) => (
                  <Link
                    key={sol.id}
                    data-scroll-card
                    data-scroll-large
                    to={`/services#${sol.id}`}
                    className="group block rounded-3xl border border-white/15 bg-[#060d15]/82 p-5 transition-colors duration-300 hover:border-[#38bdf8]/50 sm:p-6 will-change-transform"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                        {String(idx + 1).padStart(2, "0")} /{" "}
                        {String(DIGITAL_SOLUTIONS.length).padStart(2, "0")} · Solution
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#7dd3fc]">
                        Explore →
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#040910]">
                      <img
                        data-scroll-media
                        src={sol.image}
                        alt={sol.title}
                        loading="lazy"
                        className="size-full object-cover will-change-transform"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050b12]/70 via-transparent to-transparent" />
                    </div>

                    <h3 className="mt-5 text-[1.45rem] font-semibold tracking-[-0.025em] text-white transition-colors group-hover:text-[#7dd3fc]">
                      {sol.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#cbd5e1]">
                      {sol.description}
                    </p>
                  </Link>
                ))}
              </div>

              {/* Enterprise Disciplines (links to /services#<service.id>) */}
              <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {ENTERPRISE_SERVICES.map((service, idx) => (
                  <Link
                    key={service.id}
                    data-scroll-card
                    to={`/services#${service.id}`}
                    className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-[#060d15]/84 p-6 transition-colors duration-300 hover:border-white/35 will-change-transform"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="text-[10px] font-semibold uppercase tracking-[0.22em]"
                          style={{ color: service.accent }}
                        >
                          {String(idx + 1).padStart(2, "0")} · {service.category}
                        </span>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: service.accent }}
                        />
                      </div>
                      <h3 className="mt-4 text-[1.25rem] font-semibold tracking-[-0.02em] text-white transition-colors group-hover:text-[#7dd3fc]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#cbd5e1]">
                        {service.description}
                      </p>
                      <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[12.5px] text-white/75">
                        {service.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: service.accent }}
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80 group-hover:text-[#7dd3fc]">
                      <span>Inspect Discipline</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* ================================================================
                3. PROCESS & ENGINEERING CULTURE (From /services & /about)
                ================================================================ */}
            <div className="mt-32 border-t border-white/15 pt-20 sm:mt-40 sm:pt-28">
              <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7dd3fc]">
                    Engineering &amp; Culture / About
                  </p>
                  <h2 className="mt-3 max-w-[760px] text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white">
                    Built with accountability, resilience, and scale in mind.
                  </h2>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.18em] text-[#7dd3fc] transition-transform duration-300 hover:translate-x-1 lg:self-auto"
                >
                  About Lider →
                </Link>
              </div>

              {/* Key Metrics Strip (links to /clients#metrics) */}
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                {METRICS.map((metric) => (
                  <Link
                    key={metric.label}
                    data-scroll-card
                    to="/clients#metrics"
                    className="group rounded-2xl border border-white/15 bg-[#060d15]/78 p-6 transition-colors hover:border-[#38bdf8]/45 will-change-transform"
                  >
                    <p className="text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-none tracking-[-0.03em] text-white group-hover:text-[#7dd3fc]">
                      {metric.value}
                    </p>
                    <p className="mt-2.5 text-[12px] font-medium uppercase tracking-[0.16em] text-[#cbd5e1]">
                      {metric.label}
                    </p>
                  </Link>
                ))}
              </div>

              {/* 3-Step Delivery Process (links to /services#process) */}
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {PROCESS_STORY.map((step, idx) => (
                  <Link
                    key={step.id}
                    data-scroll-card
                    to="/services#process"
                    className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-[#060d15]/84 p-7 transition-colors hover:border-[#38bdf8]/50 will-change-transform"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                        Phase {String(idx + 1).padStart(2, "0")} · {step.subtitle}
                      </p>
                      <h3 className="mt-3 text-[1.35rem] font-semibold leading-snug tracking-[-0.02em] text-white group-hover:text-[#7dd3fc]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#cbd5e1]">
                        {step.description}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] font-medium text-white/70">
                      <span>{step.footer}</span>
                      <span className="font-semibold text-[#7dd3fc] transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Engineering Principles (links to /about#principles) */}
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {ENGINEERING_PRINCIPLES.map((principle, idx) => (
                  <Link
                    key={principle.title}
                    data-scroll-card
                    to="/about#principles"
                    className="group rounded-3xl border border-white/15 bg-[#060d15]/80 p-6 transition-colors hover:border-[#38bdf8]/45 sm:p-7 will-change-transform"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                        Principle {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-xs font-semibold text-white/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#7dd3fc]">
                        About →
                      </span>
                    </div>
                    <h3 className="mt-3 text-[1.25rem] font-semibold tracking-[-0.02em] text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#cbd5e1]">
                      {principle.description}
                    </p>
                  </Link>
                ))}
              </div>

              {/* Standout Capabilities (links to /about#capabilities) */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ABOUT_CAPABILITIES.slice(0, 3).map((cap) => (
                  <Link
                    key={cap.title}
                    data-scroll-card
                    to="/about#capabilities"
                    className="group rounded-2xl border border-white/12 bg-[#060d15]/78 p-5 transition-colors hover:border-white/30 will-change-transform"
                  >
                    <p className="text-[14px] font-semibold text-white group-hover:text-[#7dd3fc]">
                      {cap.title}
                    </p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#cbd5e1]">
                      {cap.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* ================================================================
                4. PARTNERS, TESTIMONIALS & LEADERSHIP (/clients & /about)
                ================================================================ */}
            <div className="mt-32 border-t border-white/15 pt-20 sm:mt-40 sm:pt-28">
              <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7dd3fc]">
                    Partners &amp; Leadership
                  </p>
                  <h2 className="mt-3 max-w-[740px] text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white">
                    Trusted by banks, institutions, and high-growth operators.
                  </h2>
                </div>
                <Link
                  to="/clients#testimonials"
                  className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.18em] text-[#7dd3fc] transition-transform duration-300 hover:translate-x-1 lg:self-auto"
                >
                  Partner Voices →
                </Link>
              </div>

              {/* Client Logos (links to /clients#partners) */}
              <Link
                data-scroll-card
                to="/clients#partners"
                className="group grid grid-cols-2 items-center gap-6 rounded-3xl border border-white/15 bg-[#060d15]/78 p-6 transition-colors hover:border-[#38bdf8]/45 sm:grid-cols-4 lg:grid-cols-7 will-change-transform"
              >
                {CLIENT_LOGOS.map((client) => (
                  <div
                    key={client.name}
                    className="flex h-12 items-center justify-center opacity-75 transition-opacity group-hover:opacity-100"
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      className="max-h-9 w-auto object-contain brightness-0 invert"
                    />
                  </div>
                ))}
              </Link>

              {/* Testimonials (links to /clients#testimonials) */}
              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {TESTIMONIALS.map((item) => (
                  <Link
                    key={item.name}
                    data-scroll-card
                    to="/clients#testimonials"
                    className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-[#060d15]/84 p-6 transition-colors hover:border-[#38bdf8]/45 will-change-transform"
                  >
                    <p className="text-[13.5px] leading-relaxed text-[#e2e8f0]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#38bdf8]/40 bg-[#1092bf]/20 text-xs font-semibold text-[#7dd3fc]">
                          {item.initials}
                        </span>
                        <div>
                          <p className="text-[13px] font-semibold text-white">{item.name}</p>
                          <p className="text-[11px] text-white/60">{item.role}</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#7dd3fc] transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Leadership Team Preview (links to /about#team) */}
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {TEAM.map((member) => (
                  <Link
                    key={member.name}
                    data-scroll-card
                    to="/about#team"
                    className="group overflow-hidden rounded-3xl border border-white/15 bg-[#060d15]/84 transition-colors hover:border-[#38bdf8]/50 will-change-transform"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#040910]">
                      <img
                        data-scroll-media
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="size-full object-cover object-top will-change-transform"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060d15] via-transparent to-transparent" />
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7dd3fc]">
                        {member.role}
                      </p>
                      <h3 className="mt-1.5 text-[1.05rem] font-semibold text-white group-hover:text-[#7dd3fc]">
                        {member.name}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-[#cbd5e1]">
                        {member.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* ================================================================
                5. CONTACT & HUB (/contact & /contact/sales)
                ================================================================ */}
            <div className="mt-32 border-t border-white/15 pt-20 sm:mt-40 sm:pt-24">
              <div
                data-scroll-card
                data-scroll-large
                className="rounded-3xl border border-white/20 bg-gradient-to-br from-[#0b1824]/92 via-[#07111a]/95 to-[#050811] p-8 shadow-[0_32px_90px_rgba(2,12,18,0.6)] sm:p-12 will-change-transform"
              >
                <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7dd3fc]">
                      Start a Project · {CONTACT_INFO.nda}
                    </p>
                    <h2 className="mt-3 max-w-[660px] text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
                      Ready to architect your next mission-critical system?
                    </h2>
                    <p className="mt-4 max-w-[560px] text-[14px] leading-relaxed text-[#cbd5e1]">
                      {CONTACT_INFO.address} · {CONTACT_INFO.hours} · {CONTACT_INFO.responseTime}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5">
                    {CONTACT_STATS.map((stat) => (
                      <div key={stat.label}>
                        <p className="text-[1.4rem] font-semibold text-white">{stat.value}</p>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                    <Link
                      to="/contact/sales"
                      className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-[13px] font-semibold text-[#050811] transition-transform duration-300 hover:scale-105"
                    >
                      Contact Sales →
                    </Link>
                    <Link
                      to="/contact#hub"
                      className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 text-[13px] font-medium text-white transition-colors hover:border-[#7dd3fc]"
                    >
                      Accra Hub &amp; FAQ
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade into Footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 h-28 bg-gradient-to-b from-transparent to-[#050811]"
        />

        {/* WebGL cylindrical page-fold layer synced to DOM rects */}
        <FoldingShowcase
          rootRef={showcaseRootRef}
          projects={PROVEN_SYSTEMS}
          liquid={liquidRef.current}
          onStatus={setGlStatus}
        />
      </section>
    </main>
  );
}