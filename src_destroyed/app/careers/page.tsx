"use client";

import Link from "next/link";
import { Icons } from "@/components/aether/icons";
import { GridSection } from "@/components/aether/LayoutGrid";
import HydrationSafeWrapper from "@/components/aether/HydrationSafeWrapper";
import { OPEN_ROLES } from "@/lib/careers";

export default function CareersPage() {
  const specificRoles = OPEN_ROLES.filter(role => role.slug !== "general-application");

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px]">
      <HydrationSafeWrapper>
        {/* Hero Section */}
        <GridSection className="pt-24 pb-32">
          <div className="absolute top-[288px] left-0 right-0 bottom-0 aether-dot-grid opacity-30 pointer-events-none" />
          <div className="px-6 md:px-12 lg:px-24">
            <div className="max-w-4xl relative z-10 gsap-reveal-header" id="hero-headline">
              <div className="aether-breadcrumb mb-16">
                <span>04 - Careers</span>
                <span className="w-12 h-px bg-border"></span>
              </div>{" "}
              <div className="overflow-hidden">
                <div className="word">
                  <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                    Help us build the{" "}
                    <span className="text-primary italic">
                      embodied workforce
                    </span>{" "}
                    of the next century.
                  </h1>
                </div>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body max-w-2xl">
                  We are looking for exceptional engineers, scientists, and
                  visionaries to help us deploy advanced intelligence into the
                  physical world.
                </p>
              </div>
            </div>
          </div>
        </GridSection>

        {/* Open Roles Section */}
        <GridSection className="bg-card">
          <div className="px-6 md:px-12 lg:px-24 py-24 w-full">
            <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-16 gap-4 gsap-reveal">
              <h2 className="aether-h2">Open Roles</h2>
              <div className="aether-label">{specificRoles.length} Positions Available</div>
            </div>

            <div className="border-t border-border">
              {specificRoles.map((role, idx) => (
                <Link
                  href={`/careers/${role.slug}`}
                  key={idx}
                  className="gsap-reveal group border-b border-border py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-muted/30 transition-colors px-4 -mx-4 rounded-xl cursor-pointer"
                >
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-sans font-medium tracking-tight group-hover:text-primary transition-colors mb-2">
                      {role.title}
                    </h3>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs uppercase text-primary font-bold">
                        {role.department}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {role.location}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground border-l border-border pl-4">
                        {role.type}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-300">
                    <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <Icons.arrowRight className="w-5 h-5 -rotate-45" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-24 text-center gsap-reveal w-full">
              <div className="inline-block p-8 md:p-12 border border-border bg-[#f8f9fa] dark:bg-card rounded-[1.5rem] w-full max-w-3xl shadow-xl shadow-black/5">
                <h3 className="text-2xl md:text-[28px] font-sans font-semibold text-foreground mb-5">
                  Don&apos;t see a fit?
                </h3>
                <p className="text-[#64748b] dark:text-muted-foreground mb-8 max-w-[540px] mx-auto text-[17px] leading-relaxed">
                  We are always looking for non-conformist talent. Send us your
                  portfolio or a brief description of the hardest problem
                  you&apos;ve solved.
                </p>
                <Link 
                  href="/careers/general-application"
                  className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3.5 rounded-sm font-mono text-sm uppercase tracking-widest font-bold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5"
                >
                  General Application
                </Link>
              </div>
            </div>
          </div>
        </GridSection>
      </HydrationSafeWrapper>
    </main>
  );
}
