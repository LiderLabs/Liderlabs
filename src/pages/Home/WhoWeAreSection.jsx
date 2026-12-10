import { Link } from "react-router";

function WhoWeAreSection() {
  return (
    <section className="relative overflow-hidden bg-[#070B14] px-4 py-24 sm:px-6 md:px-8 md:py-32">
      
      {/* Subtle background glow to separate it from the section above */}
      <div className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1092bf]/5 blur-[100px]" />

      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
          
          {/* Left Side: Massive Heading */}
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#1092bf]">
              Who We Are
            </span>
            <h2 className="mt-6 text-[clamp(2.5rem,4vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
              We are the architects behind the software.
            </h2>
          </div>

          {/* Right Side: The Copy & Link */}
          <div className="flex flex-col justify-center">
            <p className="text-[16px] leading-relaxed text-[#A1A1AA] sm:text-[18px]">
              Lider Technologies is not a standard agency. We are a premier team of expert developers, systems architects, and innovators. We are committed to delivering high-quality software solutions that don't just meet requirements—they redefine what's possible for our clients.
            </p>
            
            <p className="mt-6 text-[16px] leading-relaxed text-[#A1A1AA] sm:text-[18px]">
              Our approach combines deep technical proficiency with a genuine passion for problem-solving, ensuring that every line of code we write contributes to your long-term digital success across the African continent and beyond.
            </p>

            <div className="mt-10">
              <Link 
                to="/about" 
                className="inline-flex items-center text-[14px] font-medium text-white transition-colors hover:text-[#1092bf]"
              >
                Discover our philosophy 
                <span aria-hidden="true" className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default WhoWeAreSection;