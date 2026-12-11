import { useEffect, useId, useRef } from "react";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (v) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};
const smootherstep = (v) => {
  const t = clamp01(v);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

export default function MoonRealmDome({
  sectionRef,
  videoSrc = "/videos/moon-realm.mp4",
  className = "",
}) {
  const rawId = useId();
  const clipId = `moon-dome-clip-${rawId.replace(/:/g, "")}`;

  const clipBoxRef = useRef(null);
  const pathRef = useRef(null);
  const stageRef = useRef(null);
  const rimRef = useRef(null);
  const videoARef = useRef(null);
  const videoBRef = useRef(null);

  useEffect(() => {
    const vA = videoARef.current;
    const vB = videoBRef.current;
    if (!vA || !vB) return;

    const videos = [vA, vB];
    let activeIdx = 0;
    let phase = "idle"; // "idle" | "preroll" | "fading"
    let fadeOrigin = 0;
    let rafId = 0;
    let smoothRise = 0;
    let lastEdgeY = -1;

    // Keep BOTH layers at opacity: 1 so Chrome/Edge never suspend the hidden GPU video decoder.
    // The active layer sits on top (zIndex: 2) and fades 1 -> 0 to reveal the pre-rolled layer underneath.
    vA.style.zIndex = "2";
    vA.style.opacity = "1";
    vB.style.zIndex = "1";
    vB.style.opacity = "1";

    const resetVideoToStart = (vid) => {
      vid.pause();
      try {
        if (Math.abs(vid.currentTime) > 0.04) {
          vid.currentTime = 0;
        }
      } catch {
        // Ignore seek before metadata ready
      }
    };

    const onBLoaded = () => resetVideoToStart(vB);
    vB.addEventListener("loadeddata", onBLoaded, { once: true });

    vA.playbackRate = 1;
    vB.playbackRate = 1;
    vA.play().catch(() => {});

    const wakePlayback = () => {
      const active = videos[activeIdx];
      if (active && active.paused) active.play().catch(() => {});
    };
    window.addEventListener("pointerdown", wakePlayback, { once: true, passive: true });

    const tick = () => {
      // 1. Scroll-driven curved dome pull-up -> seamless full-screen Moon Realm
      const host = sectionRef?.current;
      const pathEl = pathRef.current;
      const stageEl = stageRef.current;
      const rimEl = rimRef.current;

      if (host && pathEl) {
        const rect = host.getBoundingClientRect();
        const vh = Math.max(window.innerHeight, 1);
        const rise = clamp01(1 - rect.top / vh);
        smoothRise += (rise - smoothRise) * 0.18;

        // Keep pronounced curved moon dome while pulling up; flatten smoothly as it reaches top: 0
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

        if (stageEl) {
          const scale = 1.07 - smoothRise * 0.04;
          stageEl.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
        }
      }

      // 2. Seamless Top-Layer Pre-Roll Crossfade Loop
      const active = videos[activeIdx];
      const standby = videos[1 - activeIdx];

      if (active && standby) {
        const dur = active.duration;

        if (Number.isFinite(dur) && dur > 1.0) {
          const fadeSec = Math.min(2.2, Math.max(0.85, dur * 0.36));
          const prerollLead = 0.38;

          if (phase === "idle") {
            if (active.currentTime >= dur - fadeSec - prerollLead || active.ended) {
              phase = "preroll";
              if (standby.paused) {
                try {
                  if (Math.abs(standby.currentTime) > 0.04) standby.currentTime = 0;
                } catch {
                  // Ignore
                }
                standby.play().catch(() => {});
              }
            }
          }

          if (phase === "preroll") {
            if (active.currentTime >= dur - fadeSec || active.ended) {
              phase = "fading";
              fadeOrigin = standby.currentTime;
              if (standby.paused) standby.play().catch(() => {});
            }
          }

          if (phase === "fading") {
            const elapsed = Math.max(0, standby.currentTime - fadeOrigin);
            const t = clamp01(elapsed / fadeSec);
            const alpha = 1 - smootherstep(t);
            active.style.opacity = alpha.toFixed(4);

            if (t >= 1) {
              // Promote standby cleanly to top layer, then park old active underneath at 0
              standby.style.zIndex = "2";
              standby.style.opacity = "1";

              active.style.zIndex = "1";
              active.style.opacity = "1";
              resetVideoToStart(active);

              activeIdx = 1 - activeIdx;
              phase = "idle";
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      vB.removeEventListener("loadeddata", onBLoaded);
      window.removeEventListener("pointerdown", wakePlayback);
    };
  }, [sectionRef, videoSrc]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none sticky top-0 z-0 h-[100dvh] w-full overflow-hidden ${className}`}
    >
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path
              ref={pathRef}
              d="M 0 0.1500 Q 0.5 -0.0550 1 0.1500 L 1 1 L 0 1 Z"
            />
          </clipPath>
        </defs>
      </svg>

      <div
        ref={clipBoxRef}
        style={{
          clipPath: `url(#${clipId})`,
          WebkitClipPath: `url(#${clipId})`,
        }}
        className="relative h-full w-full bg-[#060b12]"
      >
        <div
          ref={stageRef}
          className="absolute inset-0 will-change-transform"
          style={{ transform: "scale(1.07)" }}
        >
          {/* No JSX opacity/zIndex here so React never resets active rAF crossfade styles */}
          <video
            ref={videoARef}
            src={videoSrc}
            muted
            playsInline
            preload="auto"
            disableRemotePlayback
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-[opacity]"
          />
          <video
            ref={videoBRef}
            src={videoSrc}
            muted
            playsInline
            preload="auto"
            disableRemotePlayback
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-[opacity]"
          />
        </div>

        {/* Soft atmospheric rim highlight along the dome crest while pulling up */}
        <div
          ref={rimRef}
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#bae6fd]/16 via-[#0c1824]/20 to-transparent"
        />

        {/* Balanced dark lunar atmospheric scrim so white/cyan card typography stays crisp */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060b12]/35 via-[#071019]/50 to-[#050811]/72" />
      </div>
    </div>
  );
}