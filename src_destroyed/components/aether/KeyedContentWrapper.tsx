"use client";

import { usePathname } from "next/navigation";
import React from "react";

/**
 * KeyedContentWrapper
 * 
 * This component uses the current 'pathname' as a React key for the main content.
 * By using a dynamic key, we force React to completely unmount the old page's 
 * DOM tree and mount the new one from scratch on every route change.
 * 
 * This is critical for preventing "NotFoundError: removeChild" crashes when 
 * using DOM-heavy libraries like GSAP that manipulate the parent/child hierarchy.
 */
export default function KeyedContentWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <main key={pathname} className="relative z-0">
      {children}
    </main>
  );
}
