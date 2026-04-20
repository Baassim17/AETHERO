"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icons } from "@/components/aether/icons";
import { GridSection } from "@/components/aether/LayoutGrid";
import { ARTICLES } from "@/lib/articles";
import HydrationSafeWrapper from "@/components/aether/HydrationSafeWrapper";

const CATEGORIES = [
  "All",
  "Case Study",
  "Engineering",
  "Software",
  "Design",
  "Hardware",
  "Company",
] as const;

export default function WritingPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredArticles =
    activeCategory === "All"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === activeCategory);

  const FULL_WIDTH_ARTICLE = filteredArticles[0];
  const GRID_ARTICLES = filteredArticles.slice(1);

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px]">
      <HydrationSafeWrapper>
        {/* Hero Section */}
        <GridSection className="pt-24 pb-32">
          <div className="absolute top-[288px] left-0 right-0 bottom-0 aether-dot-grid opacity-30 pointer-events-none" />
          <div className="px-6 md:px-12 lg:px-24">
            <div className="max-w-4xl relative z-10 gsap-reveal-header" id="hero-headline">
              <div className="aether-breadcrumb mb-16">
                <span>03 - Writing</span>
                <span className="w-12 h-px bg-border"></span>
              </div>{" "}
              <div className="overflow-hidden">
                <div className="word">
                  <h1 className="aether-h1 font-normal tracking-tight text-balance leading-[1.05]">
                    Dispatches from the{" "}
                    <span className="text-primary italic">frontier</span> of
                    autonomous industrial robotics.
                  </h1>
                </div>
              </div>
              <div className="gsap-reveal">
                <p className="aether-body max-w-2xl mb-12">
                  Dispatches from the frontier of autonomous industrial
                  robotics. We share our technical breakthroughs, case studies,
                  and engineering philosophy.
                </p>
              </div>
              {/* Category Filter Bar */}
              <div
                role="group"
                aria-label="Filter articles by category"
                className="gsap-reveal flex flex-wrap gap-2 sm:gap-4 pt-8 border-t border-border"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    aria-pressed={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`font-mono text-[10px] sm:text-xs uppercase tracking-widest transition-colors px-2 py-2 ${
                      activeCategory === cat
                        ? "text-primary font-bold"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </GridSection>

        <GridSection className="bg-card">
          <div className="px-6 md:px-12 lg:px-24 py-24 w-full">
            {/* Featured Full Width Article */}
            {FULL_WIDTH_ARTICLE && (
              <div className="mb-24 gsap-reveal">
                <Link
                  href={`/writing/${FULL_WIDTH_ARTICLE.slug}`}
                  className="group block text-foreground"
                >
                  <div className="relative w-full aspect-[21/9] bg-muted overflow-hidden mb-8 border border-border">
                    <Image
                      src={FULL_WIDTH_ARTICLE.image}
                      alt={FULL_WIDTH_ARTICLE.title}
                      fill
                      sizes="100vw"
                      className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-700 opacity-80" />

                    {/* Floating badge */}
                    <div className="absolute top-6 left-6 flex items-center gap-4">
                      <span className="bg-primary/90 backdrop-blur text-primary-foreground font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-sm shadow-xl">
                        {FULL_WIDTH_ARTICLE.category}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="col-span-12 md:col-span-8">
                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-sans font-semibold tracking-tight transition-colors mb-6 text-balance group-hover:text-primary">
                        {FULL_WIDTH_ARTICLE.title}
                      </h3>
                      <p className="text-muted-foreground text-lg mb-6 max-w-3xl line-clamp-2">
                        {FULL_WIDTH_ARTICLE.excerpt}
                      </p>
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-muted-foreground">
                          {FULL_WIDTH_ARTICLE.date}
                        </span>
                        <span className="w-4 h-px bg-border"></span>
                        <span className="text-primary font-mono text-[10px] sm:text-xs uppercase font-bold tracking-widest flex items-center group-hover:translate-x-1 transition-transform">
                          Read Article <Icons.arrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            )}

            {/* Empty State */}
            {filteredArticles.length === 0 && (
              <div className="text-center py-24">
                <p className="aether-body text-muted-foreground">
                  No articles found in this category.
                </p>
              </div>
            )}

            {/* Standard Grid Articles */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {GRID_ARTICLES.map((article) => (
                <Link
                  href={`/writing/${article.slug}`}
                  key={article.slug}
                  className="group flex flex-col gsap-reveal text-foreground"
                >
                  <div className="aspect-[4/3] w-full bg-muted overflow-hidden relative mb-6 border border-border">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-primary/10 text-primary font-mono text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-sm">
                      {article.category}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {article.date}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-sans font-semibold tracking-tight group-hover:text-primary transition-colors mb-4 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground font-sans text-sm line-clamp-2 flex-grow mb-6">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto">
                    <span className="text-primary font-mono text-[10px] sm:text-xs uppercase font-bold tracking-widest flex items-center group-hover:translate-x-1 transition-transform">
                      Read Article <Icons.arrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </GridSection>

      </HydrationSafeWrapper>
    </main>
  );
}
