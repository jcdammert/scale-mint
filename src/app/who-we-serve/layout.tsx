import type { Metadata } from "next";
import { jsonLd, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Who We Serve | Scale Mint",
  description:
    "Scale Mint runs Meta ads and builds the follow up system for automotive businesses, home service contractors, med spas, and insurance agents.",
  alternates: { canonical: "/who-we-serve" },
  openGraph: {
    title: "Who We Serve | Scale Mint",
    description:
      "Scale Mint runs Meta ads and builds the follow up system for automotive businesses, home service contractors, med spas, and insurance agents.",
    url: "/who-we-serve",
  },
  category: "Marketing Agency",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const crumbs = breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Who We Serve", url: "/who-we-serve" },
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
