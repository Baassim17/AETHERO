import { Metadata } from "next";
import { getResearchBySlug } from "@/lib/research";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const research = getResearchBySlug(slug);
  return {
    title: research?.title || "Research Paper",
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
