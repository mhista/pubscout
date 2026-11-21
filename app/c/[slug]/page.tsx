import type { Metadata } from "next";
import { getCatalog } from "@/lib/catalog";
import { CategoryView, categoryMetadata } from "./view";

// The unfiltered category page is the same for everyone: built once per deploy and served
// from cache (no per-visit rendering). Any URL with filters, sort, search or a page number is
// routed by middleware.ts to ./f, which renders per request.
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return getCatalog().categories.filter((c) => c.count).map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return categoryMetadata((await params).slug, {});
}

export default async function CategoryPage({ params }: Props) {
  return <CategoryView slug={(await params).slug} sp={{}} />;
}
