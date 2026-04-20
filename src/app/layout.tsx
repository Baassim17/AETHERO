import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aetherrobotics.com"),
  title: {
    template: "%s | Aether Robotics",
    default:
      "Aether Robotics | Built for the environments humans cannot survive",
  },
  description:
    "Aether Robotics builds autonomous humanoid robots for hazardous industrial environments, nuclear decommissioning, deep-sea mining, and disaster response. Our Atlas continuous intelligence platform and Titan chassis redefine robotics.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/seo/favicon_light.webp",
    apple: "/seo/favicon_256_dark.webp",
  },
  openGraph: {
    title: "Aether Robotics",
    description:
      "Aether Robotics builds autonomous humanoid robots for hazardous industrial environments, nuclear decommissioning, deep-sea mining, and disaster response.",
    images: ["/seo/og-home.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aether Robotics",
    description:
      "Aether Robotics builds autonomous humanoid robots for hazardous industrial environments.",
    images: ["/seo/og-home.webp"],
  },
};

import Navbar from "@/components/aether/Navbar";
import FooterSection from "@/components/aether/FooterSection";
import ClientAnimationWrapper from "@/components/aether/ClientAnimationWrapper";
import KeyedContentWrapper from "@/components/aether/KeyedContentWrapper";
import Preloader from "@/components/aether/Preloader";

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.className += ' js-enabled';`,
          }}
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <div id="main-content-wrapper">
          <Navbar />
          <KeyedContentWrapper>{children}</KeyedContentWrapper>
          <FooterSection />
        </div>
        <Preloader />
        <ClientAnimationWrapper />
      </body>
    </html>
  );
}
