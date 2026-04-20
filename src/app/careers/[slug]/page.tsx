"use client";

import { use } from "react";
import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icons } from "@/components/aether/icons";
import { GridSection } from "@/components/aether/LayoutGrid";
import HydrationSafeWrapper from "@/components/aether/HydrationSafeWrapper";
import { OPEN_ROLES, getJobBySlug } from "@/lib/careers";

export default function JobApplicationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const job = getJobBySlug(slug);

  const [submitted, setSubmitted] = useState(false);

  if (!job) {
    notFound();
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 600);
  };

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px]">
      <HydrationSafeWrapper>
        {/* Job Details Hero */}
        <GridSection className="pt-24 pb-32">
          <div className="absolute top-0 left-0 right-0 bottom-0 aether-dot-grid opacity-30 pointer-events-none" />
          <div className="px-6 md:px-12 lg:px-24 relative z-10">
            <div className="max-w-4xl gsap-reveal-header" id="hero-headline">
              <Link
                href="/careers"
                className="aether-breadcrumb mb-16 hover:text-primary transition-colors inline-flex group/bread"
              >
                <Icons.arrowRight className="w-3 h-3 rotate-180 mr-2 group-hover/bread:-translate-x-1 transition-transform" />
                <span>Back to Careers</span>
              </Link>
              
              <div className="flex items-center gap-4 mb-8 gsap-reveal">
                <span className="bg-primary/10 text-primary font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-sm">
                  {job.department}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                  {job.location}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest border-l border-border pl-4">
                  {job.type}
                </span>
              </div>

              <div className="overflow-hidden mb-8">
                <div className="word">
                  <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                    {job.title}
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </GridSection>

        {/* Content & Form Section */}
        <GridSection borderBottom={true} className="bg-card/50">
          <div className="px-6 md:px-12 lg:px-24 py-24 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24">
              
              {/* Left Column: Job Details */}
              <div className="lg:col-span-6 space-y-12">
                <div className="gsap-reveal">
                  <h2 className="text-2xl md:text-3xl font-sans font-medium mb-6 text-foreground">
                    Role Overview
                  </h2>
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <div className="gsap-reveal">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-6">
                    Core Responsibilities
                  </h3>
                  <ul className="space-y-4">
                    {job.responsibilities.map((item, i) => (
                      <li key={i} className="flex items-start gap-4 text-lg text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="gsap-reveal">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-6">
                    Requirements
                  </h3>
                  <ul className="space-y-4">
                    {job.requirements.map((item, i) => (
                      <li key={i} className="flex items-start gap-4 text-lg text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Application Form */}
              <div className="lg:col-span-6">
                <div className="bg-background border border-border p-8 md:p-12 rounded-3xl relative overflow-hidden group/card shadow-2xl shadow-black/5 sticky top-32">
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
                        <h3 className="aether-h3 text-foreground">Application Received</h3>
                        <p className="aether-body max-w-sm mx-auto">
                          Our talent acquisition unit is reviewing your profile. 
                          We will initiate contact if your parameters align with our mission.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                      <h3 className="text-2xl font-sans font-medium mb-8 text-foreground">
                        Submit Application
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label htmlFor="firstName" className="aether-label block">
                            First Name
                          </label>
                          <input
                            id="firstName"
                            type="text"
                            required
                            className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all text-foreground"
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
                            className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all text-foreground"
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="email" className="aether-label block">
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all text-foreground"
                        />
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="linkedin" className="aether-label block">
                          LinkedIn Profile URL
                        </label>
                        <input
                          id="linkedin"
                          type="url"
                          className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all text-foreground"
                        />
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="portfolio" className="aether-label block">
                          Portfolio / GitHub URL
                        </label>
                        <input
                          id="portfolio"
                          type="url"
                          className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all text-foreground"
                        />
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="coverLetter" className="aether-label block">
                          Additional Context
                        </label>
                        <textarea
                          id="coverLetter"
                          rows={3}
                          placeholder="Why Aether?"
                          className="w-full bg-card/50 border-b border-border focus:border-primary px-0 py-3 text-lg focus:outline-none transition-all resize-none text-foreground placeholder:text-muted-foreground/50"
                        ></textarea>
                      </div>

                      <button 
                        type="submit" 
                        className="w-full py-6 bg-primary text-primary-foreground font-mono text-sm uppercase tracking-[0.2em] font-bold hover:bg-primary/90 transition-all flex items-center justify-center group rounded-sm"
                      >
                        Transmit Profile
                        <Icons.arrowRight className="w-5 h-5 ml-4 group-hover:translate-x-2 transition-transform" />
                      </button>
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
