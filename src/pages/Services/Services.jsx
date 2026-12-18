import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  DIGITAL_SOLUTIONS,
  ENTERPRISE_SERVICES,
  METRICS,
} from "../../data/liderData";
import solUiux from "../../assets/images/sol-uiux.jpg";
import solConsultancy from "../../assets/images/sol-consultancy.jpg";

/* ---------- Sketch icons ---------- */
const ICONS = {
  enterprise: "M22 100V48H58V100 M58 100V32H96V100 M22 100H98 M34 62H44 M34 74H44 M70 46H82 M70 58H82 M70 70H82",
  web: "M18 30H102V90H18Z M18 42H102 M32 56H60 M32 68H74 M32 80H50",
  security: "M60 14L100 28C100 62 88 90 60 106C32 90 20 62 20 28Z M42 60L56 74L80 46",
  automation: "M26 42a12 12 0 1 0 24 0a12 12 0 1 0-24 0 M70 42a12 12 0 1 0 24 0a12 12 0 1 0-24 0 M48 82a12 12 0 1 0 24 0a12 12 0 1 0-24 0 M50 42H70 M44 54L54 72 M76 54L66 72",
  advisory: "M22 60a38 38 0 1 0 76 0a38 38 0 1 0-76 0 M60 22L68 56L96 60L68 64L60 98L52 64L24 60L52 56Z",
  networking: "M48 60a12 12 0 1 0 24 0a12 12 0 1 0-24 0 M24 30L51 51 M96 30L69 51 M24 90L51 69 M96 90L69 69 M20 28h8 M92 28h8 M20 92h8 M92 92h8",
  eye: "M14 60C36 28 84 28 106 60C84 92 36 92 14 60Z M46 60a14 14 0 1 0 28 0a14 14 0 1 0-28 0 M55 60a5 5 0 1 0 10 0a5 5 0 1 0-10 0",
  sprout: "M60 104V46 M60 60C40 58 30 44 34 28C50 30 62 42 60 60Z M60 48C80 46 90 32 86 16C70 18 58 30 60 48Z",
  handshake: "M20 60L44 44L60 56L76 44L100 60 M44 60L58 72L72 58 M30 76C44 82 58 82 70 76",
};

const PRINCIPLES = [
  { icon: "eye", title: "Know the problem first", description: "We start by learning about your problem and the people who will use the system." },
  { icon: "security", title: "Built to last", description: "We make it secure, fast and dependable from day one, not as an afterthought." },
  { icon: "sprout", title: "Ready to grow", description: "Your system can grow with you, with more users, new tools and bigger operations." },
  { icon: "handshake", title: "We keep our word", description: "We communicate clearly and stay responsible from the first conversation to delivery and support." },
];

function Sketch({ name, className }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" filter="url(#services-sketch-wobble)">
      <path
        d={ICONS[name] || ICONS.enterprise}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const H2 = "text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[#113F54]";

export default function Services() {
  const { hash } = useLocation();
  const [activeId, setActiveId] = useState(ENTERPRISE_SERVICES[0].id);
  const [openSolution, setOpenSolution] = useState(DIGITAL_SOLUTIONS[0].id);

  /* Keep /services#id links working */
  useEffect(() => {
    const id = hash.slice(1);
    if (ENTERPRISE_SERVICES.some((s) => s.id === id)) {
      setActiveId(id);
      document.getElementById("capabilities")?.scrollIntoView();
    }
    if (DIGITAL_SOLUTIONS.some((s) => s.id === id)) setOpenSolution(id);
  }, [hash]);

  const active = ENTERPRISE_SERVICES.find((s) => s.id === activeId) || ENTERPRISE_SERVICES[0];
  const half = Math.ceil(ENTERPRISE_SERVICES.length / 2);
  const sides = [ENTERPRISE_SERVICES.slice(0, half), ENTERPRISE_SERVICES.slice(half)];

  /* Override digital solution images with newly generated ones */
  const solutionImage = (sol) => {
    if (sol.id === "uiux") return solUiux;
    if (sol.id === "consultancy") return solConsultancy;
    return sol.image;
  };

  const renderNode = (service, side) => {
    const on = service.id === active.id;
    return (
      <div key={service.id} className="relative flex items-center">
        <button
          type="button"
          onClick={() => setActiveId(service.id)}
          aria-pressed={on}
          className="relative z-10 flex h-full w-full items-center gap-3 rounded-full border bg-white px-3 py-3 text-left text-[13px] font-semibold leading-tight text-[#113F54] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#196482] lg:h-auto lg:px-5 lg:py-4 lg:text-[14px]"
          style={{ borderColor: on ? service.accent : "#dbe7ee", boxShadow: on ? `inset 0 0 0 1px ${service.accent}` : "none" }}
        >
          <span className="shrink-0" style={{ color: service.accent }}>
            <Sketch name={service.id} className="h-8 w-8" />
          </span>
          {service.title}
        </button>
        {/* Wire into the core panel (desktop) */}
        <span
          aria-hidden="true"
          className={`absolute top-1/2 hidden w-10 lg:block ${side === 0 ? "left-full" : "right-full"}`}
          style={{ height: on ? 3 : 1, backgroundColor: on ? service.accent : "#cfdfe8" }}
        />
      </div>
    );
  };

  return (
    <main className="relative z-10 overflow-hidden bg-white text-[#113F54]">
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="services-sketch-wobble" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" />
        </filter>
      </svg>

      {/* HERO */}
      <section className="mx-auto max-w-[1000px] px-4 pt-32 text-center sm:pt-44">
        <h1 className="text-balance text-[clamp(2.5rem,6.5vw,5rem)] font-semibold leading-[1] tracking-[-0.045em]">
          Engineering scalable software and critical digital infrastructure.
        </h1>
        <p className="mx-auto mt-7 max-w-[640px] text-[15px] leading-relaxed text-[#5b6b75] sm:text-[17px]">
          We design, architect, and deploy resilient enterprise solutions, from high-throughput cloud
          platforms and payment switch integrations to bespoke web systems built for Africa&rsquo;s most
          ambitious institutions.
        </p>
      </section>

      {/* SYSTEM MAP — six services wired into one core */}
      <section id="capabilities" className="mx-auto max-w-[1240px] scroll-mt-28 px-4 py-20 sm:px-8 lg:py-28">
        {ENTERPRISE_SERVICES.map((s) => (
          <span key={s.id} id={s.id} />
        ))}
        <div className="grid gap-3 lg:grid-cols-[250px_1fr_250px] lg:gap-10">
          <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:justify-around">
            {sides[0].map((s) => renderNode(s, 0))}
          </div>

          <article
            aria-live="polite"
            className="order-last mt-4 flex min-h-[500px] flex-col items-center justify-center rounded-[3rem] border-2 p-7 text-center sm:p-12 lg:order-none lg:mt-0"
            style={{
              borderColor: active.accent,
              backgroundImage: "radial-gradient(#d5e6ef 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <span style={{ color: active.accent }}>
              <Sketch name={active.id} className="h-24 w-24" />
            </span>
            <h2 className="mt-5 bg-white px-3 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">
              {active.title}
            </h2>
            <p className="mt-4 max-w-[520px] bg-white px-3 text-[15px] leading-7 text-[#5b6b75]">
              {active.description}
            </p>
            <div className="mt-6 flex max-w-[560px] flex-wrap justify-center gap-2">
              {active.points.map((point) => (
                <span key={point} className="rounded-lg border border-[#dbe7ee] bg-white px-3 py-2 text-[12.5px] font-medium">
                  {point}
                </span>
              ))}
            </div>
            <Link
              to="/contact/sales"
              className="mt-8 rounded-full bg-[#113F54] px-7 py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#196482]"
            >
              Discuss this service
            </Link>
          </article>

          <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:justify-around">
            {sides[1].map((s) => renderNode(s, 1))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK — four principles on one line */}
      <section id="process" className="mx-auto max-w-[1240px] scroll-mt-28 px-4 py-20 sm:px-8">
        <h2 className={`${H2} text-center`}>How we work.</h2>
        <div className="relative mt-16 grid gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-12 hidden h-[2px] bg-[#39ACE0] lg:block" />
          {PRINCIPLES.map((item) => (
            <div key={item.title} className="relative flex flex-col items-center text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#39ACE0] bg-white text-[#196482]">
                <Sketch name={item.icon} className="h-14 w-14" />
              </div>
              <h3 className="mt-6 text-[1.3rem] font-semibold tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-3 max-w-[280px] text-[14px] leading-relaxed text-[#5b6b75]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DIGITAL SOLUTIONS — expanding panels */}
      <section className="mx-auto max-w-[1240px] px-4 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className={`${H2} max-w-[560px]`}>Complete digital solutions.</h2>
        </div>
        <div className="mt-12 flex flex-col gap-3 md:h-[560px] md:flex-row">
          {DIGITAL_SOLUTIONS.map((sol) => {
            const open = sol.id === openSolution;
            return (
              <button
                key={sol.id}
                id={sol.id}
                type="button"
                aria-expanded={open}
                onClick={() => setOpenSolution(sol.id)}
                onMouseEnter={() => setOpenSolution(sol.id)}
                onFocus={() => setOpenSolution(sol.id)}
                className={`relative min-w-0 scroll-mt-32 overflow-hidden rounded-[2rem] bg-[#113F54] text-left transition-all duration-500 motion-reduce:transition-none md:h-auto md:basis-0 ${open ? "h-[420px] md:grow-[3.5]" : "h-[140px] md:grow"}`}
              >
                <img
                  src={solutionImage(sol)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover object-top"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050811]/95 via-[#050811]/40 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 block p-5 sm:p-7">
                  <span className="block text-[1.15rem] font-semibold leading-tight text-white sm:text-[1.4rem]">{sol.title}</span>
                  {open && <span className="mt-2 block max-w-[440px] text-[13.5px] leading-relaxed text-white/85">{sol.description}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* PROOF — metrics, one line across the full width */}
      <section className="mx-auto max-w-[1240px] px-4 py-20 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 text-center md:grid-cols-4">
          {METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="text-[clamp(2.75rem,6vw,4.75rem)] font-semibold leading-none tracking-[-0.05em] text-[#1092bf]">
                {metric.value}
              </p>
              <p className="mt-4 text-[13px] font-medium leading-snug sm:text-[14px]">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1240px] px-4 pb-28 pt-12 sm:px-8">
        <div className="flex flex-col items-center gap-10 pt-16 md:flex-row md:justify-between">
          <div className="max-w-[640px] text-center md:text-left">
            <h2 className="text-[clamp(3rem,9vw,7rem)] font-semibold leading-[0.95] tracking-[-0.055em]">Work with us.</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[#5b6b75]">
              Let&rsquo;s build reliable, future-proof software together. Whether you need to overhaul a
              high-volume payment processor or launch an enterprise platform, our seasoned architects are ready.
            </p>
          </div>
          <Link
            to="/contact/sales"
            className="flex h-48 w-48 shrink-0 items-center justify-center rounded-full bg-[#39ACE0] p-8 text-center text-[16px] font-semibold text-[#0B3448] transition-colors hover:bg-[#113F54] hover:text-white"
          >
            Schedule a consultation
          </Link>
        </div>
      </section>
    </main>
  );
}