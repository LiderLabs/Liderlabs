import { Link } from "react-router";
import {
  ABOUT_CAPABILITIES,
  CLIENT_LOGOS,
  ENGINEERING_PRINCIPLES,
  TEAM,
} from "../../data/liderData";

export default function About() {
  return (
    <main className="relative z-10 px-4 pb-24 pt-32 sm:px-8 sm:pt-36 lg:px-10">
      <div className="mx-auto max-w-[1240px]">
        {/* HERO */}
        <section className="mx-auto max-w-[920px] text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#38bdf8]">
            About
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,5.5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
            We build the technology that{" "}
            <span className="text-[#1092bf]">African systems run on.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[680px] text-[14px] leading-7 text-white/70 sm:text-[16px]">
            From education to health and beyond, we build software that companies
            thrive on and infrastructure that empowers ambitious businesses.
          </p>
        </section>

        {/* WHO WE ARE & WHAT SETS US APART */}
        <section className="mt-24">
          <div className="max-w-[820px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
              Who We Are
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-tight text-white">
              Driving Digital Transformation with Passion and Expertise
            </h2>
            <div className="mt-6 space-y-4 text-[14px] leading-7 text-white/70 sm:text-[15px]">
              <p>
                Lider Technologies is a premier team of expert developers,
                architects, and innovators. We are committed to delivering
                high-quality software solutions that don&apos;t just meet
                requirements, but redefine what&apos;s possible for our clients.
              </p>
              <p>
                Our approach combines deep technical proficiency with a genuine
                passion for problem-solving, ensuring that every line of code we
                write contributes to your long-term digital success across the
                African continent and beyond.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
              What Sets Us Apart
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ABOUT_CAPABILITIES.map((cap) => (
                <article
                  key={cap.title}
                  className="rounded-2xl border border-white/10 bg-[#050811]/75 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#1092bf]/50 sm:p-7"
                >
                  <h3 className="text-base font-semibold text-white sm:text-lg">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-6 text-white/65">
                    {cap.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ENGINEERING PRINCIPLES */}
        <section
          id="principles"
          className="mt-24 scroll-mt-28 rounded-3xl border border-white/10 bg-[#050811]/75 p-6 backdrop-blur-xl sm:p-10"
        >
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
                How We Work
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-[1.06] tracking-tight text-white">
                Engineering principles that guide every project
              </h2>
            </div>
            <p className="max-w-[540px] text-[13px] leading-6 text-white/65 sm:text-[14px] lg:justify-self-end">
              Good software is more than code. Our approach combines technical
              discipline, clear communication, and a long-term view of the
              systems we create.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {ENGINEERING_PRINCIPLES.map((principle) => (
              <article
                key={principle.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#1092bf]/40 sm:p-7"
              >
                <span className="block h-0.5 w-10 rounded-full bg-[#1092bf]" />
                <h3 className="mt-5 text-lg font-semibold text-white sm:text-xl">
                  {principle.title}
                </h3>
                <p className="mt-3 text-[13px] leading-6 text-white/65 sm:text-[14px]">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* LEADERSHIP & TEAM */}
        <section id="team" className="mt-24 scroll-mt-28">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
                Leadership &amp; Architects
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-tight text-white">
                The Minds Behind Lider Technologies
              </h2>
              <p className="mt-2 max-w-[640px] text-[13px] leading-6 text-white/65">
                A disciplined coalition of enterprise architects, software
                directors, and research engineers.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#050811]/75 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[1/1.05] overflow-hidden bg-[#0a1526]">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    loading="lazy"
                    className="size-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold text-white">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#38bdf8]">
                    {member.role}
                  </p>
                  <p className="mt-3 text-[12px] leading-5 text-white/65">
                    {member.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TRUSTED ECOSYSTEM */}
        <section className="mt-24">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
              Trusted Ecosystem
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold tracking-tight text-white">
              Trusted by Leading Businesses in Ghana &amp; Beyond
            </h2>
            <p className="mx-auto mt-3 max-w-[600px] text-[13px] text-white/65">
              Powering the mission-critical backbones of industry titans and
              institutions.
            </p>
          </div>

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

        {/* CAREERS CTA */}
        <section
          id="careers"
          className="mt-24 scroll-mt-28 rounded-3xl border border-[#1092bf]/30 bg-gradient-to-br from-[#0a192f]/90 via-[#050811]/90 to-[#062436]/90 px-6 py-12 text-center backdrop-blur-xl sm:px-12 sm:py-16"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
            Careers at Lider
          </p>
          <h2 className="mx-auto mt-4 max-w-[680px] text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.06] tracking-tight text-white">
            Join Our Team: Build the Future With Us
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[13px] leading-6 text-white/70 sm:text-[14px]">
            We are always looking for visionary engineers, system architects,
            and designers to build transformative digital infrastructure across
            the continent.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex h-12 w-full max-w-[230px] items-center justify-center rounded-full bg-white px-7 text-xs font-semibold text-[#050811] transition-transform duration-300 hover:scale-105 sm:w-auto"
            >
              View Open Positions
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-12 w-full max-w-[230px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-[#38bdf8] sm:w-auto"
            >
              Send Open Application
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}