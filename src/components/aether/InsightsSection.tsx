"use client";

import React from "react";
import Image from "next/image";
import { Icons } from "./icons";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";

// We select the last 4 articles or specific ones for the home page
const insights = ARTICLES.filter(a => 
  ["solid-state-actuators", "swarm-intelligence-subterranean", "radiation-hardening", "series-b-funding"].includes(a.slug)
);

export default function InsightsSection() {
  return (
    <section className="py-24 md:py-32 bg-background text-foreground" id="about">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="">
            <span className="font-mono text-sm uppercase tracking-widest text-[#00E5FF] md:text-primary font-bold">Dispatches</span>
            <h2 className="font-sans font-semibold text-5xl md:text-6xl tracking-tight leading-[1.1] text-foreground mt-4 max-w-2xl">
              Research & Deployments
            </h2>
          </div>
          <Link 
            href="/writing"
            className="font-mono text-xs uppercase tracking-widest text-foreground/70 flex items-center hover:text-primary transition-colors group"
          >
            View all articles
            <span className="ml-2 w-6 h-6 border border-foreground/20 group-hover:border-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-all duration-300 rounded-sm">
              <Icons.arrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        {/* Horizontal Expandable Accordion */}
        <div className="flex flex-col md:flex-row w-full h-auto md:h-[600px] lg:h-[700px] gap-4">
          {insights.map((item, idx) => (
            <Link 
              key={idx} 
              href={`/writing/${item.slug}`}
              className="relative group w-full md:w-auto h-[250px] md:h-auto flex-1 md:hover:flex-[4] transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer overflow-hidden rounded-3xl md:rounded-[2rem] bg-[#1a1b26]"
            >
              {/* Cinematic Background Image */}
              <Image 
                src={item.image} 
                alt={item.title}
                fill
                className="object-cover scale-110 brightness-[0.4] contrast-125 saturate-50 md:group-hover:scale-100 md:group-hover:brightness-[0.7] md:group-hover:saturate-100 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]" 
              />
              
              {/* Dynamic Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-100 md:opacity-80 md:group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Vertical "Spine" Text (Desktop Closed State) */}
              <div className="hidden md:flex absolute inset-0 p-6 lg:p-8 items-end justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-500 group-hover:duration-0">
                <span className="font-mono text-sm uppercase tracking-[0.3em] text-[#00E5FF]/80 font-bold [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                  {item.category}
                </span>
              </div>

              {/* Reveal Content Overlay (Desktop Opened State & Mobile Always Visible) */}
              <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-0 md:group-hover:duration-500 md:group-hover:delay-200">
                <div className="flex items-center text-[10px] md:text-xs font-mono uppercase tracking-widest text-[#00E5FF] font-bold mb-3 whitespace-nowrap">
                  <span>{item.category}</span>
                  <span className="mx-3 opacity-30">•</span>
                  <span className="text-white/60">{item.date}</span>
                </div>
                
                <h3 className="font-sans font-semibold text-2xl md:text-3xl lg:text-4xl xl:text-[42px] leading-[1.1] text-white drop-shadow-lg max-w-lg">
                  {item.title}
                </h3>

                {/* Read more hint on hover */}
                <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500 delay-200 flex items-center gap-2">
                  Read article
                  <span className="w-4 h-[1px] bg-white/30 inline-block" />
                </div>
              </div>

            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

