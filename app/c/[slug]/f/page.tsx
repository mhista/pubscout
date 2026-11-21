import type { Metadata } from "next";
import { CategoryView, categoryMetadata } from "../view";

// Filtered / sorted / paginated category views (reached via middleware.ts; the visitor's URL
// stays /c/<slug>?…). Rendered per request; noindex.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  return { ...categoryMetadata((await params).slug, await searchParams), robots: { index: false, follow: true } };
}

export default async function FilteredCategoryPage({ params, searchParams }: Props) {
  return <CategoryView slug={(await params).slug} sp={await searchParams} />;
}
