import type { Realizacja, RealizacjaCategory } from "../types/realizacje"

export type GuideScope = { city?: string; categories: RealizacjaCategory[] }
type Guide = { id: string; title: string; portfolio?: GuideScope }
const fold = (s: string) => s.toLowerCase().replace(/ł/g,"l").normalize("NFD")
  .replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim()

// Some legacy CMS records store the service area rather than the town.
const corrections: Record<string, {city?: string; category?: RealizacjaCategory}> = {
  "krakow-posadzka-zywiczna-w-garazu-pod-krakowem-trwalosc-i-estetyka-garaz": {"city":"Izdebnik"},
  "krakow-posadzka-zywiczna-w-garazu-w-krakowie-trwalosc-i-estetyka-garaz": {"category":"garaze"},
  "krakow-schody-zywiczne-epoksydowe-w-krakowie-trwalosc-i-styl-schody": {"category":"schody"},
  "olkusz-posadzki-epoksydowe-w-pomieszczeniach-czystych-olkusz-gastronomia": {"category":"pomieszczenia-czyste"},
}

export function projectInCity(project: Realizacja, city: string) {
  const town = corrections[project.slug]?.city ?? project.location.split(/[,;]/)[0]
  return Boolean(city.trim()) && fold(town) === fold(city)
}

function rank(scope: GuideScope, project: Realizacja) {
  const fix = corrections[project.slug]
  if (!scope.categories.includes(fix?.category ?? project.category)) return 0
  if (!scope.city) return 1
  return projectInCity(project, scope.city) ? (scope.categories.length === 1 ? 3 : 2) : 0
}

// getAllRealizacje supplies published projects in descending date order.
export function projectsForGuide(scope: GuideScope, projects: Realizacja[]) {
  return projects.filter(p => p.slug && p.images.main && rank(scope, p)).slice(0, 3)
}

export function guidesForProject(project: Realizacja, posts: Guide[]) {
  return posts.flatMap(p => {
    const score = p.portfolio && rank(p.portfolio, project)
    return score ? [{ id: p.id, title: p.title, score }] : []
  }).sort((a,b) => b.score - a.score).slice(0, 3)
}
