"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export default function AnimatedCounter({ 
  value, 
  duration = 1.5, 
  className, 
  prefix = "", 
  suffix = "",
  decimals = 0 
}: AnimatedCounterProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const initialFormatted = value.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const [displayValue, setDisplayValue] = useState(prefix + initialFormatted + suffix);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const obj = { val: 0 };
    
    const ctx = gsap.context(() => {
      gsap.fromTo(obj, { val: 0 }, {
        val: value,
        duration: duration,
        ease: "power3.out",
        scrollTrigger: {
          trigger: counterRef.current,
          start: "top 85%",
        },
        onUpdate: () => {
          const formatted = obj.val.toLocaleString(undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          });
          setDisplayValue(`${prefix}${formatted}${suffix}`);
        }
      });
    }, counterRef);

    return () => ctx.revert();
  }, [value, duration, decimals, prefix, suffix]);

  return (
    <span ref={counterRef} className={cn("inline-block", className)}>
      {displayValue}
    </span>
  );
}
