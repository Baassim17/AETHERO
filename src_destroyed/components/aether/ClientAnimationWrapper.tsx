"use client";

import { useGsapAnimations } from "@/hooks/useGsapAnimations";

export default function ClientAnimationWrapper() {
  // Initialize the Global Animation Engine (GSAP + Lenis)
  // This hook is safe to call here as this is a Client Component.
  useGsapAnimations();

  return null;
}
