import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useExperience } from "../../context/ExperienceContext";
import { CLIENT_LOGOS, METRICS, PROVEN_SYSTEMS, TESTIMONIALS } from "../../data/liderData";

const H2 = "text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[#113F54]";

function Media({ project, play, className }) {
  return project.video && play ? (
    <video key={project.video} autoPlay loop muted playsInline poster={project.image} className={className}>
      <source src={project.video} type="video/mp4" />
    </video>
  ) : project.image ? (
    <img src={project.image} alt={`${project.name} preview`} loading="lazy" className={className} />
  ) : (
    <video muted playsInline preload="metadata" src={project.video} className={className} />
  );
}

export default function Clients() {
  const { activeWorkIndex, setActiveWorkIndex, inspectedProject, setInspectedProject } = useExperience();
  const [paused, setPaused] = useState(false);
  const [voice, setVoice] = useState(0);

  const total = PROVEN_SYSTEMS.length;
  const current = (((activeWorkIndex || 0) % total) + total) % total;
  const featured = PROVEN_SYSTEMS[current];
  const quote = TESTIMONIALS[voice];

  /* Showcase turns by itself; stops on hover, focus, open preview or reduced motion */
  useEffect(() => {
    if (paused || inspectedProject) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActiveWorkIndex((current + 1) % total), 5000);
    return () => clearTimeout(timer);
  }, [current, paused, inspectedProject, total, setActiveWorkIndex]);

  useEffect(() => {
    if (!inspectedProject) return;
    const onKey = (e) => e.key === "Escape" && setInspectedProject(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspectedProject, setInspectedProject]);

  return (
    <main className="relative z-10 overflow-hidden bg-white text-[#113F54]">
      {/* HERO */}
      <section className="mx-auto max-w-[1000px] px-4 pt-32 text-center sm:pt-40">
        <h1 className="text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          The work, and the people who <span className="text-[#1092bf]">trusted us with it.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[640px] text-[15px] leading-7 text-[#5b6b75] sm:text-[17px]">
          From labs and law firms to catering and education, take a look at what we&apos;ve built for
          businesses and institutions across Ghana.
        </p>
      </section>

      {/* SHOWCASE — screens in depth */}
      <section
        className="pb-20 pt-14"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="relative h-[clamp(230px,40vw,500px)] [perspective:1600px]">
          {PROVEN_SYSTEMS.map((project, i) => {
            let offset = (i - current + total) % total;
            if (offset > total / 2) offset -= total;
            const far = Math.abs(offset);
            return (
              <button
                key={project.id}
                type="button"
                aria-label={offset ? `Show ${project.name}` : `Inspect ${project.name}`}
                tabIndex={far > 2 ? -1 : 0}
                onClick={() => (offset ? setActiveWorkIndex(i) : setInspectedProject(project))}
                className="absolute left-1/2 top-0 aspect-[16/10] h-[92%] max-w-[86vw] overflow-hidden rounded-2xl border-[6px] border-[#0B2A3B] bg-[#0B2A3B] shadow-[0_30px_60px_rgba(17,63,84,0.28)] transition-all duration-700 motion-reduce:transition-none"
                style={{
                  transform: `translateX(calc(-50% + ${offset * 58}%)) rotateY(${offset * -32}deg) scale(${1 - far * 0.16})`,
                  zIndex: 10 - far,
                  opacity: far > 2 ? 0 : 1,
                  pointerEvents: far > 2 ? "none" : "auto",
                }}
              >
                <Media project={project} play={offset === 0} className="size-full object-cover object-top" />
              </button>
            );
          })}
        </div>
        <p aria-live={paused ? "polite" : "off"} className="mt-6 px-4 text-center text-[18px] font-semibold">
          {featured.name}
        </p>
        <div className="mt-4 flex justify-center">
          {PROVEN_SYSTEMS.map((project, i) => (
            <button key={project.id} type="button" aria-label={`Show ${project.name}`} onClick={() => setActiveWorkIndex(i)} className="px-1 py-2">
              <span className={`block h-1.5 rounded-full transition-all ${i === current ? "w-10 bg-[#1092bf]" : "w-4 bg-[#cfdfe8]"}`} />
            </button>
          ))}
        </div>
      </section>

      {/* METRICS */}
      <section className="mx-auto grid max-w-[1140px] grid-cols-2 gap-y-10 border-y border-[#dbe7ee] px-4 py-12 text-center md:grid-cols-4">
        {METRICS.map((metric) => (
          <div key={metric.label}>
            <p className="text-[clamp(2.25rem,4vw,3.25rem)] font-semibold tracking-[-0.04em] text-[#1092bf]">{metric.value}</p>
            <p className="mt-1 text-[14px] text-[#5b6b75]">{metric.label}</p>
          </div>
        ))}
      </section>

      {/* WORKS — staggered gallery */}
      <section className="mx-auto max-w-[1140px] px-4 py-24 sm:px-8">
        <h2 className={H2}>Systems we&apos;ve engineered</h2>
        <p className="mt-4 text-[15px] text-[#5b6b75]">Select any product to inspect live previews.</p>
        <div className="mt-14 gap-10 md:columns-2">
          {PROVEN_SYSTEMS.map((project, i) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setInspectedProject(project)}
              className="group mb-16 block w-full break-inside-avoid text-left"
            >
              <span className={`block overflow-hidden rounded-[2rem] bg-[#EAF6FC] ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                <Media project={project} className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              </span>
              <span className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[1.6rem] font-semibold tracking-[-0.025em] group-hover:text-[#1092bf]">{project.name}</span>
                <span className="text-[13px] font-medium text-[#196482]">{project.status}</span>
              </span>
              <span className="mt-1 block text-[13px] font-medium">{project.category}</span>
              <span className="mt-2 block text-[14px] leading-7 text-[#5b6b75]">{project.description}</span>
            </button>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS — one voice at a time */}
      <section className="bg-[#F4F9FC] px-4 py-24 text-center">
        <h2 className={H2}>What Our Partners Say</h2>
        <p className="mx-auto mt-4 max-w-[620px] text-[14px] leading-6 text-[#5b6b75]">
          Engineering rigor, dedicated communication, and software that scales with real African enterprise demands.
        </p>
        <blockquote aria-live="polite" className="mx-auto mt-14 flex min-h-[200px] max-w-[880px] items-center justify-center text-[clamp(1.25rem,2.6vw,2rem)] font-medium leading-snug tracking-[-0.02em]">
          &ldquo;{quote.quote}&rdquo;
        </blockquote>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={i === voice}
              onClick={() => setVoice(i)}
              className={`flex items-center gap-3 rounded-full border py-2 pl-2 pr-6 text-left ${i === voice ? "border-[#1092bf] bg-white" : "border-transparent"}`}
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-[#113F54] text-xs font-bold text-white">{item.initials}</span>
              <span>
                <span className="block text-sm font-semibold">{item.name}</span>
                <span className="block text-xs text-[#5b6b75]">{item.role}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* TRUSTED BUSINESSES */}
      <section className="mx-auto max-w-[1140px] px-4 py-24 text-center">
        <h2 className={H2}>Trusted by Leading Businesses in Ghana &amp; Beyond</h2>
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-16 gap-y-10">
          {CLIENT_LOGOS.map((client) => (
            <img key={client.name} src={client.logo} alt={`${client.name} logo`} loading="lazy" className="max-h-12 max-w-[150px] object-contain" />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mb-24 max-w-[1140px] px-4">
        <div className="grid gap-8 rounded-[2.5rem] bg-[#0B3448] p-8 text-white sm:p-14 md:grid-cols-2 md:items-center">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
            Work with us. Let&apos;s build reliable, future-proof software together.
          </h2>
          <div>
            <p className="text-[15px] leading-7 text-[#BCE3F4]">
              Whether architecting a distributed transaction system or overhauling an existing tech stack, our
              senior engineers are ready to build with you.
            </p>
            <Link to="/contact/sales" className="mt-7 inline-block rounded-full bg-white px-8 py-4 text-[13px] font-semibold text-[#0B3448]">
              Fill out the contact form
            </Link>
          </div>
        </div>
      </section>

      {/* PRODUCT INSPECTION MODAL */}
      {inspectedProject && (
        <div onClick={() => setInspectedProject(null)} className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0B2A3B]/70 p-4 backdrop-blur-md">
          <div role="dialog" aria-modal="true" aria-label={inspectedProject.name} onClick={(e) => e.stopPropagation()} className="max-h-full w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-semibold">{inspectedProject.name}</h3>
              <button type="button" onClick={() => setInspectedProject(null)} className="rounded-full border border-[#dbe7ee] px-4 py-1.5 text-xs font-semibold">
                Close
              </button>
            </div>
            {inspectedProject.video && !inspectedProject.dashboard ? (
              <Media project={inspectedProject} play className="mt-5 max-h-[55vh] w-full rounded-2xl bg-[#F4F9FC] object-contain" />
            ) : (
              <img src={inspectedProject.dashboard || inspectedProject.image} alt={inspectedProject.name} className="mt-5 max-h-[55vh] w-full rounded-2xl bg-[#F4F9FC] object-contain" />
            )}
            <p className="mt-5 text-sm leading-relaxed text-[#5b6b75]">{inspectedProject.description}</p>
            {inspectedProject.url && (
              <a href={inspectedProject.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-full bg-[#113F54] px-6 py-3 text-xs font-semibold text-white">
                Visit Live Product
              </a>
            )}
          </div>
        </div>
      )}
    </main>
  );
}