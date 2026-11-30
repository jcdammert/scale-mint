import { niches } from "@/data/niches";
import { notFound } from "next/navigation";
import NichePageClient from "./NichePageClient";

export function generateStaticParams() {
  return niches.map((n) => ({ slug: n.slug }));
}

export default function NichePage({ params }: { params: { slug: string } }) {
  const niche = niches.find((n) => n.slug === params.slug);
  if (!niche) notFound();
  return <NichePageClient niche={niche} />;
}
