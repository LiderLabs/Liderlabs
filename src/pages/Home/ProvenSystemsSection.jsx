import { Link } from "react-router";

// Using the exact file names from your screenshot
import washlabImg from "../../assets/images/washlab-bg.png"; 
import styleoImg from "../../assets/images/styleo-bg.png"; 
import taliImg from "../../assets/images/tali-bg.png";

const projects = [
  {
    title: "Washlab",
    category: "University Laundry App",
    description: "A laundry application designed for university students, making it easier to access and manage laundry services on campus.",
    image: washlabImg,
    link: "https://washlab.app",
  },
  {
    title: "Styleo",
    category: "Beauty Platform",
    description: "A beauty application designed for stylists and customers to connect around beauty and personal care services.",
    image: styleoImg,
    link: "#",
  },
  {
    title: "TALI",
    category: "Enterprise System",
    description: "A comprehensive enterprise solution built for scale and absolute reliability across multiple regions.",
    image: taliImg,
    link: "#",
  },
];

function ProvenSystemsSection() {
  return (
    <section className="bg-[#070B14] px-4 py-24 sm:px-6 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        
        {/* Header */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#1092bf]">
              Selected Works
            </span>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
              Systems we've engineered.
            </h2>
          </div>
          <Link 
            to="/clients" 
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 text-[13px] font-medium text-white transition-colors hover:bg-white/10"
          >
            View All Work
          </Link>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <a 
              key={index} 
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-white/5 bg-[#0A101D] transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1A1A]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Category Pill */}
                <div className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 backdrop-blur-md border border-white/10">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-white">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Text Container */}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-white group-hover:text-[#1092bf] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#A1A1AA] flex-1">
                  {project.description}
                </p>
                
                <div className="mt-8 flex items-center text-[12px] font-medium uppercase tracking-wider text-[#1092bf]">
                  Live Product <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ProvenSystemsSection;