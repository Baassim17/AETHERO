"use client";

import React from"react";
import Image from"next/image";
import Link from"next/link";

export default function SolutionsSection() {
  return (
    <section className="bg-[#f0f1f3] text-foreground w-full overflow-hidden border-t border-b border-foreground/15" id="platform">
      <div className="w-full">
        {/* Top Header Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-foreground/15">
          <div className="p-8 md:p-12 lg:p-16 flex items-center border-b md:border-b-0 md:border-r border-foreground/15">
            <h2 className="font-sans font-medium text-3xl md:text-4xl tracking-tight leading-tight max-w-sm text-black">
              Aether is rethinking robotics from the ground up.
            </h2>
          </div>
          <div className="p-8 md:p-12 lg:p-16 flex items-center bg-[#f0f1f3]">
            {/* Using a sleek, thin font to mimic the elegant serif vibe */}
            <h2 className="font-serif text-5xl md:text-6xl font-normal tracking-tight text-black">
              Our Solutions
            </h2>
          </div>
        </div>

        {/* Bottom Content Row */}
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Atlas Column */}
          <div className="flex flex-col md:border-r border-foreground/15 h-full border-b md:border-b-0 relative overflow-hidden">
            <div className="p-8 md:p-12 lg:p-16 flex-1 flex flex-col">
              {/* Header inside cell */}
              <div className="flex justify-between items-start mb-12 w-full pr-8 md:pr-12 lg:pr-16">
                <div className="flex items-baseline">
                  <span className="text-primary font-black font-sans text-3xl tracking-tighter uppercase mr-2">AETHER</span>
                  <span className="text-black tracking-tight font-medium text-2xl uppercase">Atlas</span>
                </div>
                <Link href="/solutions/os" className="group flex items-center gap-2 text-[10px] font-sans font-bold uppercase tracking-widest mt-2 hover:text-primary transition-colors text-black/70 cursor-pointer">
                  SOLUTIONS - OS
                  <span className="bg-black/10 text-black px-1 py-0.5 leading-none font-bold group-hover:bg-primary group-hover:text-white transition-colors">↗</span>
                </Link>
              </div>

              {/* Description */}
              <p className="font-sans font-semibold text-xl md:text-[22px] leading-snug mb-12 lg:mb-20 max-w-[420px] text-black pr-8 md:pr-12 lg:pr-16">
                Aether deploys continuous intelligence software to accelerate complex autonomous operations with zero intervention – all in one unified OS platform.
              </p>

              {/* Image Container with Industrial Inset Bezel */}
              <div className="mt-auto w-full aspect-[4/3] relative flex rounded-md shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden border border-black/10 bg-black/5 shadow-[inset_0_2px_12px_rgba(0,0,0,0.15)]">
                 <Image 
                   src="/images/atlas_os_premium_ui.png" 
                   alt="Atlas OS Premium Dashboard"
                   fill
                   className="object-cover hover:scale-[1.02] transition-transform duration-700 ease-in-out"
                 />
              </div>
            </div>
          </div>

          {/* Titan Column */}
          <div className="flex flex-col h-full relative">
            <div className="p-8 md:p-12 lg:p-16 flex-1 flex flex-col">
              {/* Header inside cell */}
              <div className="flex justify-between items-start mb-12 w-full">
                <div className="flex items-baseline">
                  <span className="text-primary font-black font-sans text-3xl tracking-tighter uppercase mr-2">AETHER</span>
                  <span className="text-black tracking-tight font-medium text-2xl uppercase">Titan</span>
                </div>
                <Link href="/solutions/chassis" className="group flex items-center gap-2 text-[10px] font-sans font-bold uppercase tracking-widest mt-2 hover:text-primary transition-colors text-black/70 cursor-pointer">
                  SOLUTIONS - CHASSIS
                  <span className="bg-black/10 text-black px-1 py-0.5 leading-none font-bold group-hover:bg-primary group-hover:text-white transition-colors">↗</span>
                </Link>
              </div>

              {/* Description */}
              <p className="font-sans font-semibold text-xl md:text-[22px] leading-snug mb-16 max-w-[420px] text-black">
                With the help of Aether Atlas, and our closest deep-tech partners, we are forging highly articulate thermodynamic hardware that could enhance deployment efficiency by 1000x.
              </p>

              {/* Image Container with Industrial Inset Bezel */}
              <div className="mt-auto w-full aspect-[4/3] relative flex rounded-md shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden border border-black/10 bg-black/5 shadow-[inset_0_2px_12px_rgba(0,0,0,0.15)]">
                <Image 
                  src="https://res.cloudinary.com/djkkxy6bz/image/upload/v1775997622/Gemini_Generated_Image_hlh5l5hlh5l5hlh5_kdcyar.png" 
                  alt="AETHER Titan Hardware Render"
                  fill
                  className="object-cover hover:scale-[1.02] transition-transform duration-700 ease-in-out"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

