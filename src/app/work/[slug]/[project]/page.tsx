import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProjectParams, getProject } from "@/data/portfolio";
import { CaseStudyPage } from "@/features/work/components/case-study-page";
import { plainDashes } from "@/features/work/lib/project-utils";

export function generateStaticParams() {
  return getAllProjectParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; project: string }>;
}): Promise<Metadata> {
  const { slug, project } = await params;
  const result = getProject(slug, project);
  if (!result || !result.item) return {};

  const { item, category } = result;
  const title = `${plainDashes(item.title)} - ${category.label} Case Study | Vikash Choudhary`;
  const description = `${item.description} Built with ${item.tags.slice(0, 3).join(", ")} by Web & Shopify Developer Vikash Choudhary.`;
  const url = `https://vikash.website/work/${category.slug}/${item.slug}`;

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      images: item.imageUrl ? [{ url: item.imageUrl, alt: `${plainDashes(item.title)} - ${category.label} project by Vikash Choudhary` }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string; project: string }>;
}) {
  const { slug, project } = await params;
  const result = getProject(slug, project);
  if (!result || !result.category) notFound();

  const { category, item } = result;

  return <CaseStudyPage category={category} item={item} />;
}
