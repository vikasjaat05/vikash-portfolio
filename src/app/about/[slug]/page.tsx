import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategory } from "@/data/portfolio";
import { getAllFounderSlugs, getFounder } from "@/lib/team-data";
import { MemberPage } from "@/features/about/components/member-page";
import { plainDashes } from "@/features/about/utils";

export async function generateStaticParams() {
  const slugs = await getAllFounderSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const founder = await getFounder(slug);
  if (!founder) return {};

  const title = `${founder.name} - ${founder.role} Profile | Vikash Choudhary`;
  const description = plainDashes(`${founder.bio} Specialized in ${founder.focus}.`);
  const url = `https://vikash.website/about/${founder.slug}`;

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
      type: "profile",
      images: founder.avatar ? [{ url: founder.avatar, alt: `${founder.name} - ${founder.role}` }] : undefined,
    },
  };
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const founder = await getFounder(slug);
  if (!founder) notFound();

  return <MemberPage founder={founder} category={getCategory(founder.categorySlug)} />;
}
