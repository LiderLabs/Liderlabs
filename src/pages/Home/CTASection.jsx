import { Link } from "react-router";

function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#070B14] px-4 py-32 sm:px-6 md:px-8 md:py-40">
      
      {/* Massive, soft glow in the center to draw the eye */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] max-w-full rounded-full bg-[#1092bf]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1000px] text-center">
        
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-white">
          Ready to build the <br className="hidden sm:block" />
          <span className="text-[#1092bf]">invisible architecture?</span>
        </h2>
        
        <p className="mx-auto mt-8 max-w-[600px] text-[16px] leading-relaxed text-[#A1A1AA] sm:text-[18px]">
          Let's discuss how we can engineer custom software, enterprise platforms, and digital infrastructure for your business.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/contact"
            className="inline-flex h-14 items-center justify-center rounded-full bg-white px-10 text-[15px] font-semibold text-[#070B14] transition-transform duration-300 hover:scale-105"
          >
            Start a Project
          </Link>
          <Link
            to="/contact/sales"
            className="inline-flex h-14 items-center justify-center rounded-full border border-white/10 bg-white/5 px-10 text-[15px] font-medium text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/10"
          >
            Contact Sales
          </Link>
        </div>

      </div>
    </section>
  );
}

export default CTASection;