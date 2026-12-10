import { useEffect, useState } from "react";
import { useExperience } from "../../context/ExperienceContext";

const LOGO_SQUARES = [
  { x: 2, y: 6, size: 15, color: "#BCE3F4" },
  { x: 26, y: 0, size: 15, color: "#39ACE0" },
  { x: 48, y: 5, size: 15, color: "#196482" },
  { x: 68, y: 0, size: 22, color: "#113F54" },
  { x: 11, y: 28, size: 16, color: "#16617D" },
  { x: 42, y: 26, size: 22, color: "#104B66" },
  { x: 68, y: 26, size: 22, color: "#0B3448" },
  { x: 16, y: 52, size: 22, color: "#124F6C" },
  { x: 42, y: 52, size: 22, color: "#0C394F" },
  { x: 68, y: 52, size: 22, color: "#05070B", border: true },
];

export default function PreloaderGate() {
  const { isEntered, enterExperience } = useExperience();
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return Math.min(100, prev + 4);
      });
    }, 26);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress < 100 || isEntered) return;
    const enterTimer = setTimeout(() => {
      enterExperience();
    }, 260);
    return () => clearTimeout(enterTimer);
  }, [progress, isEntered, enterExperience]);

  useEffect(() => {
    if (!isEntered) return;
    const dismissTimer = setTimeout(() => setDismissed(true), 750);
    return () => clearTimeout(dismissTimer);
  }, [isEntered]);

  if (dismissed) return null;

  return (
    <div
      className={[
        "fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#050811] px-6 transition-all duration-700 ease-out",
        isEntered ? "pointer-events-none scale-105 opacity-0" : "scale-100 opacity-100",
      ].join(" ")}
    >
      {/* Ambient backdrop glow */}
      <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#1092bf]/15 blur-[130px]" />

      {/* Animated Official 10-Square Lider Cluster */}
      <div className="relative mb-10 h-20 w-24">
        <svg viewBox="0 0 92 76" fill="none" aria-hidden="true" className="size-full overflow-visible">
          {LOGO_SQUARES.map((sq, idx) => {
            const active = progress > idx * 9;
            return (
              <rect
                key={`${sq.x}-${sq.y}`}
                x={sq.x}
                y={sq.y}
                width={sq.size}
                height={sq.size}
                fill={active ? sq.color : "rgba(255,255,255,0.08)"}
                stroke={active && sq.border ? "rgba(56,189,248,0.35)" : "none"}
                strokeWidth="1"
                style={{
                  transition: "all 420ms ease",
                  transitionDelay: `${idx * 40}ms`,
                  transformOrigin: `${sq.x + sq.size / 2}px ${sq.y + sq.size / 2}px`,
                  transform: active ? "scale(1)" : "scale(0.55)",
                  opacity: active ? 1 : 0.45,
                }}
              />
            );
          })}
        </svg>
      </div>

      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#38bdf8]">
        Lider Technologies
      </p>

      <h2 className="mt-3 text-center text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        The Invisible Architecture
      </h2>

      <div className="mt-8 flex flex-col items-center gap-3">
        <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#1092bf] to-[#38bdf8] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-mono text-[11px] text-white/45">{progress}%</span>
      </div>
    </div>
  );
}