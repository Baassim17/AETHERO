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
    <div className="max-w-3xl mx-auto mt-32 pt-16 border-t border-border flex flex-col items-center text-center gap-10 gsap-reveal">
      <div className="flex flex-col items-center gap-6">
        <span className="font-mono text-[10px] uppercase text-muted-foreground tracking-[0.3em] font-bold">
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
            className="w-12 h-12 border border-border rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:scale-110 group"
          >
            <Icons.twitter className="w-4 h-4 transition-transform group-hover:rotate-12" />
          </button>
          <button
            onClick={() => handleShare("linkedin")}
            aria-label="Share on LinkedIn"
            className="w-12 h-12 border border-border rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:scale-110 group"
          >
            <Icons.linkedin className="w-4 h-4 transition-transform group-hover:-rotate-12" />
          </button>
          <button
            onClick={() => handleShare("copy")}
            aria-label={copied ? "Link copied" : "Copy link to clipboard"}
            className="w-12 h-12 border border-border rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:scale-110 group relative"
          >
            {copied ? (
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-mono py-1 px-2 rounded whitespace-nowrap animate-in fade-in slide-in-from-bottom-2">Copied!</span>
            ) : null}
            <Icons.logo className="w-4 h-4 transition-transform group-hover:scale-110" />
          </button>
        </div>
      </div>
    </div>
  );
}
