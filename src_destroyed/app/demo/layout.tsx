import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Request Demo",
  description:
    "Deploy Aether Robotics systems to your high-risk environments. Get in touch with our engineering team.",
};

export default function DemoLayout({ children }: { children: ReactNode }) {
  return children;
}
