import type { Metadata } from "next";
import { niches } from "@/data/niches";
import { jsonLd, breadcrumbSchema } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const niche = niches.find((n) => n.slug === params.slug);
  if (!niche) return {};
  return {
    title: niche.meta.title,
    description: niche.meta.description,
    alternates: { canonical: `/who-we-serve/${niche.slug}` },
    openGraph: {
      title: `${niche.meta.title} | Scale Mint`,
      description: niche.meta.description,
      url: `/who-we-serve/${niche.slug}`,
    },
    twitter: {
      title: `${niche.meta.title} | Scale Mint`,
      description: niche.meta.description,
    },
    category: "Marketing Agency",
  };
}

export default function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const niche = niches.find((n) => n.slug === params.slug);
  if (!niche) return <>{children}</>;

  const crumbs = breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Who We Serve", url: "/who-we-serve" },
    { name: niche.label, url: `/who-we-serve/${niche.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }}
      />
      {children}
    </>
  );
}
