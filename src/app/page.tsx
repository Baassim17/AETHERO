"use client";

import React from "react";
import HeroSection from "@/components/aether/HeroSection";
import SolutionsSection from "@/components/aether/SolutionsSection";
import HorizontalScrollSection from "@/components/aether/HorizontalScrollSection";
import ProofOfScaleSection from "@/components/aether/ProofOfScaleSection";
import CaseStudySection from "@/components/aether/CaseStudySection";
import InsightsSection from "@/components/aether/InsightsSection";


export default function Home() {
  // Initialize Lenis + GSAP animations globally on the page
  
  return (
    <>
      <HeroSection />
      <SolutionsSection />
      <HorizontalScrollSection />
      <ProofOfScaleSection />
      <CaseStudySection />
      <InsightsSection />

    </>
  );
}


