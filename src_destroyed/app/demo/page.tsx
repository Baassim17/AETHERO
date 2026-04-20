"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { Icons } from "@/components/aether/icons";
import { GridSection } from "@/components/aether/LayoutGrid";
import HydrationSafeWrapper from "@/components/aether/HydrationSafeWrapper";

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 600);
  };

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px]">
      <HydrationSafeWrapper>
        {/* Hero Section */}
        <GridSection className="pt-24 pb-32">
          <div className="absolute top-0 left-0 right-0 bottom-0 aether-dot-grid opacity-30 pointer-events-none" />
          <div className="px-6 md:px-12 lg:px-24 relative z-10">
            <div className="max-w-4xl gsap-reveal-header" id="hero-headline">
              <div className="aether-breadcrumb mb-16">
                <span>04 - Request Demo</span>
                <span className="w-12 h-px bg-border"></span>
              </div>
              <div className="overflow-hidden mb-8">
                <div className="word">
                  <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                    Experience the future of{" "}
                    <span className="text-primary italic">embodied AI</span>.
                  </h1>
                </div>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body max-w-2xl">
                  Deploy Aether Robotics systems to your high-risk environments. 
                  Connect with our systems engineers to evaluate hardware compatibility 
                  and mission-specific neural training.
                </p>
              </div>
            </div>
          </div>
        </GridSection>

        {/* Content Section */}
        <GridSection borderBottom={true} className="bg-card/50">
          <div className="px-6 md:px-12 lg:px-24 py-24 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24">
              
              {/* Left Column: Info */}
              <div className="lg:col-span-5 space-y-12">
                <div className="gsap-reveal">
                  <h2 className="text-3xl md:text-4xl font-sans font-medium mb-8">
                    Global Deployment
                  </h2>
                  <div className="space-y-8">
                    <div className="group">
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-3">
                        Headquarters
                      </h4>
                      <p className="text-xl text-muted-foreground leading-relaxed">
                        100 Cybernetics Way<br />
                        San Francisco, CA 94105
                      </p>
                    </div>
                    <div className="group">
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-3">
                        Direct Inquiry
                      </h4>
                      <Link 
                        href="mailto:deployment@aetherrobotics.com"
                        className="text-xl text-foreground hover:text-primary transition-colors border-b border-border hover:border-primary pb-1"
                      >
                        deployment@aetherrobotics.com
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="gsap-reveal pt-12 border-t border-border">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-6">
                    Partner Ecosystem
                  </h4>
                  <div className="grid grid-cols-2 gap-8 grayscale opacity-50">
                    <div className="h-8 bg-muted rounded animate-pulse" />
                    <div className="h-8 bg-muted rounded animate-pulse" />
                    <div className="h-8 bg-muted rounded animate-pulse" />
                    <div className="h-8 bg-muted rounded animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Right Column: Form */}
              <div className="lg:col-span-7">
                <div className="bg-background border border-border p-8 md:p-12 rounded-3xl relative overflow-hidden group/card shadow-2xl shadow-black/5">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Icons.logo className="w-32 h-auto" />
                  </div>

                  {submitted ? (
                    <div className="py-20 flex flex-col items-center text-center space-y-8 animate-in fade-in zoom-in duration-500">
                      <div className="w-20 h-20 rounded-full border-2 border-primary flex items-center justify-center relative">
                        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                        <Icons.arrowRight className="w-8 h-8 text-primary -rotate-45" />
                      </div>
                      <div className="space-y-4">
                        <h3 className="aether-h3">Transmission Received</h3>
                        <p className="aether-body max-w-sm mx-auto">
                          Our deployment specialists are reviewing your parameters and will 
                          establish contact within 24 standard hours.
                        </p>
                      </div>
                      <button 
                        onClick={() => setSubmitted(false)}
                        className="font-mono text-xs uppercase tracking-widest text-primary border-b border-primary/30 hover:border-primary pb-1 transition-all"
                      >
                        Send another request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label htmlFor="firstName" className="aether-label block">
                            First Name
                          </label>
                          <input
                            id="firstName"
                            type="text"
                            required
                            placeholder="John"
                            className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all placeholder:text-muted-foreground/30"
                          />
                        </div>
                        <div className="space-y-3">
                          <label htmlFor="lastName" className="aether-label block">
                            Last Name
                          </label>
                          <input
                            id="lastName"
                            type="text"
                            required
                            placeholder="Vanguard"
                            className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all placeholder:text-muted-foreground/30"
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="company" className="aether-label block">
                          Organization
                        </label>
                        <input
                          id="company"
                          type="text"
                          required
                          placeholder="Global Infrastructure Corp"
                          className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all placeholder:text-muted-foreground/30"
                        />
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="workEmail" className="aether-label block">
                          Strategic Email
                        </label>
                        <input
                          id="workEmail"
                          type="email"
                          required
                          placeholder="vanguard@enterprise.com"
                          className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all placeholder:text-muted-foreground/30"
                        />
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="projectDetails" className="aether-label block">
                          Mission Parameters
                        </label>
                        <textarea
                          id="projectDetails"
                          required
                          rows={4}
                          placeholder="Describe the environmental constraints and operational requirements..."
                          className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all resize-none placeholder:text-muted-foreground/30"
                        ></textarea>
                      </div>

                      <button 
                        type="submit" 
                        className="w-full py-6 bg-primary text-white font-mono text-sm uppercase tracking-[0.2em] font-bold hover:bg-primary/90 transition-all flex items-center justify-center group"
                      >
                        Request Tactical Demo
                        <Icons.arrowRight className="w-5 h-5 ml-4 group-hover:translate-x-2 transition-transform" />
                      </button>
                      
                      <p className="text-[10px] font-mono text-muted-foreground/60 text-center uppercase tracking-widest">
                        Secure Transmission :: AES-256 Encrypted
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </GridSection>
      </HydrationSafeWrapper>
    </main>
  );
}
