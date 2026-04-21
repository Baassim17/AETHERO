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
    canonical: "https://www.aetherrobotics.com",
  },
  icons: {
    icon: "/seo/favicon_light.webp",
    apple: "/seo/favicon_256_dark.webp",
  },
  openGraph: {
    title: "Aether Robotics",
    description:
      "Aether Robotics builds autonomous humanoid robots for hazardous industrial environments, nuclear decommissioning, deep-sea mining, and disaster response.",
    images: ["https://www.aetherrobotics.com/seo/og-home.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aether Robotics",
    description:
      "Aether Robotics builds autonomous humanoid robots for hazardous industrial environments.",
    images: ["https://www.aetherrobotics.com/seo/og-home.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

import Navbar from "@/components/aether/Navbar";
import FooterSection from "@/components/aether/FooterSection";
import ClientProviders from "@/components/aether/ClientProviders";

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
        <style>{`html, body { background: #0a0b0f !important; }`}</style>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.documentElement.className += ' js-enabled';
              try {
                if (sessionStorage.getItem('aether-preloader-seen') === 'true') {
                  document.documentElement.classList.add('preloader-seen');
                } else {
                  document.documentElement.classList.add('preloader-loading');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <div id="content-wrapper">
          <Navbar />
          <main className="relative z-0">{children}</main>
          <FooterSection />
        </div>
<ClientProviders />
      </body>
    </html>
  );
}