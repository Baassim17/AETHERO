"use client";

import React from "react";
import HeroSection from "@/components/aether/HeroSection";
import SolutionsSection from "@/components/aether/SolutionsSection";
import HorizontalScrollSection from "@/components/aether/HorizontalScrollSection";
import ProofOfScaleSection from "@/components/aether/ProofOfScaleSection";
import dynamic from "next/dynamic";
import InsightsSection from "@/components/aether/InsightsSection";

const CaseStudySection = dynamic(
  () => import("@/components/aether/CaseStudySection"),
  { ssr: false }
);

export default function Home() {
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
