// Exact historical URL aliases; do not transliterate all slugs or redirect unrelated 404s.
export const legacyBlogFileIds = {
  "systemy-flowcrete-do-garazy": "systemy-flowcrete-do-garaży",
  "systemy-sicon-do-garazy": "systemy-sicon-do-garaży",
  "systemy-remmers-do-garazy": "systemy-remmers-do-garaży",
  "systemy-sika-do-garazy": "systemy-sika-do-garaży",
} as const;

export function canonicalBlogId(id: string): string {
  return Object.entries(legacyBlogFileIds).find(([, legacy]) => legacy === id)?.[0] ?? id;
}

export function blogFileIds(id: string): string[] {
  const canonical = canonicalBlogId(id);
  const legacy = Object.prototype.hasOwnProperty.call(legacyBlogFileIds, canonical)
    ? legacyBlogFileIds[canonical as keyof typeof legacyBlogFileIds]
    : undefined;
  return legacy ? [canonical, legacy] : [canonical];
}

// Only verified, topically equivalent historical URLs receive permanent redirects.
export const legacyBlogRedirects: Readonly<Record<string, string>> = {
  "/blog/zywica-epoksydowa-vs-poliuretanowa": "/blog/porowname-posadzek-epoksydowych-i-poliuretanowych",
  "/blog/jak-dobrac-zywice-do-garazu": "/blog/jak-wybrac-zywice-do-garazu",
  "/blog/jak-czyscic-posadzke-zywiczna-w-garazu": "/blog/konserwacja-czyszczenie-posadzek-zywicznych",
  "/blog/jak-przygotowac-podloze-pod-posadzke-zywiczna": "/blog/przygotowanie-podloza-pod-posadzke-zywiczna",
  "/blog/przygotowanie-podloza": "/blog/przygotowanie-podloza-pod-posadzke-zywiczna",
  "/blog/posadzka-zywiczna-w-garazu-kompletny-poradnik": "/blog/jaka-posadzka-zywiczna-do-garazu",
  "/blog/posadzki-zywiczne-w-kuchni": "/blog/posadzki-zywiczne-w-lazience-i-kuchni",
  ...Object.fromEntries(Object.entries(legacyBlogFileIds).map(([id, legacy]) => ["/blog/" + legacy, "/blog/" + id])),
};

export function blogRedirect(path: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(legacyBlogRedirects, path)
    ? legacyBlogRedirects[path]
    : undefined;
}

// Related, but not equivalent enough to justify redirecting the old URL.
const editorialDestinations: Readonly<Record<string, string>> = {
  "/blog/posadzki-epoksydowe": "/blog/porowname-posadzek-epoksydowych-i-poliuretanowych",
  "/blog/posadzki-poliuretanowe": "/blog/porowname-posadzek-epoksydowych-i-poliuretanowych",
  "/blog/czy-posadzka-zywiczna-pochlania-olej": "/blog/posadzki-zywiczne-odpornosc-chemiczna",
  "/blog/posadzka-zywiczna-a-wysoka-temperatura-i-chemikalia": "/blog/posadzki-zywiczne-odpornosc-chemiczna",
  "/blog/czy-posadzka-zywiczna-wytrzyma-ruch-samochodu": "/blog/zywotnosc-i-trwalosc-posadzek-zywicznych",
};

export function repairBlogLinks(html: string, postId?: string): string {
  if (typeof html !== "string") return "";
  // Existing trusted editorial HTML; rewrite only explicit known internal hrefs.
  return html.replace(/<a\b([^>]*?)\bhref\s*=\s*(["'])(.*?)\2([^>]*)>([\s\S]*?)<\/a>/gi,
    (original, before: string, quote: string, href: string, after: string, label: string) => {
      let pathname: string;
      try {
        const url = new URL(href, "https://www.posadzkizywiczne.com");
        if (!["https://www.posadzkizywiczne.com", "https://posadzkizywiczne.com"].includes(url.origin)) return original;
        pathname = decodeURIComponent(url.pathname);
      } catch { return original; }
      // Placeholder and unsupported city article are not valid destinations.
      if (pathname === "/blog/related-topic" || pathname === "/blog/posadzki-zywiczne-krosno") return label;
      const destination = blogRedirect(pathname) ??
        (Object.prototype.hasOwnProperty.call(editorialDestinations, pathname) ? editorialDestinations[pathname] : undefined);
      if (destination && destination === "/blog/" + postId) return label;
      return destination ? `<a${before}href=${quote}${destination}${quote}${after}>${label}</a>` : original;
    });
}
