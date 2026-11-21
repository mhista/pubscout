import type { Metadata } from "next";
import Link from "@/components/Link";
import { getCatalog } from "@/lib/catalog";
import { PubspecSearch } from "@/components/PubspecSearch";
import { CategoryIndex } from "@/components/CategoryIndex";
import { MiniList } from "@/components/MiniList";
import { SITE } from "@/lib/site";
import { JsonLd, abs } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const c = getCatalog();
  const live = c.packages.filter((p) => !p.discontinued);
  const dependable = [...live].filter((p) => p.metrics.downloads30d >= 10_000).sort((a, b) => b.scores.health - a.scores.health).slice(0, 6);
  // Essentials outside pub.dev's top 300: important, but easy to miss.
  const gems = [...live].filter((p) => p.essential && (p.rank == null || p.rank > 300)).sort((a, b) => b.scores.health - a.scores.health).slice(0, 6);
  const fresh = [...live].filter((p) => p.scores.health >= 70).sort((a, b) => Date.parse(b.published) - Date.parse(a.published)).slice(0, 6);

  // Lets Google show a search box for the site, and ties the site to its author.
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.name,
      url: abs("/"),
      description: SITE.description,
      potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${abs("/explore")}?q={search_term_string}` }, "query-input": "required name=search_term_string" },
      author: { "@type": "Person", name: SITE.credit.label, url: SITE.credit.href },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: SITE.name,
      url: abs("/"),
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: SITE.description,
    },
  ];

  return (
    <>
      <JsonLd data={ld} />
      <section className="relative isolate">
      <div aria-hidden className="paper-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="wrap grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:pt-24">
        <div>
          <h1 className="rise-in text-hero font-semibold">Find the right Flutter package.</h1>
          <p className="rise-in mt-6 max-w-[46ch] text-md font-normal text-body" style={{ animationDelay: "90ms" }}>
            Search by what your app needs. Every package is sorted into categories, scored on maintenance, quality and community, and explained with when to use it and when not to.
          </p>
          <p className="mt-4 max-w-[46ch] text-sm text-muted">Installs, versions and docs stay on pub.dev. This is where you decide.</p>
        </div>
        <PubspecSearch count={c.count} />
      </div>
      </section>

      <section className="wrap" aria-labelledby="cats">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 id="cats" className="text-lg">Browse by category</h2>
          <Link href="/categories" className="link text-sm">All categories with descriptions</Link>
        </div>
        <CategoryIndex />
      </section>

      <div className={`wrap mt-20 grid gap-14 md:grid-cols-2 ${gems.length >= 3 ? "xl:grid-cols-3" : ""}`}>
        <MiniList title="Most dependable" note="Highest health scores among packages with 10k+ monthly downloads." items={dependable} href="/explore?sort=health&dl=10000" />
        <MiniList title="Recently released" note="Fresh versions from packages scoring 70 or higher." items={fresh} href="/explore?sort=updated&min=70" />
        {gems.length >= 3 && <MiniList title="Essentials you might have missed" note="Hand-picked packages worth knowing that aren't in pub.dev's top 300." items={gems} href="/explore?essential=1&sort=health" />}
      </div>
    </>
  );
}
