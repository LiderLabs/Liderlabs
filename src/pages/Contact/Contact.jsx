import { useState } from "react";
import { Link } from "react-router";
import { CONTACT_INFO, FAQS } from "../../data/liderData";

const H2 = "text-[clamp(1.9rem,3.8vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.035em]";
const LINK = "break-all transition-colors hover:text-[#1092bf]";

const ICONS = {
  Offices: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11Z M9.500 10a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0",
  Phone: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  Email: "M3 6h18v12H3Z M3 7l9 7 9-7",
  Hours: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M12 7v5l3 2",
  Demo: "M3 5h18v12H3Z M10 8l5 3-5 3Z M8 21h8",
  Support: "M4 14v-2a8 8 0 0 1 16 0v2 M4 13h3v6H4Z M17 13h3v6h-3Z",
  Project: "M4 20l4-1L19 8l-3-3L5 16Z M14 7l3 3",
};

const ACTIONS = [
  { type: "demo", icon: "Demo", title: "Book a demo", text: "See one of our products in action." },
  { type: "support", icon: "Support", title: "Get support", text: "Report a problem or ask a question about a product." },
  { type: "project", icon: "Project", title: "Start a project", text: "Tell us what you want us to build." },
];

function Icon({ name }) {
  return (
    <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#EAF6FC] text-[#196482]">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
        <path d={ICONS[name]} />
      </svg>
    </span>
  );
}

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null);
  const tel = `tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`;

  const details = [
    ["Offices", <span>{CONTACT_INFO.address}</span>],
    ["Phone", <a href={tel} className={LINK}>{CONTACT_INFO.phone}</a>],
    ["Email", CONTACT_INFO.emails.map((e) => <a key={e} href={`mailto:${e}`} className={`block ${LINK}`}>{e}</a>)],
    ["Hours", <span>{CONTACT_INFO.hours}</span>],
  ];

  return (
    <main className="relative z-10 overflow-hidden bg-white text-[#113F54]">
      {/* HERO on a soft wash, card overlapping its edge */}
      <section className="bg-[linear-gradient(180deg,#DCF0FA_0%,#F1F9FD_100%)] px-4 pb-40 pt-32 text-center sm:pt-44">
        <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.05em]">How can we help?</h1>
        <p className="mx-auto mt-6 max-w-[580px] text-[16px] leading-8 text-[#3f5b6a]">
          Get in touch with our team for projects, product demos or support from our office in Accra.
        </p>
      </section>

      <section className="mx-auto -mt-24 max-w-[1100px] px-4">
        <div className="grid divide-y divide-[#dbe7ee] rounded-[2rem] bg-white shadow-[0_30px_70px_rgba(17,63,84,0.14)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {ACTIONS.map((action) => (
            <Link key={action.type} to={`/contact/sales?type=${action.type}`} className="group flex flex-col items-start p-8">
              <Icon name={action.icon} />
              <span className="mt-5 text-[1.5rem] font-semibold tracking-[-0.03em]">{action.title}</span>
              <span className="mb-6 mt-2 text-[15px] leading-7 text-[#5b6b75]">{action.text}</span>
              <span className="mt-auto rounded-full bg-[#113F54] px-7 py-3.5 text-[13px] font-semibold text-white transition-colors group-hover:bg-[#1092bf]">{action.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* DETAILS */}
      <section className="mx-auto max-w-[1180px] px-4 py-28 sm:px-8">
        <h2 className={`${H2} text-center`}>Get in touch</h2>
        <div className="mt-14 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#dbe7ee]">
          {details.map(([label, value]) => (
            <div key={label} className="flex flex-col items-center px-6 text-center">
              <Icon name={label} />
              <h3 className="mt-5 text-[17px] font-semibold">{label}</h3>
              <div className="mt-2 max-w-full text-[14px] leading-7 text-[#5b6b75]">{value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HUB — navy panel with inset map */}
      <section className="mx-auto max-w-[1240px] px-4">
        <div className="grid gap-4 rounded-[2.5rem] bg-[#0B3448] p-4 text-white lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col p-5 sm:p-10">
            <h2 className={`${H2} text-white`}>Our Hub in Ghana</h2>
            <p className="mt-5 text-[15px] leading-7 text-[#BCE3F4]">
              Headquartered in Accra, serving enterprise organizations and scaling institutions across West Africa and overseas.
            </p>
            <div className="mt-10 flex items-center justify-between gap-4">
              <h3 className="text-[1.35rem] font-semibold text-white">Lider Labs Center</h3>
              <span className="shrink-0 rounded-full border border-white/25 px-4 py-1.5 text-[12px] font-semibold">ACC · GH</span>
            </div>
            <p className="mt-3 text-[14px] leading-7 text-[#BCE3F4]">{CONTACT_INFO.address}</p>
            <a href={tel} className="mt-4 text-[15px] font-medium">{CONTACT_INFO.phone}</a>
            <a href="mailto:info@liderlabs.com" className="mt-2 text-[15px] font-medium">info@liderlabs.com</a>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link to="/contact/sales?type=project" className="rounded-full bg-white px-7 py-4 text-[13px] font-semibold text-[#0B3448]">Book an In-Person Meeting</Link>
              <a href={CONTACT_INFO.mapsPageUrl} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold underline underline-offset-4">Open in Maps</a>
            </div>
          </div>
          <iframe title="Lider Technologies Ltd on Google Maps" src={CONTACT_INFO.mapsEmbedUrl} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="h-full min-h-[420px] w-full rounded-[1.75rem] border-0" />
        </div>
      </section>

      {/* FAQS */}
      <section id="faq" className="mx-auto max-w-[880px] scroll-mt-28 px-4 py-28">
        <h2 className={`${H2} text-center`}>Frequently Asked Questions</h2>
        <div className="mt-14 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className={`rounded-3xl transition-colors ${isOpen ? "bg-[#EAF6FC]" : "bg-[#F6F9FB]"}`}>
                <button type="button" onClick={() => setOpenFaq(isOpen ? null : idx)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-5 px-7 py-6 text-left text-[16px] font-semibold">
                  {faq.question}
                  <span aria-hidden="true" className={`flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-xl font-normal transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                {isOpen && <p className="px-7 pb-7 text-[15px] leading-7 text-[#4a616e]">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}