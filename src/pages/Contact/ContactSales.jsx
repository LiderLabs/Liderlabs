import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";

const FORMSPREE_FORM_ID = "xbglwgdg";

const benefits = [
  "Talk through your project or idea",
  "Find the right product or approach",
  "Get a clear scope and next steps",
];

const initialFormData = {
  fullName: "",
  email: "",
  company: "",
  companySize: "1-9",
  requirements: "",
};

const fieldOrder = ["fullName", "email", "requirements"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(name, value) {
  const cleanValue = value.trim();

  switch (name) {
    case "fullName":
      if (!cleanValue) return "Please enter your name.";
      if (cleanValue.length < 2) return "Please enter at least 2 characters.";
      if (cleanValue.length > 80) return "Please keep your name under 80 characters.";
      return "";

    case "email":
      if (!cleanValue) return "Please enter your work email.";
      if (!emailPattern.test(cleanValue)) return "Please enter a valid email address.";
      return "";

    case "requirements":
      if (!cleanValue) return "Tell us a little about what you need.";
      if (cleanValue.length < 20) {
        return "Please provide at least 20 characters so we can understand your project.";
      }
      return "";

    default:
      return "";
  }
}

function validateForm(formData) {
  return {
    fullName: validateField("fullName", formData.fullName),
    email: validateField("email", formData.email),
    requirements: validateField("requirements", formData.requirements),
  };
}

export default function ContactSales() {
  const [formData, setFormData] = useState(initialFormData);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formspreeState, handleFormspreeSubmit, resetFormspree] =
    useForm(FORMSPREE_FORM_ID);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));

    setFieldErrors((current) => {
      if (!current[name]) return current;
      return { ...current, [name]: validateField(name, value) };
    });
  };

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    const errors = validateForm(formData);
    const hasErrors = Object.values(errors).some(Boolean);

    if (hasErrors) {
      event.preventDefault();
      setFieldErrors(errors);

      const firstInvalidField = fieldOrder.find((field) => errors[field]);
      if (firstInvalidField) {
        requestAnimationFrame(() => {
          form.elements.namedItem(firstInvalidField)?.focus();
        });
      }
      return;
    }

    setFieldErrors({});
    handleFormspreeSubmit(event);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setFieldErrors({});
    resetFormspree();
  };

  const hasSubmissionError =
    Boolean(formspreeState.errors) &&
    !formspreeState.submitting &&
    !formspreeState.succeeded;

  const firstName = formData.fullName.trim().split(/\s+/)[0] || "there";

  return (
    <main className="relative z-10 px-4 pb-24 pt-32 sm:px-8 sm:pt-36 lg:px-10">
      <div className="mx-auto grid max-w-[1220px] gap-12 lg:grid-cols-[0.78fr_1.12fr] lg:gap-16">
        {/* LEFT COLUMN */}
        <div className="lg:pt-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#38bdf8]">
            Contact
          </p>
          <h1 className="mt-4 text-[clamp(2.4rem,5.5vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white">
            Contact sales
          </h1>

          <div className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3.5 text-[14px] font-medium text-white/85 md:text-[15px]"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#1092bf]/40 bg-[#1092bf]/15 text-[#38bdf8]">
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="size-3.5"
                    aria-hidden="true"
                  >
                    <path
                      d="m3.2 8.3 2.8 2.8 6-6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <p className="mt-9 text-[13px] leading-6 text-white/60 md:text-[14px]">
            Already using our products?{" "}
            <a
              href="mailto:info@liderlabs.com"
              className="font-medium text-white underline underline-offset-4 transition-colors hover:text-[#38bdf8]"
            >
              Contact support
            </a>
          </p>

          <div className="my-9 h-px bg-white/10" />

          <div className="rounded-2xl border border-white/10 bg-[#050811]/75 px-5 py-5 backdrop-blur-xl md:px-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#38bdf8]">
              Enterprise Standard
            </p>
            <p className="mt-2.5 max-w-[420px] text-[13px] leading-6 text-white/75">
              Trusted by banking, telecom, and government institutions across
              Ghana and West Africa for mission-critical engineering.
            </p>
          </div>
        </div>

        {/* RIGHT FORM CARD */}
        <div className="rounded-3xl border border-white/15 bg-[#050811]/85 p-5 backdrop-blur-2xl sm:p-8 lg:p-10">
          {formspreeState.succeeded ? (
            <div className="flex min-h-[420px] flex-col justify-center">
              <div className="flex size-12 items-center justify-center rounded-full border border-[#1092bf]/40 bg-[#1092bf]/15 text-[#38bdf8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-6"
                  aria-hidden="true"
                >
                  <path
                    d="m6 12.5 4 4L18 8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38bdf8]">
                Message received
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
                Thanks, {firstName}.
              </h2>
              <p className="mt-4 max-w-[460px] text-sm leading-7 text-white/70">
                We&apos;ve received your message. Our team will review your
                requirements and get back to you as soon as possible.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-white px-7 text-xs font-semibold text-[#050811] transition-transform hover:scale-105"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-semibold tracking-tight text-white md:text-[28px]">
                Tell us how we can help
              </h2>

              <form onSubmit={handleSubmit} noValidate className="mt-8">
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] size-px overflow-hidden opacity-0"
                />

                <div aria-live="polite" aria-atomic="true" className="sr-only">
                  {formspreeState.submitting ? "Sending message." : ""}
                </div>

                {/* FULL NAME */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-xs font-semibold text-white/85 md:text-[13px]"
                  >
                    Full name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="Kwame Mensah"
                    required
                    maxLength={80}
                    aria-invalid={fieldErrors.fullName ? true : undefined}
                    aria-describedby={
                      fieldErrors.fullName ? "fullName-error" : undefined
                    }
                    className={`h-12 w-full rounded-xl border bg-[#0a1020] px-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 ${
                      fieldErrors.fullName
                        ? "border-red-400 focus:border-red-400"
                        : "border-white/15 focus:border-[#1092bf]"
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p id="fullName-error" role="alert" className="mt-2 text-xs text-red-400">
                      {fieldErrors.fullName}
                    </p>
                  )}
                  <ValidationError
                    field="fullName"
                    prefix="Full name"
                    errors={formspreeState.errors}
                    className="mt-2 text-xs text-red-400"
                  />
                </div>

                {/* EMAIL */}
                <div className="mt-5">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold text-white/85 md:text-[13px]"
                  >
                    Work email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    inputMode="email"
                    placeholder="kwame@company.com"
                    required
                    maxLength={254}
                    aria-invalid={fieldErrors.email ? true : undefined}
                    aria-describedby={fieldErrors.email ? "email-error" : undefined}
                    className={`h-12 w-full rounded-xl border bg-[#0a1020] px-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 ${
                      fieldErrors.email
                        ? "border-red-400 focus:border-red-400"
                        : "border-white/15 focus:border-[#1092bf]"
                    }`}
                  />
                  {fieldErrors.email && (
                    <p id="email-error" role="alert" className="mt-2 text-xs text-red-400">
                      {fieldErrors.email}
                    </p>
                  )}
                  <ValidationError
                    field="email"
                    prefix="Email"
                    errors={formspreeState.errors}
                    className="mt-2 text-xs text-red-400"
                  />
                </div>

                {/* COMPANY & SIZE */}
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="company"
                      className="mb-2 block text-xs font-semibold text-white/85 md:text-[13px]"
                    >
                      Company{" "}
                      <span className="font-normal text-white/45">(optional)</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      autoComplete="organization"
                      placeholder="Company or organisation"
                      maxLength={120}
                      className="h-12 w-full rounded-xl border border-white/15 bg-[#0a1020] px-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#1092bf]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="companySize"
                      className="mb-2 block text-xs font-semibold text-white/85 md:text-[13px]"
                    >
                      Company size
                    </label>
                    <div className="relative">
                      <select
                        id="companySize"
                        name="companySize"
                        value={formData.companySize}
                        onChange={handleChange}
                        className="h-12 w-full appearance-none rounded-xl border border-white/15 bg-[#0a1020] px-4 pr-10 text-sm text-white outline-none transition-colors focus:border-[#1092bf]"
                      >
                        <option value="1-9" className="bg-[#0a1020] text-white">
                          1–9 people
                        </option>
                        <option value="10-49" className="bg-[#0a1020] text-white">
                          10–49 people
                        </option>
                        <option value="50-99" className="bg-[#0a1020] text-white">
                          50–99 people
                        </option>
                        <option value="100-249" className="bg-[#0a1020] text-white">
                          100–249 people
                        </option>
                        <option value="250+" className="bg-[#0a1020] text-white">
                          250+ people
                        </option>
                      </select>
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-white/50"
                      >
                        <path
                          d="m6 8 4 4 4-4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* REQUIREMENTS */}
                <div className="mt-5">
                  <div className="mb-2 flex items-end justify-between gap-4">
                    <label
                      htmlFor="requirements"
                      className="block text-xs font-semibold text-white/85 md:text-[13px]"
                    >
                      Tell us about your requirements
                    </label>
                    {formData.requirements.length > 0 && (
                      <span className="text-[11px] text-white/45">
                        {formData.requirements.length}/2000
                      </span>
                    )}
                  </div>
                  <textarea
                    id="requirements"
                    name="requirements"
                    rows={5}
                    value={formData.requirements}
                    onChange={handleChange}
                    placeholder="I'm interested in..."
                    required
                    maxLength={2000}
                    aria-invalid={fieldErrors.requirements ? true : undefined}
                    aria-describedby={
                      fieldErrors.requirements ? "requirements-error" : undefined
                    }
                    className={`min-h-[140px] w-full resize-y rounded-xl border bg-[#0a1020] p-4 text-sm leading-6 text-white outline-none transition-colors placeholder:text-white/30 ${
                      fieldErrors.requirements
                        ? "border-red-400 focus:border-red-400"
                        : "border-white/15 focus:border-[#1092bf]"
                    }`}
                  />
                  {fieldErrors.requirements && (
                    <p
                      id="requirements-error"
                      role="alert"
                      className="mt-2 text-xs text-red-400"
                    >
                      {fieldErrors.requirements}
                    </p>
                  )}
                  <ValidationError
                    field="requirements"
                    prefix="Requirements"
                    errors={formspreeState.errors}
                    className="mt-2 text-xs text-red-400"
                  />
                </div>

                {hasSubmissionError && (
                  <div
                    role="alert"
                    className="mt-5 rounded-xl border border-red-500/30 bg-red-950/50 px-4 py-3.5"
                  >
                    <p className="text-xs font-semibold text-red-200">
                      We couldn&apos;t send your message right now.
                    </p>
                    <p className="mt-1 text-xs text-red-300/80">
                      Your information is still here. Please try again.
                    </p>
                  </div>
                )}

                <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-white/55">
                    You can also email us at{" "}
                    <a
                      href="mailto:info@liderlabs.com"
                      className="font-medium text-white underline underline-offset-4 hover:text-[#38bdf8]"
                    >
                      info@liderlabs.com
                    </a>
                  </p>

                  <button
                    type="submit"
                    disabled={formspreeState.submitting}
                    className="inline-flex h-12 min-w-[160px] items-center justify-center rounded-full bg-white px-7 text-xs font-semibold text-[#050811] transition-transform duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {formspreeState.submitting ? "Sending..." : "Send message"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </main>
  );
}