import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getCatalog, getCategory } from "@/lib/catalog";
import { JsonLd, abs, breadcrumbs, clip, hasParams, ogImage, pageMeta, year } from "@/lib/seo";
import { Explorer } from "@/components/Explorer";
import { CategoryNav, CategoryNavMobile, DocsShell } from "@/components/CategoryNav";
import { groupOf } from "@/lib/taxonomy";

type SP = Record<string, string | string[] | undefined>;

const topIn = (slug: string, n: number) =>
  getCatalog().packages.filter((p) => !p.discontinued && p.categories.some((c) => c.slug === slug)).sort((a, b) => b.scores.health - a.scores.health).slice(0, n);

/** Shared by the cached page (/c/[slug]) and the per-request filtered page (/c/[slug]/f). */
export function categoryMetadata(slug: string, sp: SP): Metadata {
  const cat = getCategory(slug);
  if (!cat) return {};
  const top = topIn(cat.slug, 3).map((p) => p.name);
  const title = `Best Flutter ${cat.name.toLowerCase()} packages (${year()})`;
  return pageMeta({
    title,
    description: clip(`${cat.blurb} Compare ${cat.count} packages${top.length ? ` like ${top.join(", ")}` : ""} by health score, downloads and platform support.`),
    path: `/c/${cat.slug}`,
    image: ogImage(`Best Flutter ${cat.name.toLowerCase()} packages`, clip(cat.blurb, 120), { kind: `${cat.count} packages` }),
    // Filtered/sorted views are the same page; only the plain category is indexed.
    noindex: hasParams(sp),
  });
}

export function CategoryView({ slug, sp }: { slug: string; sp: SP }) {
  const cat = getCategory(slug);
  if (!cat) notFound();
  return (
    <DocsShell nav={<CategoryNav active={slug} />}>
      <CategoryNavMobile active={slug} label={cat.name} />
      <nav className="text-sm text-muted" aria-label="Breadcrumb">
        <Link href="/categories" className="hover:text-ink">Categories</Link>
        <span className="mx-1.5" aria-hidden>/</span>
        <span>{groupOf(slug)}</span>
      </nav>
      <JsonLd
        data={[
          breadcrumbs([{ name: "Categories", path: "/categories" }, { name: cat.name, path: `/c/${slug}` }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `Best Flutter ${cat.name.toLowerCase()} packages`,
            numberOfItems: cat.count,
            itemListElement: topIn(slug, 10).map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: abs(`/p/${p.name}`) })),
          },
        ]}
      />
      <h1 className="mt-2 text-xl">{cat.name}</h1>
      <p className="mb-7 mt-2 max-w-prose text-body">{cat.blurb}</p>
      <Explorer searchParams={sp} lockedCategory={slug} basePath={`/c/${slug}`} />
    </DocsShell>
  );
}
