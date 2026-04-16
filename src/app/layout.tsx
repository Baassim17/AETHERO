import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";


const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aetherrobotics.com"),
  title: "Aether Robotics | Built for the environments humans cannot survive",
  description:
    "Aether Robotics builds autonomous humanoid robots for hazardous industrial environments, nuclear decommissioning, deep-sea mining, and disaster response. Our Atlas continuous intelligence platform and Titan chassis redefine robotics.",
  icons: {
    icon: "/seo/favicon_light.png",
    apple: "/seo/favicon_256_dark.jpg",
  },
  openGraph: {
    title: "Aether Robotics",
    description:
      "Aether Robotics builds autonomous humanoid robots for hazardous industrial environments, nuclear decommissioning, deep-sea mining, and disaster response.",
    images: ["/seo/og-home.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aether Robotics",
    description:
      "Aether Robotics builds autonomous humanoid robots for hazardous industrial environments.",
    images: ["/seo/og-home.jpg"],
  },
};

import Navbar from "@/components/aether/Navbar";
import FooterSection from "@/components/aether/FooterSection";
import ClientAnimationWrapper from "@/components/aether/ClientAnimationWrapper";
import KeyedContentWrapper from "@/components/aether/KeyedContentWrapper";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <ClientAnimationWrapper />
        <Navbar />
        <KeyedContentWrapper>
          {children}
        </KeyedContentWrapper>
        <FooterSection />
      </body>
    </html>
  );
}
