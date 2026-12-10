import { useState } from "react";
import { Link, useLocation } from "react-router";
import {
  APPROACHES,
  CLIENT_LOGOS,
  DEV_STEPS,
  DIGITAL_SOLUTIONS,
  ENTERPRISE_SERVICES,
  METRICS,
} from "../../data/liderData";

export default function Services() {
  const { hash } = useLocation();
  const [activeSolutionIdx, setActiveSolutionIdx] = useState(0);
  const currentSolution =
    DIGITAL_SOLUTIONS[activeSolutionIdx] || DIGITAL_SOLUTIONS[0];

  return (
    <main className="relative z-10 px-4 pb-24 pt-32 sm:px-8 sm:pt-36 lg:px-10">
      <div className="mx-auto max-w-[1240px]">
        {/* HERO */}
        <section className="mx-auto max-w-[960px] text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#38bdf8]">
            Services &amp; Capabilities
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,5.5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
            Engineering Scalable Software{" "}
            <span className="block text-[#1092bf]">
              &amp; Critical Digital Infrastructure.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[720px] text-[14px] leading-7 text-white/70 sm:text-[16px]">
            We design, architect, and deploy resilient enterprise solutions, from
            high-throughput cloud platforms and national payment switch
            integrations to bespoke web systems tailored for Africa&apos;s most
            ambitious institutions.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/contact/sales"
              className="inline-flex h-12 w-full max-w-[250px] items-center justify-center rounded-full bg-white px-7 text-xs font-semibold text-[#050811] transition-transform duration-300 hover:scale-105 sm:w-auto"
            >
              Schedule a consultation
            </Link>
            <a
              href="#capabilities"
              className="inline-flex h-12 w-full max-w-[250px] items-center justify-center rounded-full border border-white/15 bg-[#050811]/60 px-7 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-[#1092bf] sm:w-auto"
            >
              Explore Capabilities
            </a>
          </div>
        </section>

        {/* ENTERPRISE SYSTEMS (6 Disciplines — deep-linkable from Home stop cards) */}
        <section id="capabilities" className="mt-24 scroll-mt-28">
          <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
                Specialized Disciplines
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-tight text-white">
                End-to-End Enterprise Systems
              </h2>
            </div>
            <p className="max-w-[520px] text-[13px] leading-6 text-white/65 lg:justify-self-end">
              Modular, resilient, and built to scale under critical operational
              pressure. Explore how our technology teams help organizations
              build secure, connected, and efficient digital environments.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ENTERPRISE_SERVICES.map((service) => {
              const isTargeted = hash === `#${service.id}`;
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className={[
                    "flex scroll-mt-32 flex-col justify-between rounded-2xl border bg-[#050811]/75 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#1092bf]/50 sm:p-7",
                    isTargeted
                      ? "border-[#38bdf8] shadow-[0_0_40px_rgba(56,189,248,0.2)]"
                      : "border-white/10",
                  ].join(" ")}
                >
                  <div>
                    <span className="inline-block border-b border-[#1092bf] pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
                      {service.category}
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-6 text-white/65">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[12px] text-white/75">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: service.accent }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* COMPLETE DIGITAL SOLUTIONS (Interactive Product Story) */}
        <section className="mt-24 rounded-3xl border border-white/10 bg-[#050811]/75 p-6 backdrop-blur-xl sm:p-10">
          <div className="max-w-[660px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
              Digital Craftsmanship
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-[1.06] tracking-tight text-white">
              Complete digital solutions for modern businesses
            </h2>
            <p className="mt-3 text-[13px] leading-6 text-white/65 sm:text-[14px]">
              From idea to impact, we design, build, and support digital products
              that drive real growth.
            </p>
          </div>

          <div className="mt-9 grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-3">
              {DIGITAL_SOLUTIONS.map((sol, idx) => {
                const isActive = activeSolutionIdx === idx;
                return (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => setActiveSolutionIdx(idx)}
                    className={[
                      "w-full rounded-2xl border p-5 text-left transition-all duration-300",
                      isActive
                        ? "border-[#1092bf]/60 bg-[#1092bf]/15"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25",
                    ].join(" ")}
                  >
                    <h3 className="text-base font-semibold text-white">
                      {sol.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-white/65">
                      {sol.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#070b14] p-3">
              <img
                src={currentSolution.image}
                alt={`${currentSolution.title} showcase`}
                className="aspect-[16/10] w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </section>

        {/* OUR APPROACH */}
        <section className="mt-24">
          <h2 className="text-center text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-tight text-white">
            Our approach
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {APPROACHES.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#050811]/75 p-7 text-center backdrop-blur-xl"
              >
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-[13px] leading-6 text-white/65">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* DEVELOPMENT PROCESS */}
        <section className="mt-24 rounded-3xl border border-white/10 bg-[#050811]/75 p-6 backdrop-blur-xl sm:p-10">
          <h2 className="text-center text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-tight text-white">
            How does the development process look like?
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {DEV_STEPS.map((step) => (
              <article
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center"
              >
                <span className="mx-auto block h-0.5 w-10 rounded-full bg-[#1092bf]" />
                <h3 className="mt-5 text-base font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-[12px] leading-6 text-white/65 sm:text-[13px]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* PROOF & METRICS */}
        <section className="mt-24">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/10 bg-[#050811]/70 px-4 py-6 text-center backdrop-blur-xl"
              >
                <p className="text-3xl font-bold text-[#38bdf8] sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <h2 className="text-[clamp(1.65rem,3.2vw,2.4rem)] font-semibold tracking-tight text-white">
              Trusted by Leading Businesses in Ghana &amp; Beyond
            </h2>
            <p className="mx-auto mt-3 max-w-[580px] text-[13px] text-white/65">
              Powering transactional reliability for banks, telcos, and growing enterprises.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {CLIENT_LOGOS.map((client, idx) => (
              <div
                key={client.name}
                className={[
                  "flex h-16 items-center justify-center rounded-xl border border-white/15 bg-white/95 px-3",
                  idx === CLIENT_LOGOS.length - 1 ? "col-span-2 sm:col-span-1" : "",
                ].join(" ")}
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  loading="lazy"
                  className="max-h-8 max-w-full object-contain"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/clients"
              className="text-xs font-semibold uppercase tracking-wider text-[#38bdf8] hover:text-white"
            >
              Explore client case studies
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-24 rounded-3xl border border-[#1092bf]/30 bg-gradient-to-br from-[#0a192f]/90 via-[#050811]/90 to-[#062436]/90 px-6 py-12 text-center backdrop-blur-xl sm:px-12 sm:py-16">
          <h2 className="text-[clamp(2rem,4.5vw,3.2rem)] font-semibold tracking-tight text-white">
            Work with us
          </h2>
          <p className="mt-3 text-sm font-medium text-[#38bdf8]">
            Let&apos;s build reliable, future-proof software together!
          </p>
          <p className="mx-auto mt-3 max-w-[580px] text-[13px] leading-6 text-white/70">
            Whether you need to overhaul a high-volume payment processor or launch an enterprise platform, our seasoned architects are ready.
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
    </main>
  );
}