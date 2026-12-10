import { Link } from "react-router";

function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070B14] px-4 pt-32 pb-20 sm:px-6 md:px-8">
      
      {/* 1. THE CINEMATIC VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-50"
        >
          {/* Path to the video in the public folder */}
          <source src="/videos/bento-server.mp4" type="video/mp4" />
        </video>
      </div>
      
      {/* 2. THE DARK GRADIENT MASKS (Crucial for readability) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#070B14]/80 via-[#070B14]/40 to-[#070B14]" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#070B14_80%)]" />

      {/* 3. THE CONTENT */}
      <div className="relative z-10 mx-auto flex max-w-[1000px] flex-col items-center text-center">
        
        <h1 className="max-w-[900px] text-[clamp(3rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
          We engineer the invisible <br className="hidden sm:block" />
          architecture of <span className="text-[#1092bf]">modern business.</span>
        </h1>

        <p className="mt-8 max-w-[600px] text-[16px] leading-relaxed text-[#A1A1AA] sm:text-[18px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
          Lider Technologies builds custom software, enterprise platforms, and digital infrastructure for the world's most ambitious companies.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            to="/contact"
            className="inline-flex h-14 items-center justify-center rounded-full bg-white px-10 text-[15px] font-semibold text-[#070B14] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            Start a Project
          </Link>
          <Link
            to="/services"
            className="inline-flex h-14 items-center justify-center rounded-full border border-white/10 bg-white/5 px-10 text-[15px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/10"
          >
            View Expertise
          </Link>
        </div>

      </div>
    </section>
  );
}

export default HeroSection;