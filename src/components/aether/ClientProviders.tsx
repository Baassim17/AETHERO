"use client";

import dynamic from "next/dynamic";

const ClientAnimationWrapper = dynamic(
  () => import("@/components/aether/ClientAnimationWrapper"),
  { ssr: false }
);

const Preloader = dynamic(
  () => import("@/components/aether/Preloader"),
  { ssr: false }
);

export default function ClientProviders() {
  return (
    <>
      <Preloader />
      <ClientAnimationWrapper />
    </>
  );
}