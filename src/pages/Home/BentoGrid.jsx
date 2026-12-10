import { Link } from "react-router";

// Keep the images for Styleo and TALI
import styleoImg from "../../assets/images/styleo-bg.png";
import taliImg from "../../assets/images/tali-bg.png";

function BentoGrid() {
  return (
    <section className="relative bg-[#070B14] px-4 py-24 sm:px-6 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        
        {/* Section Header */}
        <div className="mb-16 max-w-[700px]">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1092bf]">
            Selected Works
          </span>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
            Software built with absolute precision.
          </h2>
          <p className="mt-6 text-[16px] leading-relaxed text-[#A1A1AA]">
            We don't just write code. We architect systems that are secure, scalable, and designed to be the backbone of your operation.
          </p>
        </div>

        {/* The Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-2">
          
          {/* Card 1: Washlab (Large - 2 columns wide) with VIDEO */}
          <Link 
            to="/clients"
            className="group relative flex flex-col justify-end overflow-hidden rounded-[2rem] border border-white/5 bg-[#0A101D] p-8 md:col-span-2 md:row-span-2 min-h-[500px]"
          >
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="h-full w-full object-cover opacity-60 transition-transform duration-1000 ease-out group-hover:scale-105"
              >
                <source src="/videos/washlab-video.mp4" type="video/mp4" />
              </video>
              {/* Dark gradient overlay to ensure text is readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A101D] via-[#0A101D]/80 to-transparent" />
            </div>
            
            <div className="relative z-10 max-w-[450px] transition-transform duration-500 ease-out group-hover:-translate-y-2">
              <span className="mb-3 inline-block rounded-full bg-[#1092bf]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#1092bf] backdrop-blur-md">
                University Laundry App
              </span>
              <h3 className="text-3xl font-bold text-white">Washlab</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                A laundry application designed for university students, making it easier to access and manage laundry services on campus.
              </p>
              <div className="mt-6 flex items-center text-[13px] font-bold uppercase tracking-wider text-white">
                View Case Study <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          </Link>

          {/* Card 2: Styleo (Top Right) */}
          <Link 
            to="/clients"
            className="group relative flex flex-col justify-end overflow-hidden rounded-[2rem] border border-white/5 bg-[#0A101D] p-8 min-h-[240px]"
          >
            <div className="absolute inset-0 z-0">
              <img
                src={styleoImg}
                alt="Styleo"
                className="h-full w-full object-cover opacity-50 transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A101D] via-[#0A101D]/60 to-transparent" />
            </div>
            <div className="relative z-10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <span className="mb-2 inline-block text-[10px] font-bold uppercase tracking-widest text-[#1092bf]">
                Beauty Platform
              </span>
              <h3 className="text-xl font-bold text-white">Styleo</h3>
            </div>
          </Link>

          {/* Card 3: TALI (Bottom Right) */}
          <Link 
            to="/clients"
            className="group relative flex flex-col justify-end overflow-hidden rounded-[2rem] border border-white/5 bg-[#0A101D] p-8 min-h-[240px]"
          >
            <div className="absolute inset-0 z-0">
              <img
                src={taliImg}
                alt="TALI"
                className="h-full w-full object-cover opacity-50 transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A101D] via-[#0A101D]/60 to-transparent" />
            </div>
            <div className="relative z-10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <span className="mb-2 inline-block text-[10px] font-bold uppercase tracking-widest text-[#1092bf]">
                Enterprise System
              </span>
              <h3 className="text-xl font-bold text-white">TALI</h3>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}

export default BentoGrid;