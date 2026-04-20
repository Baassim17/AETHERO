"use client";

import React from 'react';
import Link from 'next/link';
import { GridSection, Crosshair } from './LayoutGrid';
import { ArrowBadge } from './ArrowBadge';

export default function ReadyToDeploy() {
  return (
    <GridSection className="bg-[#0a0b0f] text-white py-24 md:py-32 lg:py-48 relative overflow-hidden border-t border-white/[0.05]">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00E5FF]/5 to-transparent pointer-events-none" />
      
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t border-l border-white/[0.05]" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b border-r border-white/[0.05]" />
      
      <div className="aether-container relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="mb-12 gsap-reveal">
            <ArrowBadge text="Ready for Deployment" />
          </div>
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-sans font-medium tracking-tight mb-8 leading-[0.95] gsap-reveal">
            Deploy the future of <span className="text-primary italic">industrial intelligence</span> today.
          </h2>
          
          <p className="font-sans text-lg md:text-xl text-white/60 mb-12 max-w-2xl leading-relaxed gsap-reveal">
            Aether Robotics is currently accepting select partners for Titan Chassis early-access deployments and Atlas OS integration.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 gsap-reveal">
            <Link href="/demo" className="aether-btn-primary bg-[#00E5FF] text-black">
              Request Full Demo
            </Link>
            <Link href="/platform" className="aether-btn-secondary border border-white/20 hover:bg-white/5 transition-colors">
              Explore Capability Manifest
            </Link>
          </div>
        </div>
      </div>
      
      {/* Visual Interest - Industrial Grid Dot */}
      <div className="absolute bottom-12 right-12 opacity-20 hidden md:block">
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="w-1 h-1 bg-[#00E5FF] rounded-full" />
          ))}
        </div>
      </div>

      <Crosshair className="absolute top-0 right-0 opacity-10" />
      <Crosshair className="absolute bottom-0 left-0 opacity-10" />
    </GridSection>
  );
}
