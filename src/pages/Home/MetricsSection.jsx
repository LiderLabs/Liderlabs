import { useEffect, useRef, useState } from "react";

// A reusable counter component using IntersectionObserver
function Counter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let startTime;
          const animate = (time) => {
            if (!startTime) startTime = time;
            const progress = time - startTime;
            const current = Math.min((progress / duration) * end, end);
            setCount(Math.floor(current));
            
            if (progress < duration) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function MetricsSection() {
  return (
    <section className="bg-[#050505] px-4 py-24 sm:px-6 md:px-8 border-b border-white/5">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-4 text-center md:text-left divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          
          <div className="pt-6 sm:pt-0 sm:pl-0 md:pl-8">
            <p className="text-[clamp(2.5rem,5vw,4rem)] font-semibold tracking-tight text-white">
              <Counter end={99} suffix=".9%" />
            </p>
            <p className="mt-2 text-[13px] uppercase tracking-widest text-[#A1A1AA]">
              System Uptime
            </p>
          </div>

          <div className="pt-6 sm:pt-0 md:pl-8">
            <p className="text-[clamp(2.5rem,5vw,4rem)] font-semibold tracking-tight text-white">
              <Counter end={50} suffix="+" />
            </p>
            <p className="mt-2 text-[13px] uppercase tracking-widest text-[#A1A1AA]">
              Enterprise Deployments
            </p>
          </div>

          <div className="pt-6 sm:pt-0 md:pl-8">
            <p className="text-[clamp(2.5rem,5vw,4rem)] font-semibold tracking-tight text-white">
              <Counter end={10} suffix="M+" />
            </p>
            <p className="mt-2 text-[13px] uppercase tracking-widest text-[#A1A1AA]">
              Transactions Processed
            </p>
          </div>

          <div className="pt-6 sm:pt-0 md:pl-8">
            <p className="text-[clamp(2.5rem,5vw,4rem)] font-semibold tracking-tight text-[#1092bf]">
              <Counter end={24} suffix="/7" />
            </p>
            <p className="mt-2 text-[13px] uppercase tracking-widest text-[#A1A1AA]">
              Engineering Support
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default MetricsSection;