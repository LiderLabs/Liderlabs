import { useEffect, useMemo, useRef, useState } from "react";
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

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (v) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};

const INTRO_TEXT_DELAY_MS = 180;
let heroIntroPlayed = false;

// Fine solid-color rising dome (#0b2230) that pulls up curved by scroll and opens full-bleed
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
            `M 0 ${edgeY.toFixed(4)} Q 0.5 ${ctrlY.toFixed(4)} 1 ${edgeY.toFixed(
              4
            )} L 1 1 L 0 1 Z`
          );
          if (rimEl) {
            rimEl.style.opacity = (1 - flatten).toFixed(3);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [sectionRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 z-0 h-[100dvh] w-full overflow-hidden"
    >
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="lider-solid-dome-clip" clipPathUnits="objectBoundingBox">
            <path
              ref={pathRef}
              d="M 0 0.1500 Q 0.5 -0.0550 1 0.1500 L 1 1 L 0 1 Z"
            />
          </clipPath>
        </defs>
      </svg>

      <div
        style={{
          clipPath: "url(#lider-solid-dome-clip)",
          WebkitClipPath: "url(#lider-solid-dome-clip)",
        }}
        className="relative h-full w-full bg-[#0b2230]"
      >
        <div
          ref={rimRef}
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#38bdf8]/12 to-transparent"
        />
      </div>
    </div>
  );
}

// Resilient media preview with automatic image/video fallback + branded fallback state
function ProductMedia({ project, preferVideo = false, className = "" }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const canShowVideo = preferVideo && project.video && !videoFailed;
  const canShowImage = !canShowVideo && project.image && !imageFailed;
  const canFallbackVideo = !preferVideo && !project.image && project.video && !videoFailed;

  if (canShowVideo || canFallbackVideo) {
    return (
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={project.image || undefined}
        onError={() => setVideoFailed(true)}
        className={className}
      >
        <source src={project.video} type="video/mp4" />
      </video>
    );
  }

  if (canShowImage) {
    return (
      <img
        src={project.image}
        alt={project.name}
        loading="lazy"
        onError={() => setImageFailed(true)}
        className={className}
      />
    );
  }

  // Branded geometric fallback if neither image nor video is available
  return (
    <div
      aria-hidden="true"
      className="flex size-full items-center justify-center bg-gradient-to-br from-[#0e2d3f] via-[#081a26] to-[#050e17] p-6"
    >
      <div className="text-center">
        <span className="inline-block rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
          {project.category}
        </span>
        <p className="mt-3 text-2xl font-semibold tracking-tight text-white/30">
          {project.name}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const mainRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroActionsRef = useRef(null);
  const statementSectionRef = useRef(null);
  const showcaseRootRef = useRef(null);
  const mosaicSectionRef = useRef(null);

  const { setActiveRealmIndex, setActiveWorkIndex, isEntered } = useExperience();

  const displaySystems = useMemo(
    () =>
      PROVEN_SYSTEMS.filter(
        (project) =>
          !`${project.id || ""} ${project.name || ""}`.toLowerCase().includes("styleo")
      ),
    []
  );

  const [mosaicFocused, setMosaicFocused] = useState(false);
  const [activeProductIdx, setActiveProductIdx] = useState(null);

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

  // Direct-DOM scroll choreography for Part 1 (0 React re-renders during scroll)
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

  // Scroll Choreography:
  // 1) Staggered Mosaic -> Horizontal Expanding Accordion for Proven Systems
  // 2) Reversible 3D scroll cards for Services, Culture, Partners & Contact
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setMosaicFocused(true);
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        if (!mosaicSectionRef.current) return;

        const mosaicTl = gsap.timeline({
          scrollTrigger: {
            trigger: mosaicSectionRef.current,
            start: "top 16%",
            end: "bottom 94%",
            scrub: 0.75,
            onUpdate: (self) => {
              const p = self.progress;
              setMosaicFocused((prev) => {
                const next = p >= 0.42;
                return prev === next ? prev : next;
              });
              if (p < 0.25) {
                setActiveProductIdx((prev) => (prev === null ? prev : null));
              }
            },
          },
        });

        mosaicTl
          .fromTo(
            "[data-mosaic-core]",
            { scale: 0.56, y: 0 },
            { scale: 1, y: 0, ease: "power2.inOut", duration: 0.68 },
            0
          )
          .to(
            "[data-mosaic-top]",
            {
              y: -115,
              scale: 0.76,
              autoAlpha: 0,
              stagger: 0.03,
              ease: "power2.in",
              duration: 0.52,
            },
            0
          )
          .to(
            "[data-mosaic-bottom]",
            {
              y: 115,
              scale: 0.76,
              autoAlpha: 0,
              stagger: 0.03,
              ease: "power2.in",
              duration: 0.52,
            },
            0
          )
          .to(
            "[data-mosaic-left]",
            {
              x: -160,
              scale: 0.74,
              autoAlpha: 0,
              stagger: 0.04,
              ease: "power2.in",
              duration: 0.52,
            },
            0
          )
          .to(
            "[data-mosaic-right]",
            {
              x: 160,
              scale: 0.74,
              autoAlpha: 0,
              stagger: 0.04,
              ease: "power2.in",
              duration: 0.52,
            },
            0
          )
          .to({}, { duration: 0.32 });
      });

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

        const media = item.querySelector("[data-scroll-media]");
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

      return () => mm.revert();
    },
    { scope: mainRef, revertOnUpdate: true }
  );

  const scrollToWorks = () => {
    document
      .getElementById("water-works")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroReveal = introRevealed
    ? "visible translate-y-0 opacity-100"
    : "invisible translate-y-3 opacity-0";

  const topMosaicLogos = CLIENT_LOGOS.slice(0, 4);
  const bottomMosaicLogos = CLIENT_LOGOS.slice(3, 7);
  const leftWingMetrics = METRICS.slice(0, 2);
  const rightWingMetrics = METRICS.slice(2, 4);

  return (
    <main ref={mainRef} className="relative">
      {/* PART 1: 290vh Sticky 3D Homepage Intro */}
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

          {/* SCENE 2: STATEMENT */}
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

      {/* PART 2: SOLID #0b2230 RISING DOME + ALL CARDS SHOWCASE */}
      <section
        id="water-works"
        ref={showcaseRootRef}
        className="relative z-10 -mt-[100dvh] overflow-x-clip bg-transparent text-white"
      >
        <SolidDomeBackdrop sectionRef={showcaseRootRef} />

        <div className="relative z-10 -mt-[70dvh] px-4 pb-32 pt-10 sm:px-8 md:pt-0 lg:px-12">
          <div className="mx-auto max-w-[1200px]">
            {/* ================================================================
                1. CLIENTS / PROVEN SYSTEMS (Mosaic Collapse -> Expanding Accordion)
                ================================================================ */}
            <div ref={mosaicSectionRef} className="relative md:h-[210vh]">
              <div className="md:sticky md:top-0 md:flex md:h-[100dvh] md:flex-col md:justify-center md:pt-24">
                <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-5 lg:flex-row lg:items-end">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7dd3fc]">
                      Systems / Proven Works
                    </p>
                    <h2 className="mt-2 max-w-[740px] text-[clamp(1.85rem,3.6vw,3.1rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
                      Real products built for everyday scale.
                    </h2>
                  </div>
                  <p className="max-w-[360px] text-[13px] leading-6 text-[#cbd5e1] sm:text-[14px]">
                    {mosaicFocused
                      ? "Hover any system to expand its live preview. Click to explore on the Clients page."
                      : "Keep scrolling to isolate our flagship systems."}
                  </p>
                </div>

                {/* Desktop & Tablet Mosaic Collapse + Accordion */}
                <div className="relative mt-5 hidden h-[520px] w-full items-center justify-center md:flex lg:h-[570px]">
                  {/* Top Mosaic Row */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center gap-3">
                    {topMosaicLogos.map((client, i) => (
                      <div
                        key={client.name}
                        data-mosaic-top
                        className={[
                          "flex h-[84px] w-[165px] items-center justify-center rounded-2xl border border-white/15 bg-[#081924]/90 px-5 shadow-lg will-change-transform lg:h-[92px] lg:w-[200px]",
                          i % 2 === 1 ? "translate-y-2" : "",
                        ].join(" ")}
                      >
                        <img
                          src={client.logo}
                          alt={client.name}
                          loading="lazy"
                          className="max-h-7 w-auto object-contain opacity-70 brightness-0 invert"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Left Outer Wing */}
                  <div className="pointer-events-none absolute left-0 top-1/2 hidden w-[15%] max-w-[180px] -translate-y-1/2 flex-col gap-3 lg:flex">
                    {leftWingMetrics.map((m) => (
                      <div
                        key={m.label}
                        data-mosaic-left
                        className="flex h-[112px] flex-col justify-center rounded-2xl border border-white/15 bg-[#081924]/90 px-4 text-center shadow-lg will-change-transform"
                      >
                        <p className="text-xl font-semibold text-white/85">{m.value}</p>
                        <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#7dd3fc]/80">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Right Outer Wing */}
                  <div className="pointer-events-none absolute right-0 top-1/2 hidden w-[15%] max-w-[180px] -translate-y-1/2 flex-col gap-3 lg:flex">
                    {rightWingMetrics.map((m) => (
                      <div
                        key={m.label}
                        data-mosaic-right
                        className="flex h-[112px] flex-col justify-center rounded-2xl border border-white/15 bg-[#081924]/90 px-4 text-center shadow-lg will-change-transform"
                      >
                        <p className="text-xl font-semibold text-white/85">{m.value}</p>
                        <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#7dd3fc]/80">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Mosaic Row */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center gap-3">
                    {bottomMosaicLogos.map((client, i) => (
                      <div
                        key={client.name}
                        data-mosaic-bottom
                        className={[
                          "flex h-[84px] w-[165px] items-center justify-center rounded-2xl border border-white/15 bg-[#081924]/90 px-5 shadow-lg will-change-transform lg:h-[92px] lg:w-[200px]",
                          i % 2 === 0 ? "-translate-y-2" : "",
                        ].join(" ")}
                      >
                        <img
                          src={client.logo}
                          alt={client.name}
                          loading="lazy"
                          className="max-h-7 w-auto object-contain opacity-70 brightness-0 invert"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Center Product Accordion Row */}
                  <div
                    data-mosaic-core
                    className="relative z-10 flex h-[380px] w-full gap-3 will-change-transform lg:h-[430px] lg:gap-4"
                  >
                    {displaySystems.map((project, idx) => {
                      const originalIdx = PROVEN_SYSTEMS.findIndex((p) => p.id === project.id);
                      const isExpanded = mosaicFocused && activeProductIdx === idx;
                      const hasSelection = mosaicFocused && activeProductIdx !== null;
                      const isCollapsed = hasSelection && !isExpanded;

                      return (
                        <Link
                          key={project.id}
                          to={`/clients#${project.id}`}
                          onMouseEnter={() => {
                            if (!mosaicFocused) return;
                            setActiveProductIdx(idx);
                            setActiveWorkIndex(originalIdx >= 0 ? originalIdx : idx);
                          }}
                          onFocus={() => {
                            if (!mosaicFocused) return;
                            setActiveProductIdx(idx);
                            setActiveWorkIndex(originalIdx >= 0 ? originalIdx : idx);
                          }}
                          onClick={() =>
                            setActiveWorkIndex(originalIdx >= 0 ? originalIdx : idx)
                          }
                          className={[
                            "group relative flex min-w-0 overflow-hidden rounded-3xl border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            isExpanded
                              ? "flex-[5.2] border-[#bae6fd]/60 bg-gradient-to-br from-[#38bdf8] via-[#1092bf] to-[#0a3c5c] shadow-[0_30px_90px_rgba(16,146,191,0.35)]"
                              : isCollapsed
                              ? "flex-[0.85] border-white/15 bg-[#071620] hover:border-[#38bdf8]/50"
                              : "flex-1 border-white/18 bg-[#071620] shadow-[0_24px_60px_rgba(4,12,18,0.45)] hover:border-white/40",
                          ].join(" ")}
                        >
                          {/* Resting / Focused Tile State with Fallback Background Image */}
                          <div
                            className={[
                              "absolute inset-0 transition-all duration-500",
                              hasSelection
                                ? "pointer-events-none scale-95 opacity-0"
                                : "scale-100 opacity-100",
                            ].join(" ")}
                          >
                            <ProductMedia
                              project={project}
                              preferVideo={false}
                              className="size-full object-cover object-top opacity-40 transition-all duration-700 group-hover:scale-105 group-hover:opacity-55"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06141d] via-[#071823]/70 to-[#081d2b]/45" />

                            <div className="relative z-10 flex h-full flex-col items-center justify-center p-5 text-center">
                              <span className="rounded-full border border-[#38bdf8]/35 bg-[#071620]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-white lg:text-2xl">
                                {project.name}
                              </h3>
                              <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/75">
                                {project.category}
                              </p>
                            </div>
                          </div>

                          {/* Compressed Vertical Strip State */}
                          <div
                            className={[
                              "absolute inset-0 flex flex-col items-center justify-between py-6 transition-all duration-500",
                              isCollapsed
                                ? "opacity-100 delay-100"
                                : "pointer-events-none opacity-0",
                            ].join(" ")}
                          >
                            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#7dd3fc]">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span
                              style={{ writingMode: "vertical-rl" }}
                              className="rotate-180 whitespace-nowrap text-sm font-semibold tracking-wide text-white/85 transition-colors group-hover:text-white"
                            >
                              {project.name}
                            </span>
                            <span className="h-2 w-2 rounded-full bg-white/25 transition-colors group-hover:bg-[#38bdf8]" />
                          </div>

                          {/* Expanded Preview Showcase State */}
                          <div
                            className={[
                              "flex h-full w-full flex-col justify-between p-6 transition-all duration-500 lg:p-7",
                              isExpanded
                                ? "translate-y-0 opacity-100 delay-150"
                                : "pointer-events-none translate-y-4 opacity-0",
                            ].join(" ")}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2.5">
                                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e0f2fe]">
                                    {String(idx + 1).padStart(2, "0")} /{" "}
                                    {String(displaySystems.length).padStart(2, "0")} ·{" "}
                                    {project.category}
                                  </span>
                                  <span className="rounded-full border border-white/30 bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                                    {project.status}
                                  </span>
                                </div>
                                <h3 className="mt-2 truncate text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-0.03em] text-white">
                                  {project.name}
                                </h3>
                                <p className="mt-2 line-clamp-2 max-w-[560px] text-[13px] leading-relaxed text-white/90">
                                  {project.description}
                                </p>
                              </div>

                              <span className="shrink-0 rounded-full bg-white/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:translate-x-1">
                                Explore →
                              </span>
                            </div>

                            <div className="relative mt-4 min-h-0 flex-1 overflow-hidden rounded-2xl border border-white/25 bg-[#050d16] shadow-[0_24px_60px_rgba(3,10,18,0.45)]">
                              <ProductMedia
                                project={project}
                                preferVideo={true}
                                className="size-full object-cover object-top"
                              />
                              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050d16]/55 to-transparent" />
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Mobile (< md) stacked cards */}
                <div className="mt-8 grid gap-6 md:hidden">
                  {displaySystems.map((project, idx) => {
                    const originalIdx = PROVEN_SYSTEMS.findIndex((p) => p.id === project.id);
                    return (
                      <Link
                        key={project.id}
                        to={`/clients#${project.id}`}
                        onClick={() =>
                          setActiveWorkIndex(originalIdx >= 0 ? originalIdx : idx)
                        }
                        className="group block overflow-hidden rounded-3xl border border-white/15 bg-[#071620] p-5 transition-colors hover:border-[#38bdf8]/50"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                            {String(idx + 1).padStart(2, "0")} · {project.category}
                          </span>
                          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#bae6fd]">
                            {project.status}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-white">
                          {project.name}
                        </h3>
                        <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#050d16]">
                          <ProductMedia
                            project={project}
                            preferVideo={true}
                            className="size-full object-cover object-top"
                          />
                        </div>
                        <p className="mt-3 text-[13.5px] leading-relaxed text-[#cbd5e1]">
                          {project.description}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ================================================================
                2. SERVICES / DIGITAL SOLUTIONS & ENTERPRISE SYSTEMS (/services)
                ================================================================ */}
            <div className="mt-20 border-t border-white/15 pt-20 sm:mt-24 sm:pt-28">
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

              {/* Digital Craftsmanship Cards */}
              <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
                {DIGITAL_SOLUTIONS.map((sol, idx) => (
                  <Link
                    key={sol.id}
                    data-scroll-card
                    data-scroll-large
                    to={`/services#${sol.id}`}
                    className="group block rounded-3xl border border-white/15 bg-[#071620]/90 p-5 transition-colors duration-300 hover:border-[#38bdf8]/50 sm:p-6 will-change-transform"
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

                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#051018]">
                      <img
                        data-scroll-media
                        src={sol.image}
                        alt={sol.title}
                        loading="lazy"
                        className="size-full object-cover will-change-transform"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06141d]/70 via-transparent to-transparent" />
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

              {/* Enterprise Disciplines */}
              <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {ENTERPRISE_SERVICES.map((service, idx) => (
                  <Link
                    key={service.id}
                    data-scroll-card
                    to={`/services#${service.id}`}
                    className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-[#071620]/90 p-6 transition-colors duration-300 hover:border-white/35 will-change-transform"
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

              {/* Key Metrics Strip */}
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                {METRICS.map((metric) => (
                  <Link
                    key={metric.label}
                    data-scroll-card
                    to="/clients#metrics"
                    className="group rounded-2xl border border-white/15 bg-[#071620]/85 p-6 transition-colors hover:border-[#38bdf8]/45 will-change-transform"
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

              {/* 3-Step Delivery Process */}
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {PROCESS_STORY.map((step, idx) => (
                  <Link
                    key={step.id}
                    data-scroll-card
                    to="/services#process"
                    className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-[#071620]/90 p-7 transition-colors hover:border-[#38bdf8]/50 will-change-transform"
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

              {/* Engineering Principles */}
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {ENGINEERING_PRINCIPLES.map((principle, idx) => (
                  <Link
                    key={principle.title}
                    data-scroll-card
                    to="/about#principles"
                    className="group rounded-3xl border border-white/15 bg-[#071620]/85 p-6 transition-colors hover:border-[#38bdf8]/45 sm:p-7 will-change-transform"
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

              {/* Standout Capabilities */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ABOUT_CAPABILITIES.slice(0, 3).map((cap) => (
                  <Link
                    key={cap.title}
                    data-scroll-card
                    to="/about#capabilities"
                    className="group rounded-2xl border border-white/12 bg-[#071620]/85 p-5 transition-colors hover:border-white/30 will-change-transform"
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

              {/* Client Logos */}
              <Link
                data-scroll-card
                to="/clients#partners"
                className="group grid grid-cols-2 items-center gap-6 rounded-3xl border border-white/15 bg-[#071620]/85 p-6 transition-colors hover:border-[#38bdf8]/45 sm:grid-cols-4 lg:grid-cols-7 will-change-transform"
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

              {/* Testimonials */}
              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {TESTIMONIALS.map((item) => (
                  <Link
                    key={item.name}
                    data-scroll-card
                    to="/clients#testimonials"
                    className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-[#071620]/90 p-6 transition-colors hover:border-[#38bdf8]/45 will-change-transform"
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

              {/* Leadership Team Preview */}
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {TEAM.map((member) => (
                  <Link
                    key={member.name}
                    data-scroll-card
                    to="/about#team"
                    className="group overflow-hidden rounded-3xl border border-white/15 bg-[#071620]/90 transition-colors hover:border-[#38bdf8]/50 will-change-transform"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#051018]">
                      <img
                        data-scroll-media
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="size-full object-cover object-top will-change-transform"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071620] via-transparent to-transparent" />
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
                className="rounded-3xl border border-white/20 bg-[#071620] p-8 shadow-[0_32px_90px_rgba(2,12,18,0.55)] sm:p-12 will-change-transform"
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

        {/* Bottom fade into Footer (#050811) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 h-28 bg-gradient-to-b from-[#0b2230] to-[#050811]"
        />
      </section>
    </main>
  );
}