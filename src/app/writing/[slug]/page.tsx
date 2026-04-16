"use client";

import React, { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icons } from "@/components/aether/icons";
import { GridSection } from "@/components/aether/LayoutGrid";
import { getArticleBySlug } from "@/lib/articles";

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px]">
      
      {/* Article Hero */}
      <GridSection className="pt-24 pb-32">
        <div className="absolute inset-0 aether-dot-grid opacity-30 pointer-events-none" />
        <div className="px-6 md:px-12 lg:px-24">
          <div className="max-w-4xl relative z-10 gsap-reveal-header">
            <Link href="/writing" className="aether-breadcrumb mb-16 hover:text-primary transition-colors inline-flex group/bread">
              <Icons.arrowRight className="w-3 h-3 rotate-180 mr-2 group-hover/bread:-translate-x-1 transition-transform" />
              <span>Back to Writing</span>
            </Link>
            
            <div className="flex items-center gap-4 mb-8 gsap-reveal">
              <span className="bg-primary/10 text-primary font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-sm">
                {article.category}
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">{article.date}</span>
            </div>

            <div className="overflow-hidden mb-8">
              <div className="word">
                <h1 className="aether-h1 text-balance leading-[1.05]">{article.title}</h1>
              </div>
            </div>
            
            <div className="gsap-reveal">
              <p className="text-xl md:text-2xl text-muted-foreground font-sans leading-relaxed max-w-3xl">
                {article.excerpt}
              </p>
            </div>
          </div>
        </div>
      </GridSection>

      {/* Featured Image */}
      <GridSection borderBottom={false} className="bg-card">
        <div className="px-6 md:px-12 lg:px-24 py-12 w-full">
          <div className="relative w-full aspect-[21/9] bg-muted overflow-hidden border border-border gsap-reveal">
            <Image 
              src={article.image} 
              alt={article.title} 
              fill 
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
          </div>
        </div>
      </GridSection>

      {/* Article Content */}
      <GridSection className="bg-background pt-24 pb-32">
        <div className="px-6 md:px-12 lg:px-24 w-full">
          <div className="max-w-3xl mx-auto">
            {article.content.map((block, idx) => {
              switch (block.type) {
                case 'heading':
                  return <h2 key={idx} className="aether-h2 text-3xl md:text-4xl mt-16 mb-8 gsap-reveal">{block.text}</h2>;
                case 'paragraph':
                  return <p key={idx} className="aether-body text-lg md:text-xl mb-8 gsap-reveal opacity-80 leading-relaxed font-sans">{block.text}</p>;
                case 'list':
                  return (
                    <ul key={idx} className="space-y-4 mb-12 gsap-reveal">
                      {block.items?.map((item, i) => (
                        <li key={i} className="flex items-start gap-4 text-lg md:text-xl opacity-80">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-3 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                case 'image':
                  return (
                    <div key={idx} className="my-16 gsap-reveal">
                      <div className="relative w-full aspect-video bg-muted border border-border overflow-hidden rounded-xl">
                        <Image src={block.url!} alt="Editorial Visual" fill className="object-cover" />
                      </div>
                    </div>
                  );
                default:
                  return null;
              }
            })}
          </div>
          
          {/* Share / Footer */}
          <div className="max-w-3xl mx-auto mt-24 pt-12 border-t border-border flex flex-col md:flex-row items-center justify-between gap-8 gsap-reveal">
            <div className="flex items-center gap-6">
               <span className="font-mono text-[10px] uppercase text-muted-foreground tracking-widest font-bold">Share this article</span>
               <div className="flex gap-4">
                  {[1, 2, 3].map((i) => (
                    <button key={i} className="w-10 h-10 border border-border rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
                       <Icons.logo className="w-4 h-4" />
                    </button>
                  ))}
               </div>
            </div>
            <Link href="/writing" className="aether-btn-secondary">
               View All writing
            </Link>
          </div>
        </div>
      </GridSection>

    </main>
  );
}
