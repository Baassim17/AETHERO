import React from "react";
import { cn } from "@/lib/utils";

export function Crosshair({ className }: { className?: string }) {
  // Ultra-fine architectural 1px crosshair
  return (
    <div className={cn("absolute w-[7px] h-[7px] pointer-events-none translate-x-[-50%] translate-y-[-50%] z-20 flex items-center justify-center", className)}>
      <div className="absolute w-[1px] h-full bg-border" />
      <div className="absolute w-full h-[1px] bg-border" />
    </div>
  );
}

export function GridSection({ children, className, borderBottom = true, id }: { children?: React.ReactNode, className?: string, borderBottom?: boolean, id?: string }) {
  return (
    <section id={id} className={cn("relative w-full flex justify-center", borderBottom ? "border-b border-border" : "", className)}>
      <div className="relative w-full max-w-[1440px] border-x border-border mx-auto flex flex-col">
         {/* Top corners */}
         <Crosshair className="left-0 top-0" />
         <Crosshair className="right-0 top-0" />
         
         {children}

         {/* Bottom corners */}
         {borderBottom && (
            <>
               <Crosshair className="left-0 top-[100%]" />
               <Crosshair className="right-0 top-[100%]" />
            </>
         )}
      </div>
    </section>
  );
}
