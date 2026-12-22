import { projectInCity } from "@/lib/portfolio-guides";
import { getCategoryDisplayName } from '@/lib/realizacje-helpers';
import type { Realizacja } from '@/types/realizacje';
import Image from 'next/image';
import Link from 'next/link';
import { industrialProjects } from '@/lib/featured-projects';
import { localServicePages } from '@/lib/local-service-pages';
import { Button } from '@/components/ui/button';

interface Props {
  realizacje: Realizacja[];
  selectedCategory?: string;
}

const categories = [
  'garaze', 'przemysl', 'balkony-tarasy', 'schody',
  'domy-mieszkania', 'kuchnie', 'pomieszczenia-czyste', 'esd', 'parkingi',
] as const;

function projectFacts({ location, details }: Realizacja) {
  const area = String(details.surface || '').trim();
  const surface = /^\d+([.,]\d+)?$/.test(area) ? `${area} m²` : area;
  return [location, surface, details.duration].filter(Boolean).join(' · ');
}

/**
 * Server-rendered portfolio listing. Filtering uses links to query-string URLs
 * rather than useSearchParams, so real project links remain in the initial HTML.
 */
export default function RealizacjeClient({ realizacje, selectedCategory }: Props) {
  const active = categories.find(category => category === selectedCategory);
  const filtered = realizacje.filter(project => active === 'przemysl'
    ? (industrialProjects.has(project.slug) || project.category === 'przemysl')
    : !active || project.category === active);
  const hasIndustry = realizacje.some(project => (industrialProjects.has(project.slug) || project.category === 'przemysl'));
  const localCoverage = Object.values(localServicePages).map(page => ({
    ...page,
    count: realizacje.filter(project => project.slug && project.images.main && projectInCity(project, page.city)).length,
  }));

  return (
    <div className="site-shell pt-10 md:pt-16">
      <p className="brand-eyebrow mb-4">Posadzki z bliska</p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
        Nasze realizacje <span className="text-zinc-500">({filtered.length})</span>
      </h1>
      <p className="guide-intro">Wybierz pomieszczenie i zajrzyj do środka. Porównaj wykończenia oraz zobacz, jak przygotowaliśmy podłoże.</p>
      <nav className="mt-5 flex flex-wrap gap-2" aria-label="Filtrowanie realizacji">
        <Button asChild variant={!active ? 'default' : 'outline'} className="h-11 rounded-full px-3">
          <Link href="/realizacje" aria-current={!active ? 'page' : undefined}>Wszystkie</Link>
        </Button>
        {categories.map(category => category === 'przemysl' && !hasIndustry && active !== category ? null : (
          <Button key={category} asChild variant={active === category ? 'default' : 'outline'} className="h-11 rounded-full px-3">
            <Link href={`/realizacje?kategoria=${category}`} aria-current={active === category ? 'page' : undefined}>
              {category === 'przemysl' ? 'Przemysł' : getCategoryDisplayName(category)}
            </Link>
          </Button>
        ))}
      </nav>
      {active === 'esd' && (
        <p className="mt-6">
          <Link className="font-semibold underline" href="/blog/posadzki-zywiczne-sanok">Planowanie prac ESD na przykładzie Sanoka</Link>
          {' · '}<Link className="font-semibold underline" href="/posadzki-elektrostatyczne">Dobór systemu i wycena ESD</Link>
        </p>
      )}
      <section className="mt-8 rounded-2xl border p-5 md:p-6" aria-labelledby="coverage-heading">
        <h2 id="coverage-heading" className="text-xl font-semibold">Realizacje i oferta w Twoim mieście</h2>
        <p className="mt-2 text-sm text-muted-foreground">Liczby obejmują wszystkie kategorie realizacji ze zdjęciem. Przejdź do oferty, aby zobaczyć także przykłady z regionu i zamówić wycenę.</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {localCoverage.map(page => (
            <li key={page.slug}>
              <Link href={"/posadzki-zywiczne/" + page.slug} className="block rounded-xl border p-4 hover:border-primary">
                <span className="block font-semibold">{page.city}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{page.count > 0 ? "Projekty w mieście: " + page.count : "Oferta i przykłady technologii"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="pb-12 pt-6 sm:pt-8" aria-label="Projekty">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-xl text-gray-600">
              {realizacje.length === 0
                ? 'Obecnie przygotowujemy galerię realizacji. Skontaktuj się z nami, aby zobaczyć zdjęcia wykonanych prac.'
                : 'Nie znaleziono projektów w wybranej kategorii.'}
            </p>
            {realizacje.length === 0 ? (
              <Button asChild className="mt-4"><Link href="/kontakt">Zapytaj o nasze realizacje</Link></Button>
            ) : (
              <Button asChild className="mt-4"><Link href="/realizacje">Pokaż wszystkie</Link></Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, index) => (
              <Link key={project.slug} href={`/realizacje/${project.slug}`} className="work-reveal group block min-w-0 rounded-2xl focus-visible:outline-offset-4">
                <article className="h-full">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100">
                    {project.images.main ? (
                      <Image
                        src={project.images.main}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        priority={index === 0}
                        quality={75}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-gray-600">
                        Zdjęcia w przygotowaniu
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-zinc-950">
                      {(industrialProjects.has(project.slug) || project.category === 'przemysl') ? 'Przemysł' : getCategoryDisplayName(project.category)}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-medium text-zinc-600">{projectFacts(project)}</p>
                  <h2 className="mt-1 text-xl font-semibold leading-snug tracking-tight group-hover:underline">
                    {project.title.replace(/ [-–] trwałość i estetyka$/i, '')}
                  </h2>
                  {project.details.color && <p className="mt-2 text-sm text-zinc-600">{project.details.color}</p>}
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
