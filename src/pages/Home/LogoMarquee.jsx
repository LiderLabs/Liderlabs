import unicreditLogo from "../../assets/logos/clients/client-logo-1.png";
import gcbLogo from "../../assets/logos/clients/client-logo-2.png";
import umbLogo from "../../assets/logos/clients/client-logo-3.png";
import unicreditSecondLogo from "../../assets/logos/clients/client-logo-4.png";
import enterpriseLogo from "../../assets/logos/clients/client-logo-5.png";
import transitionsLogo from "../../assets/logos/clients/client-logo-6.png";
import visualSoftwareLogo from "../../assets/logos/clients/client-logo-7.png";
import endsightLogo from "../../assets/logos/clients/client-logo-8.png";

const clients = [
  { name: "UniCredit", logo: unicreditLogo },
  { name: "GCB Bank", logo: gcbLogo },
  { name: "Universal Merchant Bank", logo: umbLogo },
  { name: "UniCredit", logo: unicreditSecondLogo },
  { name: "Enterprise Life", logo: enterpriseLogo },
  { name: "Transitions", logo: transitionsLogo },
  { name: "Visual Software", logo: visualSoftwareLogo },
  { name: "Endsight Consulting", logo: endsightLogo },
];

function LogoMarquee() {
  return (
    // Changed background to white, added a top border to separate it from the Hero
    <section className="border-t border-white/10 bg-white py-10 overflow-hidden">
      
      <div className="relative flex w-full overflow-hidden">
        
        {/* Fade Gradients - Updated to blend with the WHITE background */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent" />

        {/* The Moving Track */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] items-center gap-20 px-8">
          {[...clients, ...clients].map((client, index) => (
            <div 
              key={index} 
              className="
                group flex cursor-pointer items-center justify-center 
                opacity-60 transition-all duration-300 ease-out
                hover:opacity-100 hover:scale-110
              "
            >
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                // Removed the invert filter so original colors show
                className="h-10 max-w-[160px] object-contain transition-transform duration-300" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogoMarquee;