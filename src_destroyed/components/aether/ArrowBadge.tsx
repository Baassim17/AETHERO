"use client";

import React from "react";

interface ArrowBadgeProps {
  text?: string;
}

export const ArrowBadge = ({ text }: ArrowBadgeProps) => {
  if (!text) {
    return (
      <span aria-hidden="true" className="ml-2 group w-3.5 h-3.5 bg-primary text-primary-foreground flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity rounded-[1px] font-sans overflow-hidden relative">
        <span className="absolute inset-0 flex items-center justify-center transition-transform duration-[400ms] ease-in-out translate-x-0 translate-y-0 group-hover:translate-x-3 group-hover:-translate-y-3">
          ↗
        </span>
        <span className="absolute inset-0 flex items-center justify-center transition-transform duration-[400ms] ease-in-out -translate-x-3 translate-y-3 group-hover:translate-x-0 group-hover:translate-y-0">
          ↗
        </span>
      </span>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
      <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-[#00E5FF] font-medium">
        {text}
      </span>
      <span className="w-1 h-1 bg-[#00E5FF] rounded-full animate-pulse shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
    </div>
  );
};
