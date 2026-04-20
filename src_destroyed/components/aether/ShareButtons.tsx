"use client";

import Link from "next/link";
import { Icons } from "@/components/aether/icons";
import { useState } from "react";

interface ShareButtonsProps {
  title: string;
}

export function ShareButtons({ title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async (type: "twitter" | "linkedin" | "copy") => {
    const url = window.location.href;
    const text = title;

    if (type === "twitter") {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else if (type === "linkedin") {
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else if (type === "copy") {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        console.warn("Clipboard API not available");
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-24 pt-12 border-t border-border flex flex-col md:flex-row items-center justify-between gap-8 gsap-reveal">
      <div className="flex items-center gap-6">
        <span className="font-mono text-[10px] uppercase text-muted-foreground tracking-widest font-bold">
          Share this article
        </span>
        <div
          className="flex gap-4"
          role="group"
          aria-label="Share article"
        >
          <button
            onClick={() => handleShare("twitter")}
            aria-label="Share on Twitter"
            className="w-11 h-11 border border-border rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
          >
            <Icons.twitter className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleShare("linkedin")}
            aria-label="Share on LinkedIn"
            className="w-11 h-11 border border-border rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
          >
            <Icons.linkedin className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleShare("copy")}
            aria-label={copied ? "Link copied" : "Copy link to clipboard"}
            className="w-11 h-11 border border-border rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
          >
            <Icons.logo className="w-4 h-4" />
          </button>
        </div>
      </div>
      <Link href="/writing" className="aether-btn-primary">
        View All Articles
      </Link>
    </div>
  );
}
