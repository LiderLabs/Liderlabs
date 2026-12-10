import { useState } from "react";
import { Link } from "react-router";
import { CONTACT_INFO, CONTACT_STATS, FAQS } from "../../data/liderData";

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <main className="relative z-10 px-4 pb-24 pt-32 sm:px-8 sm:pt-36 lg:px-10">
      <div className="mx-auto max-w-[1220px]">
        {/* OVERVIEW & QUICK ACTIONS */}
        <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#38bdf8]">
              Contact
            </p>
            <h1 className="mt-4 text-[clamp(2.25rem,5.2vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
              How can we help?
            </h1>
            <p className="mt-4 max-w-[540px] text-[14px] leading-7 text-white/70 sm:text-[15px]">
              Get in touch with our team for projects, product enquiries,
              onboarding or support from our office in Accra.
            </p>

            <h2 className="mt-9 text-base font-semibold text-white">
              Get in touch
            </h2>

            <div className="mt-4 space-y-3">
              {/* Office */}
              <div className="grid grid-cols-[72px_1fr] items-center gap-3 rounded-xl border border-white/10 bg-[#050811]/75 px-4 py-3.5 backdrop-blur-xl sm:grid-cols-[90px_1fr]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                  Offices
                </span>
                <span className="min-w-0 break-words text-[13px] text-white/85">
                  {CONTACT_INFO.address}
                </span>
              </div>

              {/* Phone */}
              <div className="grid grid-cols-[72px_1fr] items-center gap-3 rounded-xl border border-white/10 bg-[#050811]/75 px-4 py-3.5 backdrop-blur-xl sm:grid-cols-[90px_1fr]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                  Phone
                </span>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                  className="text-[13px] text-white/85 transition-colors hover:text-[#38bdf8]"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>

              {/* Email */}
              <div className="grid grid-cols-[72px_1fr] items-center gap-3 rounded-xl border border-white/10 bg-[#050811]/75 px-4 py-3.5 backdrop-blur-xl sm:grid-cols-[90px_1fr]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                  Email
                </span>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-white/85">
                  {CONTACT_INFO.emails.map((email, idx) => (
                    <span key={email} className="inline-flex items-center gap-3">
                      <a
                        href={`mailto:${email}`}
                        className="transition-colors hover:text-[#38bdf8]"
                      >
                        {email}
                      </a>
                      {idx === 0 && <span className="text-white/30">·</span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hours */}
              <div className="grid grid-cols-[72px_1fr] items-center gap-3 rounded-xl border border-white/10 bg-[#050811]/75 px-4 py-3.5 backdrop-blur-xl sm:grid-cols-[90px_1fr]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                  Hours
                </span>
                <span className="text-[13px] text-white/85">
                  {CONTACT_INFO.hours}
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <div className="inline-flex min-h-10 items-center gap-2.5 rounded-full border border-white/10 bg-[#050811]/75 px-4 py-2 text-xs text-white/80 backdrop-blur-md">
                <span className="size-2 rounded-full bg-[#38bdf8]" />
                {CONTACT_INFO.responseTime}
              </div>
              <div className="inline-flex min-h-10 items-center gap-2.5 rounded-full border border-white/10 bg-[#050811]/75 px-4 py-2 text-xs text-white/80 backdrop-blur-md">
                <span className="size-2 rounded-full bg-[#2dd4bf]" />
                {CONTACT_INFO.nda}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                to="/contact/sales"
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#050811]/75 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#1092bf]/60"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-[#38bdf8]">
                    Sales
                  </h3>
                  <p className="mt-3 text-[13px] leading-6 text-white/65">
                    Talk to us about a project, pricing, or a product for your
                    organisation.
                  </p>
                </div>
                <span className="mt-6 inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38bdf8]">
                  Contact Sales
                </span>
              </Link>

              <a
                href="mailto:info@liderlabs.com"
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#050811]/75 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#1092bf]/60"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-[#38bdf8]">
                    Support
                  </h3>
                  <p className="mt-3 text-[13px] leading-6 text-white/65">
                    Already using our products? Ask questions, report problems,
                    or leave feedback.
                  </p>
                </div>
                <span className="mt-6 inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38bdf8]">
                  Email Support
                </span>
              </a>
            </div>

            <div className="rounded-2xl border border-[#1092bf]/25 bg-[#0a1526]/80 p-6 backdrop-blur-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38bdf8]">
                Rapid Deployment Dispatch
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {CONTACT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-[#050811]/80 px-3 py-5 text-center"
                  >
                    <p className="text-2xl font-bold text-[#38bdf8] sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[11px] text-white/60">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PHYSICAL HUB */}
        <section className="mt-24">
          <div className="grid gap-5 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
                Physical Presence
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold tracking-tight text-white">
                Our Hub in Ghana
              </h2>
            </div>
            <p className="max-w-[460px] text-[13px] leading-6 text-white/65 lg:justify-self-end">
              Headquartered in Accra, serving enterprise organizations and
              scaling institutions across West Africa and overseas.
            </p>
          </div>

          <div className="mt-9 overflow-hidden rounded-3xl border border-white/10 bg-[#050811]/80 backdrop-blur-xl">
            <div className="grid lg:grid-cols-[1.25fr_0.85fr]">
              <div className="relative min-h-[300px] bg-[#070b14] sm:min-h-[360px] lg:min-h-[400px]">
                <iframe
                  title="Lider Technologies Ltd on Google Maps"
                  src={CONTACT_INFO.mapsEmbedUrl}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 size-full border-0 opacity-90"
                />
                <a
                  href={CONTACT_INFO.mapsPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute left-4 top-4 z-10 inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-[#050811]/85 px-4 text-xs font-semibold text-white backdrop-blur-md transition-transform hover:scale-105"
                >
                  Open in Maps
                </a>
              </div>

              <div className="flex flex-col p-6 sm:p-8 lg:p-9">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold text-white">
                    Lider Labs Center
                  </h3>
                  <span className="shrink-0 rounded-full border border-[#1092bf]/40 bg-[#1092bf]/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#38bdf8]">
                    ACC · GH
                  </span>
                </div>

                <p className="mt-4 text-[13px] leading-6 text-white/65">
                  {CONTACT_INFO.address}
                </p>

                <div className="mt-6 space-y-3 text-[13px] text-white/80">
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                    className="block transition-colors hover:text-[#38bdf8]"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                  <a
                    href="mailto:info@liderlabs.com"
                    className="block transition-colors hover:text-[#38bdf8]"
                  >
                    info@liderlabs.com
                  </a>
                </div>

                <div className="mt-auto pt-8">
                  <Link
                    to="/contact/sales"
                    className="inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-6 text-xs font-semibold text-[#050811] transition-transform hover:scale-[1.02]"
                  >
                    Book an In-Person Meeting
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQS */}
        <section id="faq" className="mx-auto mt-24 max-w-[880px] scroll-mt-28">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
              Answers for Procurement &amp; Tech Leads
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.65rem)] font-semibold tracking-tight text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <article
                  key={faq.question}
                  className={[
                    "overflow-hidden rounded-2xl border bg-[#050811]/75 backdrop-blur-xl transition-colors",
                    isOpen ? "border-[#1092bf]/60" : "border-white/10",
                  ].join(" ")}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-7"
                  >
                    <span className="text-sm font-semibold text-white sm:text-[15px]">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={[
                        "shrink-0 text-lg font-medium text-[#38bdf8] transition-transform duration-300",
                        isOpen ? "rotate-45" : "",
                      ].join(" ")}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pb-5 pt-4 sm:px-7">
                      <p className="text-[13px] leading-6 text-white/70 sm:text-[14px]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}