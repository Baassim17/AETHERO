"use client";

import { useEffect, useState, ReactNode } from "react";

/**
 * Prevents hydration mismatches by ensuring content is only rendered
 * after the component has mounted on the client.
 */
export default function HydrationSafeWrapper({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return <>{children}</>;
}
