"use client";

import Link from "next/link";
import { Icons } from "@/components/aether/icons";
import { GridSection } from "@/components/aether/LayoutGrid";
import OSDashboardVisual from "@/components/aether/OSDashboardVisual";
import BlueprintSpecVisual from "@/components/aether/BlueprintSpecVisual";
import HydrationSafeWrapper from "@/components/aether/HydrationSafeWrapper";
import { useEffect } from "react";

export default function PlatformPage() {
  useEffect(() => {
    // When leaving the Platform page, set a flag to force return to hero on Home
    return () => {
      try {
        sessionStorage.setItem('aether-back-from-platform', 'true');
      } catch (e) {}
    };
  }, []);

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px]">
      <HydrationSafeWrapper>
        
        <GridSection className="pt-24 pb-32">
          
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/[0.03] pointer-events-none" />
          <div className="px-6 md:px-12 lg:px-24">
            <div className="max-w-4xl relative z-10 gsap-reveal-header">
              <div className="aether-breadcrumb mb-16">
                <span>00 - Platform</span>
                <span className="w-12 h-px bg-border"></span>
              </div>{" "}
              <div className="overflow-hidden">
                <div className="word">
                  <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                    A unified platform for{" "}
                    <span className="text-primary italic">unstructured</span>{" "}
                    environments.
                  </h1>
                </div>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body max-w-2xl mb-12">
                  A continuous intelligence platform seamlessly integrated with
                  an industrial-grade humanoid form factor. Built for hazardous,
                  unstructured environments.
                </p>
              </div>
              <div className="gsap-reveal">
                <Link
                  href="#software"
                  className="group text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                >
                  Explore Platform
                  <span className="transition-transform group-hover:translate-y-1">
                    <Icons.arrowRight className="w-4 h-4 rotate-90" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </GridSection>

        
        <GridSection className="bg-card pb-24 md:pb-32" id="software">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[400px] md:min-h-[600px]">
            <div className="p-8 md:p-12 lg:p-24 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-center">
              <div className="gsap-reveal">
                <div className="aether-label mb-4">Software</div>
              </div>
              <div className="gsap-reveal">
                <h2 className="aether-h2 mb-6">Atlas Operating System</h2>
              </div>
              <p className="aether-body mb-12 gsap-reveal">
                A distributed neural architecture that adapts in real time.
                Atlas constantly learns from its environment, optimizing
                movement, power consumption, and task execution.
              </p>
              <ul className="space-y-6">
                {[
                  {
                    title: "Real-time Spatial Mapping",
                    desc: "120hz lidar-fused 3D reconstruction",
                  },
                  {
                    title: "Predictive Maintenance Protocols",
                    desc: "Anomaly detection across 400 sensors",
                  },
                  {
                    title: "Swarm Intelligence Sync",
                    desc: "Peer-to-peer unstructured mesh networking",
                  },
                  {
                    title: "Offline Edge Compute",
                    desc: "Zero-latency decisions without cloud reliance",
                  },
                ].map((item, i) => (
                  <li
                    key={i}
                    className="pl-4 border-l-2 border-primary/20 hover:border-primary transition-colors duration-300 gsap-reveal"
                  >
                    <div className="text-foreground font-mono text-sm tracking-wide mb-1">
                      {item.title}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {item.desc}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-16 gsap-reveal">
                <Link href="/solutions/os" className="aether-btn-primary group inline-flex items-center">
                  Explore Atlas OS
                  <Icons.arrowRight className="w-5 h-5 ml-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="bg-muted w-full flex items-center justify-center p-8 md:p-16 lg:p-24 relative overflow-hidden group min-h-[300px] md:min-h-[500px]">
              <div className="absolute top-[288px] left-0 right-0 bottom-0 aether-dot-grid opacity-50 mix-blend-multiply" />
              <div className="w-full aspect-[4/3] max-w-lg relative z-10 shadow-2xl rounded-2xl group-hover:-translate-y-2 transition-transform duration-700">
                <OSDashboardVisual />
              </div>
            </div>
          </div>
        </GridSection>

        
        <GridSection id="hardware" className="pb-24 md:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[400px] md:min-h-[600px] flex-col-reverse lg:flex-row">
            <div className="bg-muted w-full flex items-center justify-center p-8 md:p-16 lg:p-24 relative overflow-hidden group order-2 lg:order-1 border-t lg:border-t-0 lg:border-r border-border min-h-[300px] md:min-h-[500px]">
              <div className="absolute top-[288px] left-0 right-0 bottom-0 aether-dot-grid opacity-50 mix-blend-multiply" />
              <div className="w-full aspect-[4/3] max-w-lg relative z-10 shadow-2xl rounded-2xl group-hover:-translate-y-2 transition-transform duration-700">
                <BlueprintSpecVisual />
              </div>
            </div>

            <div className="p-8 md:p-12 lg:p-24 flex flex-col justify-center order-1 lg:order-2">
              <div className="gsap-reveal">
                <div className="aether-label mb-4">Hardware</div>
              </div>
              <div className="gsap-reveal">
                <h2 className="aether-h2 mb-6">Titan Chassis</h2>
              </div>
              <p className="aether-body mb-12 gsap-reveal">
                Engineered with radiation-hardened titanium alloys and
                hyper-dense actuators. The Titan chassis delivers unprecedented
                power-to-weight ratios for deep-sea and nuclear deployments.
              </p>
              <ul className="space-y-6">
                {[
                  {
                    title: "Radiation Shielded Core",
                    desc: "Survives 1000+ RAD/HR environments indefinitely",
                  },
                  {
                    title: "Hydrostatic Pressure Resistance",
                    desc: "Operates at 4,000m below sea level (400 ATM)",
                  },
                  {
                    title: "Thermal Dissipation Armor",
                    desc: "Active cooling in 500°C ambient temperatures",
                  },
                  {
                    title: "Modular Payload Bays",
                    desc: "Hot-swappable tools for dynamic deployment",
                  },
                ].map((item, i) => (
                  <li
                    key={i}
                    className="pl-4 border-l-2 border-primary/20 hover:border-primary transition-colors duration-300 gsap-reveal"
                  >
                    <div className="text-foreground font-mono text-sm tracking-wide mb-1">
                      {item.title}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {item.desc}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-16 gsap-reveal">
                <Link
                  href="/solutions/chassis"
                  className="aether-btn-primary group inline-flex items-center"
                >
                  Explore Titan Chassis
                  <Icons.arrowRight className="w-5 h-5 ml-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </GridSection>
      </HydrationSafeWrapper>
    </main>
  );
}
