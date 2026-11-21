import type { Metadata } from "next";
import { ExploreView, exploreMetadata } from "./view";

// Unfiltered /explore: built once per deploy, served from cache. Filtered views go to ./f (middleware.ts).
export const revalidate = false;

export const metadata: Metadata = exploreMetadata({});

export default function ExplorePage() {
  return <ExploreView sp={{}} />;
}
