import { revalidatePath, revalidateTag } from "next/cache";

// Called only after committing a mutation. Paths also cover a cold start
// served from the bundled snapshot, when the data tag may not exist yet.
export function invalidatePortfolio() {
  try {
    revalidateTag("public-portfolio");
    for (const url of ["/", "/realizacje", "/galeria", "/garaze", "/sitemap.xml", "/api/realizacje",
      "/posadzki-zywiczne-na-balkony", "/kamienny-dywan", "/kuchnia-salon", "/schody", "/hale-magazyny", "/pomieszczenia-czyste", "/parkingi", "/posadzki-elektrostatyczne"]) {
      revalidatePath(url);
    }
    for (const page of ["/realizacje/[slug]", "/realizacje/kategoria/[category]", "/systemy/[slug]",
      "/blog/[slug]", "/kamienny-dywan/[city]", "/posadzki-zywiczne/[city]"]) revalidatePath(page, "page");
  } catch (error) {
    console.error("Portfolio cache invalidation failed after commit", error);
  }
}
