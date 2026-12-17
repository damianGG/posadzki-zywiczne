import type { BlogPost } from "@/lib/blog"

const STOPWORDS = new Set([
  "posadzki", "posadzka", "zywiczna", "zywiczne", "zywicznych", "oraz",
  "czy", "jak", "dla", "jest", "sie", "nie", "nad", "pod", "tez",
  "ktory", "ktora", "ktore", "przy", "bez", "poradnik", "sprawdz",
])

function normalize(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
}

function words(value: string): Set<string> {
  return new Set(normalize(value).match(/[a-z0-9]{4,}/g)?.filter((word) => !STOPWORDS.has(word)) ?? [])
}

function topicTags(post: BlogPost): Set<string> {
  return new Set(post.tags.map(normalize))
}

/** Only links to published, existing blog posts; deterministic for server rendering. */
export function getRelatedArticles(post: BlogPost, allPosts: BlogPost[], limit = 3): BlogPost[] {
  const tags = topicTags(post)
  const titleWords = words(post.title)
  const category = normalize(post.category)

  return allPosts
    .filter((candidate) => candidate.id !== post.id && candidate.status === "published")
    .map((candidate) => {
      const candidateTags = topicTags(candidate)
      const sharedTags = [...tags].filter((tag) => candidateTags.has(tag)).length
      const sharedWords = [...titleWords].filter((word) => words(candidate.title).has(word)).length
      const sameCategory = category && category === normalize(candidate.category) ? 3 : 0
      const score = sharedTags * 4 + sharedWords * 2 + sameCategory
      return { candidate, score }
    })
    .filter(({ score }) => score >= 3)
    .sort((a, b) => b.score - a.score || b.candidate.publishedAt.localeCompare(a.candidate.publishedAt))
    .slice(0, limit)
    .map(({ candidate }) => candidate)
}

export function getRelatedService(post: BlogPost): { href: string; title: string; description: string } | null {
  // Match exact editorial IDs before general topic heuristics. Existing local
  // service landing pages only; other city guides retain their current URLs.
  const cities: Record<string, string> = { rzeszow: "Rzeszów", krakow: "Kraków", warszawa: "Warszawa", katowice: "Katowice", lublin: "Lublin" }
  const city = post.id.replace(/^posadzki-zywiczne-/, "")
  if (post.id === "posadzki-zywiczne-" + city && Object.prototype.hasOwnProperty.call(cities, city)) {
    return {
      href: "/posadzki-zywiczne/" + city,
      title: "Posadzki żywiczne " + cities[city] + " – oferta",
      description: "Zobacz zakres prac, zdjęcia dostępnych realizacji i sposób przygotowania zapytania o wycenę.",
    }
  }
  const editorial: Record<string, { href: string; title: string; description: string }> = {
    "ile-trwa-schniecie-posadzki-zywicznej": { href: "/garaze", title: "Posadzki do garażu – wykonanie i wycena", description: "Zobacz wykończenia oraz sposób planowania prac." },
    "ile-kosztuje-posadzka-zywiczna-w-garazu": { href: "/kalkulator?typ=garaz", title: "Kalkulator ceny posadzki garażowej", description: "Oblicz orientacyjny koszt na podstawie metrażu i wykończenia." },
    "posadzki-zywiczne-w-lazience-i-kuchni": { href: "/kuchnia-salon", title: "Posadzki żywiczne do domu", description: "Poznaj rozwiązania do wnętrz i dobór systemu." },
    "grubosc-posadzki-zywicznej": { href: "/systemy", title: "Systemy posadzek żywicznych", description: "Porównaj technologie według zastosowania i dokumentacji producentów." },
    "zywotnosc-i-trwalosc-posadzek-zywicznych": { href: "/", title: "Posadzki żywiczne – oferta wykonania", description: "Zobacz rodzaje posadzek, zdjęcia realizacji i możliwości wyceny." },
    "posadzki-zywiczne-podloze-drewniane": { href: "/kuchnia-salon", title: "Posadzki żywiczne do wnętrz", description: "Sprawdź ofertę i skonsultuj przydatność konkretnego podłoża." },
    "posadzki-zywiczne-zimowe-aplikacje": { href: "/zamow", title: "Dobór systemu i terminu wykonania", description: "Prześlij informacje o obiekcie oraz warunkach temperaturowych." },
    "odpornosc-posadzki-zywicznej-na-scieranie": { href: "/hale-magazyny", title: "Posadzki przemysłowe do hal i magazynów", description: "Dobierz system do ścierania, ruchu i obciążeń." },
    "posadzka-zywiczna-showroom-samochodowy": { href: "/hale-magazyny", title: "Posadzki do obiektów użytkowych", description: "Sprawdź rozwiązania dla obiektów o wymagających warunkach eksploatacji." },
    "czy-posadzka-zywiczna-nadaje-sie-na-taras": { href: "/posadzki-zywiczne-na-balkony", title: "Posadzki na balkony i tarasy", description: "Zobacz wykończenia i zasady doboru systemu zewnętrznego." },
  }
  if (Object.prototype.hasOwnProperty.call(editorial, post.id)) return editorial[post.id]
  // Match the main subject before incidental words in the article body.
  const subject = normalize(post.title + " " + post.id)
  if (/\b(hal[aeiy]|halach|magazyn[a-z]*)\b/.test(subject) && !/garaz|balkon|taras/.test(subject)) {
    return {href:"/hale-magazyny", title:"Posadzki do hal i magazynów", description:"Porównaj systemy do ruchu wózków, stref mokrych i produkcji."}
  }
  if (/garaz/.test(subject) && !/balkon|taras|parking/.test(subject)) {
    return {href:"/garaze", title:"Posadzka żywiczna do garażu", description:"Zobacz wykończenia i oblicz cenę z cokołem."}
  }
  const topic = normalize([post.title, post.excerpt, post.category, ...post.tags, post.content.slice(0, 2000)].join(" "))
  if (/kamienn(y|ego|ym|e) dywan/.test(topic)) {
    return {
      href: "/kamienny-dywan",
      title: "Kamienny dywan na taras i schody",
      description: "Poznaj budowę systemu, wymagania hydroizolacji i poradniki dla miast Podkarpacia.",
    }
  }
  if (/balkon|taras|kamienny dywan/.test(topic)) {
    return {
      href: "/posadzki-zywiczne-na-balkony",
      title: "Systemy żywiczne na balkony i tarasy",
      description: "Poznaj możliwości wykonania nawierzchni zewnętrznych i poproś o dobór systemu.",
    }
  }
  if (/garaz|parking|samochod/.test(topic)) {
    return {
      href: "/garaze",
      title: "Posadzki żywiczne do garażu",
      description: "Sprawdź rozwiązania do garaży i umów wycenę na podstawie stanu podłoża.",
    }
  }
  return null
}
