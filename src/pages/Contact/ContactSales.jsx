import { Link, useSearchParams } from "react-router";
import { useForm, ValidationError } from "@formspree/react";

const FORMSPREE_FORM_ID = "xbglwgdg";
const PRODUCTS = ["Washlab", "Tali", "Grid", "Porta", "Not sure"];

/* [name, label, type, options or placeholder, optional] */
const TYPES = {
  demo: {
    tab: "Book a demo",
    title: "Book a demo",
    intro: "Pick a product and a day. We will confirm the time by email.",
    button: "Request demo",
    fields: [
      ["company", "Organisation", "text", "Company or organisation"],
      ["product", "Product", "select", PRODUCTS],
      ["preferredDate", "Preferred date", "date"],
      ["notes", "Anything we should cover?", "textarea", "Optional", true],
    ],
  },
  support: {
    tab: "Get support",
    title: "Get support",
    intro: "Tell us which product and what went wrong.",
    button: "Send to support",
    fields: [
      ["product", "Product", "select", PRODUCTS],
      ["urgency", "Urgency", "select", ["Low", "Normal", "Urgent"]],
      ["problem", "What went wrong?", "textarea", "What you did, what you expected and what happened"],
    ],
  },
  project: {
    tab: "Start a project",
    title: "Start a project",
    intro: "Tell us what you want built and when you need it.",
    button: "Send project",
    fields: [
      ["company", "Organisation", "text", "Company or organisation"],
      ["workType", "Type of work", "select", ["Web app", "Mobile app", "Automation", "Security", "Networking", "Not sure"]],
      ["timeline", "Timeline", "select", ["As soon as possible", "1 to 3 months", "3 to 6 months", "Not sure"]],
      ["description", "Describe the project", "textarea", "What should it do, and for whom?"],
    ],
  },
};

/* Side panel content, one entry per tab */
const INFO = {
  demo: {
    heading: "What happens next",
    steps: [
      "Choose the product you want to see and a day that suits you.",
      "We confirm the time with you by email.",
      "A member of our team walks you through the product.",
    ],
    tipsHeading: "Good to know",
    tips: [
      "Demos cover Washlab, Tali, Grid and Porta.",
      "Not sure which one fits? Choose \u201CNot sure\u201D and we will point you in the right direction.",
    ],
  },
  support: {
    heading: "How support works",
    steps: [
      "Tell us the product and how urgent it is.",
      "Describe what you did, what you expected and what happened.",
      "Our support team replies to you by email.",
    ],
    tipsHeading: "To get help faster",
    tips: [
      "Be specific about the steps that led to the problem.",
      "Use \u201CUrgent\u201D only when something is blocking you.",
    ],
  },
  project: {
    heading: "How a project starts",
    steps: [
      "Describe what you want built and when you need it.",
      "We review your brief and reply by email.",
      "We shape the scope and next steps together.",
    ],
    tipsHeading: "Before you send",
    tips: [
      "A few clear sentences about the goal and the users is enough.",
      "Not sure what type of work it is? Choose \u201CNot sure\u201D and we will help you decide.",
    ],
  },
};

const BOX =
  "w-full rounded-xl border border-[#d2d2d7] bg-[#f5f5f7] px-4 text-sm text-[#1d1d1f] outline-none placeholder:text-[#86868b] focus:border-[#1092bf] focus:bg-white";

function Field({ field: [name, label, type, extra, optional] }) {
  const props = { id: name, name, required: !optional };
  let control;

  if (type === "select") {
    control = (
      <select {...props} defaultValue="" className={`${BOX} h-12`}>
        <option value="" disabled>Choose one</option>
        {extra.map((option) => <option key={option}>{option}</option>)}
      </select>
    );
  } else if (type === "textarea") {
    control = <textarea {...props} rows={5} minLength={optional ? undefined : 20} maxLength={2000} placeholder={extra} className={`${BOX} py-3 leading-6`} />;
  } else {
    const today = new Date().toLocaleDateString("en-CA");
    control = (
      <input
        {...props}
        type={type}
        placeholder={extra}
        min={type === "date" ? today : undefined}
        maxLength={254}
        autoComplete={{ fullName: "name", email: "email", company: "organization" }[name]}
        className={`${BOX} h-12`}
      />
    );
  }

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-[13px] font-semibold text-[#1d1d1f]">
        {label} {optional && <span className="font-normal text-[#86868b]">(optional)</span>}
      </label>
      {control}
    </div>
  );
}

function RequestForm({ type }) {
  const { fields, button, tab } = TYPES[type];
  const [state, handleSubmit, reset] = useForm(FORMSPREE_FORM_ID);

  if (state.succeeded) {
    return (
      <div role="status" className="py-10">
        <h2 className="text-3xl font-semibold text-[#1d1d1f]">Message received.</h2>
        <p className="mt-4 text-sm leading-7 text-[#1d1d1f]/70">Thank you. Our team will get back to you by email.</p>
        <button type="button" onClick={reset} className="mt-8 h-11 rounded-full bg-[#0B3448] px-7 text-xs font-semibold text-white transition-colors hover:bg-[#113F54]">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="_subject" value={`Website request: ${tab}`} />
      <input type="hidden" name="requestType" value={tab} />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="grid gap-5 md:grid-cols-2">
        <Field field={["fullName", "Full name", "text", "Kwame Mensah"]} />
        <Field field={["email", "Email", "email", "kwame@company.com"]} />
      </div>
      {fields.map((field) => <Field key={field[0]} field={field} />)}
      <ValidationError errors={state.errors} className="text-xs text-red-600" />

      {state.errors && !state.submitting && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          We couldn&apos;t send your message. Your details are still here, so please try again.
        </p>
      )}

      <button type="submit" disabled={state.submitting} className="h-12 rounded-full bg-[#0B3448] px-8 text-xs font-semibold text-white transition-colors hover:bg-[#113F54] disabled:opacity-65">
        {state.submitting ? "Sending..." : button}
      </button>
    </form>
  );
}

function InfoPanel({ type }) {
  const { heading, steps, tipsHeading, tips } = INFO[type];

  return (
    <aside aria-label={heading} className="rounded-2xl bg-[#f5f5f7] p-6 sm:p-8 lg:self-start">
      <h2 className="text-[1.25rem] font-semibold tracking-[-0.02em] text-[#1d1d1f]">{heading}</h2>

      <ol className="mt-6 space-y-5">
        {steps.map((step, i) => (
          <li key={step} className="flex items-start gap-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B3448] text-[12px] font-semibold text-white">
              {i + 1}
            </span>
            <p className="pt-0.5 text-[14px] leading-relaxed text-[#1d1d1f]/80">{step}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 border-t border-[#d2d2d7] pt-6">
        <h3 className="text-[13px] font-semibold text-[#1d1d1f]">{tipsHeading}</h3>
        <ul className="mt-3 space-y-2.5">
          {tips.map((tip) => (
            <li key={tip} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#86868b]">
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1092bf]" aria-hidden="true" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-8 text-[13px] text-[#86868b]">
        Prefer email?{" "}
        <a href="mailto:info@liderlabs.com" className="font-medium text-[#1d1d1f] underline underline-offset-4">
          info@liderlabs.com
        </a>
      </p>
    </aside>
  );
}

export default function ContactSales() {
  const [params] = useSearchParams();
  const requested = params.get("type");
  const type = Object.hasOwn(TYPES, requested ?? "") ? requested : "project";
  const { title, intro } = TYPES[type];

  return (
    /* Solid white page. min-h-screen + bg-white sit on top of the site's background video. */
    <main className="relative z-10 min-h-screen bg-white px-4 pb-24 pt-32 sm:px-8 sm:pt-36 lg:px-10">
      <div className="mx-auto max-w-[1220px]">
        <div>
          <h1 className="text-[clamp(2.4rem,5.5vw,3.75rem)] font-semibold leading-none tracking-[-0.045em] text-[#1d1d1f]">{title}</h1>
          <p className="mt-6 max-w-[520px] text-[15px] leading-7 text-[#1d1d1f]/70">{intro}</p>
        </div>

        {/* White card: form on the left, info for the selected tab on the right */}
        <div className="mt-10 rounded-3xl border border-[#e5e5ea] bg-white p-5 shadow-[0_24px_60px_-36px_rgba(11,52,72,0.35)] sm:p-8 lg:mt-12 lg:p-10">
          <nav aria-label="Request type" className="grid grid-cols-3 gap-1 rounded-2xl bg-[#f5f5f7] p-1 lg:max-w-[560px]">
            {Object.entries(TYPES).map(([key, item]) => (
              <Link
                key={key}
                to={`?type=${key}`}
                replace
                aria-current={key === type ? "page" : undefined}
                className={`flex items-center justify-center rounded-xl px-2 py-3 text-center text-[12.5px] font-semibold leading-tight transition-colors ${
                  key === type ? "bg-[#0B3448] text-white" : "text-[#1d1d1f]/70 hover:text-[#1d1d1f]"
                }`}
              >
                {item.tab}
              </Link>
            ))}
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
            <RequestForm key={type} type={type} />
            <InfoPanel key={`info-${type}`} type={type} />
          </div>
        </div>
      </div>
    </main>
  );
}