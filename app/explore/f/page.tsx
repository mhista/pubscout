import type { Metadata } from "next";
import { ExploreView, exploreMetadata } from "../view";

// Search, filtered, sorted and paginated /explore views (via middleware.ts). Per request; noindex.
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return { ...exploreMetadata(await searchParams), robots: { index: false, follow: true } };
}

export default async function FilteredExplorePage({ searchParams }: Props) {
  return <ExploreView sp={await searchParams} />;
}
