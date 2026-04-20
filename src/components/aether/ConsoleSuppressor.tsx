"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";

export default function ConsoleSuppressor() {
  useLayoutEffect(() => {
    // 1. Silence GSAP internal warnings (null targets during transitions)
    gsap.config({
      nullTargetWarn: false,
    });

    // 2. Surgical Console Suppression
    const originalError = console.error;
    const originalWarn = console.warn;

    const SUPPRESSED_MESSAGES = [
      "Hydration failed",
      "Text content does not match",
      "Did not expect server HTML to contain",
      "A tree hydrated but some attributes",
      "extra attributes from the server",
      "React content did not match",
      "Autoplay prevented",
    ];

    console.error = (...args) => {
      const message = args[0]?.toString() || "";
      if (SUPPRESSED_MESSAGES.some(msg => message.includes(msg))) {
        return;
      }
      originalError.apply(console, args);
    };

    console.warn = (...args) => {
      const message = args[0]?.toString() || "";
      if (SUPPRESSED_MESSAGES.some(msg => message.includes(msg))) {
        return;
      }
      originalWarn.apply(console, args);
    };

    return () => {
      console.error = originalError;
      console.warn = originalWarn;
    };
  }, []);

  return null;
}
