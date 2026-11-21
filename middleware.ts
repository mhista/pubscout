import { NextResponse, type NextRequest } from "next/server";

/**
 * /c/<slug> and /explore with no query are cached static pages. With filters, sort, search
 * or a page number they're rewritten to the per-request route (…/f), keeping the visitor's URL.
 * `_rsc` is Next's own client-navigation cache key, not a filter, so it's ignored.
 */
export function middleware(req: NextRequest) {
  const keys = [...req.nextUrl.searchParams.keys()].filter((k) => k !== "_rsc");
  if (!keys.length) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = `${url.pathname.replace(/\/$/, "")}/f`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/explore", "/c/:slug"] };
