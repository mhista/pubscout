import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * next/link with background prefetching OFF.
 *
 * Next prefetches every link that scrolls into view. On pages that list 30 packages
 * (plus a 31-link category sidebar) that meant dozens of extra page fetches per visit,
 * and crawlers that run JavaScript do it too. Most of those pages are rendered on
 * demand, so it burned Vercel's Fast Origin Transfer allowance. Clicks still navigate
 * client-side, just without the speculative downloads.
 */
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
