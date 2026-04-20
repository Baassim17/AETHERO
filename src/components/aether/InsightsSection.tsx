import Image from "next/image";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";
import { Icons } from "./icons";

// Featured articles: first 4 from the data source
const insights = ARTICLES.slice(0, 4);

export default function InsightsSection() {
  return (
    <section className="py-24 md:py-32 bg-background text-foreground overflow-hidden" id="about">
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-primary font-bold">Latest Dispatches</span>
              <div className="h-px w-12 bg-border" />
            </div>
            <h2 className="font-sans font-bold text-5xl md:text-6xl tracking-tight leading-[1.05] text-foreground gsap-reveal-header">
              Field Reports & <br className="hidden md:block" />
              <span className="text-primary italic">Continuous Intelligence</span>
            </h2>
          </div>
          
          <Link 
            href="/writing"
            className="group flex items-center font-mono text-[11px] md:text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground hover:text-primary transition-colors pb-1 border-b border-border hover:border-primary"
          >
            View all articles
            <Icons.arrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Minimal Grid Redesign */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {insights.map((item, idx) => (
            <Link 
              key={idx} 
              href={`/writing/${item.slug}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#0a0b0f] transition-transform duration-500 hover:-translate-y-2 shadow-2xl shadow-black/5"
            >
              {/* Static Background Image with subtle parallax on hover */}
              <Image 
                src={item.image} 
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover opacity-50 group-hover:scale-110 group-hover:opacity-70 transition-all duration-700 ease-out" 
              />
              
              {/* Dynamic Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="space-y-4">
                  <div className="flex items-center text-[10px] font-mono uppercase tracking-widest text-primary font-bold">
                    <span>{item.category}</span>
                  </div>
                  
                  <h3 className="font-sans font-medium text-2xl leading-[1.2] text-white transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>

                  <div className="pt-4 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/40 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    Read Transmission
                    <Icons.arrowRight className="w-3 h-3 -rotate-45" />
                  </div>
                </div>
              </div>

              {/* Architectural Border Line */}
              <div className="absolute inset-0 border border-white/5 group-hover:border-primary/20 transition-colors pointer-events-none rounded-2xl" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
