"use client";

import { ReactNode } from "react";

export default function HydrationSafeWrapper({ children }: { children: ReactNode }) {
  return <>{children}</>;
}