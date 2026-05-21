import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StaticContentPage } from "@/components/static-content-page";
import { legalPages } from "@/lib/static-pages";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(legalPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = legalPages[slug];

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description
  };
}

export default async function LegalPage({ params }: PageProps) {
  const { slug } = await params;
  const page = legalPages[slug];

  if (!page) {
    notFound();
  }

  return <StaticContentPage page={page} pageKind="legal" pageSlug={slug} />;
}
