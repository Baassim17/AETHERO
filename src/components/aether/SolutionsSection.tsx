"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowBadge } from "./ArrowBadge";

const SOLUTIONS_DATA = [
  {
    id: "atlas",
    brandPrefix: "AETHER",
    name: "Atlas",
    description: "Aether deploys continuous intelligence software to accelerate complex autonomous operations with zero intervention – all in one unified OS platform.",
    imageUrl: "/images/atlas_os_premium_ui.webp",
    imageAlt: "Atlas OS Premium Dashboard",
    linkHref: "/solutions/os",
    linkLabel: "SOLUTIONS - OS",
    className: "flex flex-col md:border-r border-foreground/15 h-full border-b md:border-b-0 relative overflow-hidden",
  },
  {
    id: "titan",
    brandPrefix: "AETHER",
    name: "Titan",
    description: "With the help of Aether Atlas, and our closest deep-tech partners, we are forging highly articulate thermodynamic hardware that could enhance deployment efficiency by 1000x.",
    imageUrl: "/images/chassis_hardware.webp",
    imageAlt: "AETHER Titan Hardware Render",
    linkHref: "/solutions/chassis",
    linkLabel: "SOLUTIONS - CHASSIS",
    className: "flex flex-col h-full relative",
  },
];

export default function SolutionsSection() {
  return (
    <section className="bg-[#f0f1f3] text-foreground w-full overflow-hidden border-t border-b border-foreground/15" id="solutions">
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-foreground/15">
          <div className="p-8 md:p-12 lg:p-16 flex items-center border-b md:border-b-0 md:border-r border-foreground/15">
            <h2 className="font-sans font-medium text-3xl md:text-4xl tracking-tight leading-tight max-w-sm text-black">
              Aether is rethinking robotics from the ground up.
            </h2>
          </div>
          <div className="p-8 md:p-12 lg:p-16 flex items-center bg-[#f0f1f3]">
            <h2 className="font-serif text-5xl md:text-6xl font-normal tracking-tight text-black">
              Our Solutions
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {SOLUTIONS_DATA.map((solution) => (
            <div key={solution.id} className={solution.className}>
              <div className="p-8 md:p-12 lg:p-16 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-12 w-full">
                  <div className="flex items-baseline">
                    <span className="text-primary font-black font-sans text-3xl tracking-tighter uppercase mr-2">{solution.brandPrefix}</span>
                    <span className="text-black tracking-tight font-medium text-2xl uppercase">{solution.name}</span>
                  </div>
                  <Link href={solution.linkHref} className="group flex items-center font-mono text-[13px] font-semibold uppercase tracking-widest transition-colors leading-[1.4] w-fit mt-2 hover:text-primary text-black/70">
                    {solution.linkLabel}
                    <ArrowBadge />
                  </Link>
                </div>

                <p className="font-sans font-semibold text-xl md:text-[22px] leading-snug mb-16 lg:mb-20 max-w-[440px] text-black text-left">
                  {solution.description}
                </p>

                <div className="mt-auto w-full aspect-[4/3] relative flex rounded-md shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden border border-black/10 bg-black/5 shadow-[inset_0_2px_12px_rgba(0,0,0,0.15)]">
                   <Image 
                     src={solution.imageUrl} 
                     alt={solution.imageAlt}
                     fill
                     className="object-cover hover:scale-[1.02] transition-transform duration-700 ease-in-out"
                   />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}