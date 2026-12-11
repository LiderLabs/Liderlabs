import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { gsap, useGSAP } from "../../lib/gsap";
import { useExperience } from "../../context/ExperienceContext";
import { PROVEN_SYSTEMS } from "../../data/liderData";
import FoldingShowcase from "./FoldingShowcase";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (v) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};

const INTRO_TEXT_DELAY_MS = 180;
let heroIntroPlayed = false;

// Rich Deep-Lagoon Water-Caustic & Interactive Ripple Canvas (reacts to scroll curl)
function WaterAtmosphere({ liquidRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ripples = [];
    let animId = 0;
    let width = 0;
    let height = 0;
    let lastSpawn = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;
      const now = performance.now();
      if (now - lastSpawn < 90) return;
      lastSpawn = now;
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 10,
        maxR: 150 + Math.random() * 60,
        alpha: 0.24,
      });
      if (ripples.length > 14) ripples.shift();
    };

    const render = (now) => {
      animId = requestAnimationFrame(render);
      const t = now * 0.0006;
      const curlEnergy = Math.min(Math.abs(liquidRef?.current?.v || 0), 1.25);
      ctx.clearRect(0, 0, width, height);

      // Soft drifting underwater caustic glow pools
      for (let i = 0; i < 4; i++) {
        const cx = width * (0.2 + i * 0.22) + Math.sin(t + i * 1.7) * (90 + curlEnergy * 45);
        const cy = height * (0.16 + i * 0.23) + Math.cos(t * 0.8 + i) * 70;
        const rad = Math.max(width, 700) * 0.32;
        const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, rad);
        grad.addColorStop(0, `rgba(56, 189, 248, ${(0.14 + curlEnergy * 0.05).toFixed(3)})`);
        grad.addColorStop(0.5, "rgba(45, 212, 191, 0.06)");
        grad.addColorStop(1, "rgba(11, 40, 51, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Interactive water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.2;
        rp.alpha *= 0.965;
        if (rp.r >= rp.maxR || rp.alpha < 0.008) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(125, 211, 252, ${rp.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.7, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    animId = requestAnimationFrame(render);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [liquidRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}

export default function Home() {
  const mainRef = useRef(null);
  const showcaseRootRef = useRef(null);
  const liquidRef = useRef({ v: 0 });
  const { setActiveRealmIndex, setActiveWorkIndex, isEntered } = useExperience();

  const [glStatus, setGlStatus] = useState("init");
  const glReady = glStatus === "ready";

  const [introT, setIntroT] = useState(0);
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
    let rafId = 0;
    const sync = () => {
      const vh = Math.max(window.innerHeight, 1);
      const val = clamp01(window.scrollY / (vh * 1.8));
      setIntroT((prev) => (Math.abs(prev - val) > 0.001 ? val : prev));
      rafId = requestAnimationFrame(sync);
    };
    rafId = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!isEntered || introRevealed) return;
    const timer = setTimeout(() => setIntroRevealed(true), INTRO_TEXT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isEntered, introRevealed]);

  useEffect(() => {
    if (introRevealed) heroIntroPlayed = true;
  }, [introRevealed]);

  // DOM fallback scroll choreography when WebGL FoldingShowcase isn't active;
  // automatically reverts when glReady is true so WebGL handles 3D transforms cleanly.
  useGSAP(
    () => {
      if (glReady) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray("[data-showcase-item]").forEach((item, idx) => {
        const alt = idx % 2 === 0 ? -1 : 1;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 95%",
            end: "bottom 5%",
            scrub: 0.9,
          },
        });

        tl.fromTo(
          item,
          {
            y: 56,
            scale: 0.91,
            rotateX: 7.5,
            rotateZ: alt * 1.8,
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
            duration: 0.42,
          }
        )
          .to(item, {
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateZ: 0,
            autoAlpha: 1,
            duration: 0.16,
          })
          .to(item, {
            y: -32,
            scale: 0.95,
            rotateX: -5.5,
            rotateZ: -alt * 1.1,
            autoAlpha: 0.35,
            ease: "power2.in",
            duration: 0.42,
          });

        const media = item.querySelector("[data-gl-media]");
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

  // 1. Hero fades out cleanly by introT = 0.34
  const heroOpacity = 1 - smoothstep((introT - 0.08) / 0.24);
  const showHeroDetails = introRevealed || introT > 0.04;
  const heroReveal = showHeroDetails
    ? "visible translate-y-0 opacity-100"
    : "invisible translate-y-3 opacity-0";

  // 2. Scene 2 ("We build the technology that African systems run on.")
  const statementOpacity =
    introT >= 0.34
      ? smoothstep((introT - 0.34) / 0.18) * (1 - smoothstep((introT - 0.84) / 0.14))
      : 0;
  const statementScale = 0.94 + smoothstep((introT - 0.34) / 0.25) * 0.06;

  // 3. Blueyard Rising Curved Dome -> Rich Deep Ocean-Teal (#0b2833) Water-Feel Realm
  const domeProgress = smoothstep((introT - 0.64) / 0.34);
  const edgeY = 104 - domeProgress * 106;
  const ctrlY = edgeY - Math.sin(domeProgress * Math.PI) * 36;
  const domePath = `M 0,${edgeY.toFixed(2)} Q 50,${ctrlY.toFixed(2)} 100,${edgeY.toFixed(
    2
  )} L 100,105 L 0,105 Z`;

  return (
    <main ref={mainRef} className="relative">
      {/* PART 1: 280vh 3D Intro + Blueyard Curved Dome Realm Transition */}
      <div className="pointer-events-none relative h-[280vh]">
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {/* SCENE 1: HERO */}
          <section
            style={{
              opacity: heroOpacity,
              visibility: heroOpacity > 0 ? "visible" : "hidden",
              transform: `scale(${1 + clamp01(introT / 0.38) * 0.08})`,
            }}
            className="pointer-events-none absolute inset-0 px-4 pb-5 pt-20 sm:px-8 sm:pt-28 [@media(min-height:760px)]:pb-20 min-[900px]:pb-16"
          >
            <div className="mx-auto flex h-full w-full max-w-[1380px] flex-col min-[900px]:flex-row-reverse min-[900px]:items-center min-[900px]:gap-6">
              <div data-hero-stage className="min-h-0 w-full flex-1 min-[900px]:h-full" />

              <div
                className={[
                  "mx-auto w-full max-w-[720px] text-center min-[900px]:mx-0 min-[900px]:w-[56%] min-[900px]:shrink-0 min-[900px]:text-left",
                  heroOpacity > 0.25 ? "pointer-events-auto" : "pointer-events-none",
                ].join(" ")}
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

          {/* SCENE 2: STATEMENT + BLUEYARD KEEP-SCROLLING TRANSITION */}
          <section
            style={{
              opacity: statementOpacity,
              visibility: statementOpacity > 0 ? "visible" : "hidden",
              transform: `scale(${statementScale})`,
            }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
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

          {/* BLUEYARD RISING CURVED DOME -> RICH DEEP OCEAN-TEAL (#0b2833) */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{
              visibility: domeProgress > 0.005 ? "visible" : "hidden",
            }}
            className="pointer-events-none absolute inset-0 z-20 size-full"
          >
            <path d={domePath} fill="#0b2833" />
          </svg>
        </div>
      </div>

      {/* PART 2: RICH DEEP OCEAN-TEAL WATER-FEEL REALM — FOLDING WEBGL SHOWCASE */}
      <section
        id="water-works"
        ref={showcaseRootRef}
        className="relative z-10 overflow-hidden bg-gradient-to-b from-[#0b2833] via-[#0e3442] to-[#082029] px-4 pb-28 pt-16 text-white sm:px-8 sm:pt-24 lg:px-12"
      >
        <WaterAtmosphere liquidRef={liquidRef} />
        <div className="cinema-grain pointer-events-none absolute inset-0 opacity-25" />

        <div className="relative z-10 mx-auto max-w-[1160px]">
          {/* Editorial Realm Header */}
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

          {/* One-by-One Enlarged Product Showcases (DOM layout synced to WebGL FoldingShowcase) */}
          <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32 lg:space-y-40">
            {PROVEN_SYSTEMS.map((project, idx) => (
              <Link
                key={project.id}
                data-showcase-item
                to="/clients"
                onClick={() => setActiveWorkIndex(idx)}
                className="group block will-change-transform"
              >
                {/* Hidden visually once WebGL is ready; keeps layout, rects & click area intact */}
                <div
                  data-gl-card
                  className={
                    glReady ? "opacity-0 transition-opacity duration-300" : "opacity-100"
                  }
                >
                  {/* Showcase Top Metadata Bar */}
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
                        className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#bae6fd] backdrop-blur-md"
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

                  {/* Enlarged Full-Stage Visual Frame (DOM fallback + WebGL media rect) */}
                  <div
                    data-gl-frame
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#061820] shadow-[0_32px_90px_rgba(2,12,18,0.55)]"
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

                    {/* Fallback overlays when WebGL isn't active */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#38bdf8]/10 via-transparent to-white/5 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#061820]/75 via-[#061820]/20 to-transparent" />
                  </div>

                  {/* Editorial Caption Below Frame */}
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
        </div>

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