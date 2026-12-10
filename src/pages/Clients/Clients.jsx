import { useEffect } from "react";
import { Link } from "react-router";
import { useExperience } from "../../context/ExperienceContext";
import {
  CLIENT_LOGOS,
  METRICS,
  PROVEN_SYSTEMS,
  TESTIMONIALS,
} from "../../data/liderData";

export default function Clients() {
  const {
    activeWorkIndex,
    setActiveWorkIndex,
    inspectedProject,
    setInspectedProject,
  } = useExperience();

  useEffect(() => {
    if (!inspectedProject) return;
    const onKey = (e) => {
      if (e.key === "Escape") setInspectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspectedProject, setInspectedProject]);

  return (
    <main className="relative z-10 px-4 pb-24 pt-32 sm:px-8 sm:pt-36 lg:px-10">
      <div className="mx-auto max-w-[1240px]">
        {/* HERO */}
        <section className="mx-auto max-w-[900px] text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#38bdf8]">
            Clients &amp; Work
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,5.5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
            The work, and the people who{" "}
            <span className="text-[#1092bf]">trusted us with it.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] text-[14px] leading-7 text-white/70 sm:text-[16px]">
            From labs and law firms to catering and education, take a look at what
            we&apos;ve built for businesses and institutions across Ghana.
          </p>
        </section>

        {/* METRICS */}
        <section className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 md:grid-cols-4">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/10 bg-[#050811]/70 px-4 py-6 text-center backdrop-blur-xl"
            >
              <p className="text-3xl font-bold tracking-tight text-[#38bdf8] sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60 sm:text-[11px]">
                {metric.label}
              </p>
            </div>
          ))}
        </section>

        {/* PROVEN SYSTEMS GALLERY (Synced to 3D Canvas) */}
        <section className="mt-20 sm:mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
                Selected Works
              </p>
              <h2 className="mt-2 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-tight text-white">
                Systems we&apos;ve engineered
              </h2>
            </div>
            <p className="max-w-sm text-[13px] text-white/60">
              Select any product to focus the 3D scene behind it or inspect live previews.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROVEN_SYSTEMS.map((project, idx) => {
              const isFocused = activeWorkIndex === idx;
              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setActiveWorkIndex(idx)}
                  onClick={() => {
                    setActiveWorkIndex(idx);
                    setInspectedProject(project);
                  }}
                  className={[
                    "group flex cursor-pointer flex-col overflow-hidden rounded-3xl border bg-[#050811]/75 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5",
                    isFocused
                      ? "border-[#1092bf]/70 shadow-[0_20px_50px_rgba(16,146,191,0.18)]"
                      : "border-white/10 hover:border-white/25",
                  ].join(" ")}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#070b14]">
                    {project.video ? (
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      >
                        <source src={project.video} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={project.image}
                        alt={`${project.name} preview`}
                        loading="lazy"
                        className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#050811]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#38bdf8] backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-[#38bdf8]">
                      {project.name}
                    </h3>
                    <p className="mt-3 flex-1 text-[13px] leading-6 text-white/65">
                      {project.description}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] font-semibold uppercase tracking-[0.14em]">
                      <span className="text-[#38bdf8]">{project.status}</span>
                      <span className="text-white/60 group-hover:text-white">
                        Inspect
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="mt-24">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
              Partner Voices
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-tight text-white">
              What Our Partners Say
            </h2>
            <p className="mx-auto mt-3 max-w-[620px] text-[13px] leading-6 text-white/65 sm:text-[14px]">
              Engineering rigor, dedicated communication, and software that scales with real African enterprise demands.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#050811]/75 p-6 backdrop-blur-xl sm:p-7"
              >
                <blockquote className="text-[13px] leading-6 text-white/80 sm:text-[14px] sm:leading-7">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <div className="mt-7 flex items-center gap-3.5 border-t border-white/10 pt-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#1092bf]/40 bg-[#1092bf]/15 text-xs font-bold text-[#38bdf8]">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-white/55">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TRUSTED BUSINESSES */}
        <section className="mt-24">
          <h2 className="text-center text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-tight text-white">
            Trusted by Leading Businesses in Ghana &amp; Beyond
          </h2>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-7">
            {CLIENT_LOGOS.map((client, idx) => (
              <div
                key={client.name}
                className={[
                  "flex h-20 items-center justify-center rounded-xl border border-white/15 bg-white/95 px-4 transition-transform duration-300 hover:-translate-y-1",
                  idx === CLIENT_LOGOS.length - 1 ? "col-span-2 sm:col-span-1" : "",
                ].join(" ")}
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  loading="lazy"
                  className="max-h-9 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-24 rounded-3xl border border-[#1092bf]/30 bg-gradient-to-br from-[#0a192f]/90 via-[#050811]/90 to-[#062436]/90 px-6 py-12 text-center backdrop-blur-xl sm:px-12 sm:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
            Now Booking Engagements
          </p>
          <h2 className="mx-auto mt-4 max-w-[680px] text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.06] tracking-tight text-white">
            Work with us. Let&apos;s build reliable, future-proof software together.
          </h2>
          <p className="mx-auto mt-4 max-w-[580px] text-[13px] leading-6 text-white/70 sm:text-[14px]">
            Whether architecting a distributed transaction system or overhauling an existing tech stack, our senior engineers are ready to build with you.
          </p>
          <div className="mt-8">
            <Link
              to="/contact/sales"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-xs font-semibold text-[#050811] transition-transform duration-300 hover:scale-105"
            >
              Fill out the contact form
            </Link>
          </div>
        </section>
      </div>

      {/* 2D PRODUCT INSPECTION MODAL */}
      {inspectedProject && (
        <div
          onClick={() => setInspectedProject(null)}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#050811]/90 p-4 backdrop-blur-xl sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0a1020] shadow-[0_30px_100px_rgba(16,146,191,0.25)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#38bdf8]">
                  {inspectedProject.category}
                </p>
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  {inspectedProject.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedProject(null)}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/15"
              >
                Close
              </button>
            </div>

            <div className="p-4 sm:p-7">
              {inspectedProject.video && !inspectedProject.dashboard ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="max-h-[55vh] w-full rounded-2xl border border-white/10 bg-[#050811] object-contain"
                >
                  <source src={inspectedProject.video} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={inspectedProject.dashboard || inspectedProject.image}
                  alt={inspectedProject.name}
                  className="max-h-[55vh] w-full rounded-2xl border border-white/10 bg-[#050811] object-contain"
                />
              )}
              <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="max-w-xl text-xs leading-relaxed text-white/75 sm:text-sm">
                  {inspectedProject.description}
                </p>
                {inspectedProject.url && (
                  <a
                    href={inspectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-white px-6 text-xs font-semibold text-[#050811] transition-transform hover:scale-105"
                  >
                    Visit Live Product
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}