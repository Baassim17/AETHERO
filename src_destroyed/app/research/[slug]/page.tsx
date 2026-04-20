import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icons } from "@/components/aether/icons";
import { GridSection } from "@/components/aether/LayoutGrid";
import { RESEARCH_PAPERS, getResearchBySlug } from "@/lib/research";
import HydrationSafeWrapper from "@/components/aether/HydrationSafeWrapper";
import { ShareButtons } from "@/components/aether/ShareButtons";

export function generateStaticParams() {
  return RESEARCH_PAPERS.map((paper) => ({
    slug: paper.slug,
  }));
}

export default function ResearchPaperPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const article = getResearchBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background relative selection:bg-primary selection:text-white pt-[72px] md:pt-[180px]">
      <HydrationSafeWrapper>
        {/* Article Hero */}
        <GridSection className="pt-24 pb-32">
          <div className="absolute top-[288px] left-0 right-0 bottom-0 aether-dot-grid opacity-30 pointer-events-none" />
          <div className="px-6 md:px-12 lg:px-24">
            <div className="max-w-4xl relative z-10 gsap-reveal-header" id="hero-headline">
              <Link
                href="/research"
                className="aether-breadcrumb mb-16 hover:text-primary transition-colors inline-flex group/bread"
              >
                <Icons.arrowRight className="w-3 h-3 rotate-180 mr-2 group-hover/bread:-translate-x-1 transition-transform" />
                <span>Back to Research</span>
              </Link>

              <div className="flex items-center gap-4 mb-8 gsap-reveal">
                <span className="bg-primary/10 text-primary font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-sm">
                  {article.category}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {article.date}
                </span>
              </div>

              <div className="overflow-hidden mb-8">
                <div className="word">
                  <h1 className="aether-h1 text-balance leading-[1.05]">
                    {article.title}
                  </h1>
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
                sizes="100vw"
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
                  case "heading":
                    return (
                      <h2
                        key={idx}
                        className="aether-h2 text-3xl md:text-4xl mt-16 mb-8 gsap-reveal"
                      >
                        {block.text}
                      </h2>
                    );
                  case "paragraph":
                    return (
                      <p
                        key={idx}
                        className="aether-body text-lg md:text-xl mb-8 gsap-reveal opacity-80 leading-relaxed font-sans"
                      >
                        {block.text}
                      </p>
                    );
                  case "list":
                    return (
                      <ul key={idx} className="space-y-4 mb-12 gsap-reveal">
                        {block.items?.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-4 text-lg md:text-xl opacity-80"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-3 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  case "image":
                    return (
                      <div key={idx} className="my-16 gsap-reveal">
                        <div className="relative w-full aspect-video bg-muted border border-border overflow-hidden rounded-xl">
                          <Image
                            src={block.url!}
                            alt="Editorial Visual"
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                    );
                  default:
                    return null;
                }
              })}
            </div>

            <ShareButtons title={article.title} />
          </div>
        </GridSection>
      </HydrationSafeWrapper>
    </main>
  );
}
