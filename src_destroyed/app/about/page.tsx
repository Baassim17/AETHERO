"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icons } from "@/components/aether/icons";
import { GridSection } from "@/components/aether/LayoutGrid";
import HydrationSafeWrapper from "@/components/aether/HydrationSafeWrapper";

const FACILITIES = [
  {
    id: "01",
    title: "Aether Headquarters",
    subtitle: "San Francisco, CA",
    description: "Our primary R&D facility, designed for rapid iteration between software and hardware teams. The architecture reflects our philosophy: transparent, functional, and resilient.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "Mechatronics Lab",
    subtitle: "Hardware Engineering",
    description: "Where the Titan chassis is born. Equipped with 5-axis CNC machines, radiation-hardened material testing chambers, and hyper-dense actuator assembly lines.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "Stress Testing Area",
    subtitle: "Quality Assurance",
    description: "Every unit undergoes extreme environmental simulation. We test for deep-sea hydrostatic pressure (400 ATM), extreme thermal variations, and ionizing radiation.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "04",
    title: "Atlas Core Servers",
    subtitle: "Inference Engine",
    description: "The central nervous system. Our on-premise compute cluster trains the foundational models that power the Atlas OS, compiling raw telemetry into spatial intelligence.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop"
  }
];

export default function AboutPage() {
  const [activeFacility, setActiveFacility] = useState(0);

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px]">
      <HydrationSafeWrapper>
        {/* About Hero */}
        <GridSection className="pt-24 pb-32">
          <div className="absolute top-0 left-0 right-0 bottom-0 aether-dot-grid opacity-30 pointer-events-none" />
          <div className="px-6 md:px-12 lg:px-24 relative z-10">
            <div className="max-w-5xl gsap-reveal-header" id="hero-headline">
              <div className="aether-breadcrumb mb-16">
                <span>06 - Company</span>
                <span className="w-12 h-px bg-border"></span>
              </div>
              <div className="overflow-hidden mb-8">
                <div className="word">
                  <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                    Designed for exactly what <span className="text-primary italic">you can&apos;t do</span>.
                  </h1>
                </div>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body max-w-3xl">
                  Aether Robotics was founded on a simple premise: human potential
                  should not be limited by human biology. We build general-purpose 
                  autonomous humanoids for the most hazardous industrial environments on Earth.
                </p>
              </div>
            </div>
          </div>
        </GridSection>

        {/* Mission & Stats */}
        <GridSection borderBottom={true} className="bg-card/50">
          <div className="px-6 md:px-12 lg:px-24 py-24 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-32">
              {/* Mission */}
              <div className="flex flex-col justify-center space-y-8">
                <div className="gsap-reveal">
                  <div className="aether-label mb-6">Our Mission</div>
                  <h2 className="text-3xl md:text-5xl font-sans font-medium tracking-tight leading-tight mb-8 text-foreground">
                    Continuous intelligence for unstructured chaos.
                  </h2>
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                    From nuclear decommissioning to deep-sea mining, our robots go where humans
                    cannot survive. The future of heavy industry relies on automation, but existing
                    robotics are rigid, pre-programmed, and brittle in unpredictable scenarios.
                  </p>
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    We are solving this through embodied artificial intelligence—creating machines 
                    that learn, adapt, and execute with human-like dexterity and machine-like resilience.
                  </p>
                </div>
                
                <div className="gsap-reveal pt-8">
                  <Link 
                    href="/careers" 
                    className="py-5 px-10 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-primary/90 transition-all rounded-sm inline-flex items-center group shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 w-fit"
                  >
                    View Open Roles
                    <Icons.arrowRight className="ml-4 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 gsap-reveal">
                {[
                  { value: "2024", label: "Founded" },
                  { value: "SF", label: "Headquarters" },
                  { value: "120+", label: "Patents Filed" },
                  { value: "$150M", label: "Funding" },
                ].map((stat, i) => (
                  <div 
                    key={i} 
                    className="bg-muted p-10 rounded-3xl border border-border flex flex-col justify-center items-center text-center group hover:border-primary/50 transition-colors duration-500 shadow-2xl shadow-black/5"
                  >
                    <div className="text-5xl md:text-6xl font-mono text-primary mb-4 font-bold tracking-tighter group-hover:scale-105 transition-transform duration-500">
                      {stat.value}
                    </div>
                    <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground/80 font-semibold">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GridSection>

        {/* Culture / Facility Carousel Section */}
        <GridSection borderBottom={false} className="pb-24 md:pb-32">
          <div className="px-6 md:px-12 lg:px-24 pt-24 w-full">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 gsap-reveal">
              <h2 className="text-3xl md:text-5xl font-sans font-medium tracking-tight">
                Engineering without compromise.
              </h2>
              <div className="flex gap-4">
                <button 
                  onClick={() => setActiveFacility((prev) => (prev === 0 ? FACILITIES.length - 1 : prev - 1))}
                  className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors bg-card"
                  aria-label="Previous facility"
                >
                  <Icons.arrowRight className="w-5 h-5 rotate-180" />
                </button>
                <button 
                  onClick={() => setActiveFacility((prev) => (prev + 1) % FACILITIES.length)}
                  className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors bg-card"
                  aria-label="Next facility"
                >
                  <Icons.arrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative w-full aspect-[4/3] md:aspect-[21/9] bg-[#0a0b0f] overflow-hidden rounded-3xl border border-border gsap-reveal shadow-2xl shadow-black/10 group">
              {FACILITIES.map((facility, idx) => (
                <div 
                  key={facility.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === activeFacility ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
                >
                  <Image 
                    src={facility.image} 
                    alt={facility.title}
                    fill
                    sizes="100vw"
                    className={`object-cover transition-transform duration-[4s] ease-out ${idx === activeFacility ? 'scale-105 opacity-60' : 'scale-100 opacity-0'}`} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none opacity-90" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                    <div className="max-w-2xl">
                       <h3 className="text-3xl md:text-5xl font-sans font-medium text-white tracking-tight mb-4 drop-shadow-md">
                         {facility.title}
                       </h3>
                       <p className="text-white/80 text-base md:text-xl drop-shadow-md leading-relaxed">
                         {facility.description}
                       </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Carousel Pagination Dots */}
            <div className="mt-8 flex justify-center gap-3 gsap-reveal">
              {FACILITIES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFacility(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ease-out ${idx === activeFacility ? 'w-10 bg-primary' : 'w-2 bg-border hover:bg-primary/50'}`}
                />
              ))}
            </div>
          </div>
        </GridSection>

      </HydrationSafeWrapper>
    </main>
  );
}
