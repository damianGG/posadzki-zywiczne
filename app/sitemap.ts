import type { MetadataRoute } from "next";
import { unstable_cache } from "next/cache";
import { getAllBlogPosts } from "@/lib/blog";
import { getAllRealizacje } from "@/lib/realizacje";
import { localServicePages } from "@/lib/local-service-pages";
import { SITE_URL } from "@/lib/site-config";
import { catalogSystems } from "@/lib/floor-system-catalog";
import { stoneCities } from "@/lib/stone-cities";

// Render on request, not at build time when the database may be unavailable.
export const dynamic = "force-dynamic";

// Cache only complete lists. A failed refresh keeps the last successful snapshot;
// with no snapshot, fail the request instead of publishing a partial sitemap.
const getSitemapRealizacje = unstable_cache(
  () => getAllRealizacje(true),
  ["sitemap-complete-realizacje-v1"],
  { revalidate: 3600, tags: ["published-realizacje"] },
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const allPosts = getAllBlogPosts();
  const allRealizacje = await getSitemapRealizacje();

  const posts = allPosts.map((post) => {
    const updated = new Date(post.updatedAt || post.publishedAt);

    return {
      url: `${SITE_URL}/blog/${post.id}`,
      ...(!Number.isNaN(updated.getTime()) ? { lastModified: updated } : {}),
    };
  });

  const realizacje = allRealizacje.map((realizacja) => {
    const projectDate = new Date(realizacja.updatedAt || realizacja.date);

    return {
      url: `${SITE_URL}/realizacje/${realizacja.slug}`,
      ...(!Number.isNaN(projectDate.getTime()) ? { lastModified: projectDate } : {}),
    };
  });

  const staticPages = [
    "/",
    "/posadzki-zywiczne-na-balkony",
    "/garaze",
    "/posadzki-elektrostatyczne",
    "/kuchnia-salon",
    "/pomieszczenia-czyste",
    "/parkingi",
    "/hale-magazyny",
    "/gastronomia",
    "/zamow",
    "/kalkulator",
    "/systemy",
    "/kontakt",
    "/realizacje",
    "/blog",
    "/kamienny-dywan",
  ].map((path) => ({ url: `${SITE_URL}${path}` }));

  const systemPages = catalogSystems.filter(system => !system.isConcept).map(system => ({ url: `${SITE_URL}/systemy/${system.slug}` }));
  const cityPages = stoneCities.map(city => ({ url: `${SITE_URL}/kamienny-dywan/${city.slug}` }));
  const localPages = Object.keys(localServicePages).map(city => ({ url: `${SITE_URL}/posadzki-zywiczne/${city}` }));
  const entries = [...staticPages, ...systemPages, ...localPages, ...cityPages, ...posts, ...realizacje];
  return [...new Map(entries.map(entry => [entry.url, entry])).values()];
}
