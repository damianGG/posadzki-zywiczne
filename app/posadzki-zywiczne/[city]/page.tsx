import { projectInCity } from "@/lib/portfolio-guides";
import { garageCase, garageCasePrice, garageTerms } from "@/lib/calculator-terms";
import ServiceHero from "@/components/service-hero";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllRealizacje } from "@/lib/realizacje";
import { absoluteUrl, SITE_EMAIL, SITE_URL } from "@/lib/site-config";
import { generatePageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/structured-data";
import { getLocalServicePage } from "@/lib/local-service-pages";

export const revalidate = false;
export const dynamic = "force-static";
export const dynamicParams = true;


type Props = { params: Promise<{ city: string }> };

// Render on the first request. Content changes are invalidated by the publisher.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const page = getLocalServicePage(city);
  if (!page) return { robots: { index: false }, title: "Nie znaleziono strony" };
  return generatePageMetadata({
    title: page.title,
    description: page.description,
    path: `/posadzki-zywiczne/${page.slug}`,
    image: "/garaz/garaz-zywica-2.jpg",
  });
}

function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function formatSurface(value: string): string {
  const number = value.trim();
  return /^\d+(?:[.,]\d+)?$/.test(number) ? number + " m²" : number;
}

export default async function LocalServicePage({ params }: Props) {
  const { city } = await params;
  const page = getLocalServicePage(city);
  if (!page) notFound();

  const url = absoluteUrl(`/posadzki-zywiczne/${page.slug}`);
  const quote = "/zamow?miasto=" + encodeURIComponent(page.city);
  const all = await getAllRealizacje();
  const projects = all
    .filter(project =>
      Boolean(project.slug && project.images.main) &&
      projectInCity(project, page.city),
    ).slice(0, 6);

  const examples = {
    katowice: ["Gliwice", "Chorzów", "Siemianowice Śląskie"],
    krakow: ["Olkusz"],
    rzeszow: ["Mielec", "Przemyśl", "Sędziszów Małopolski"],
    lublin: ["Dębica", "Głogów Małopolski"],
    warszawa: ["Gliwice", "Mielec"],
  }[page.slug];
  const featured = examples.flatMap(town =>
    all.filter(item => item.slug && item.images.main && projectInCity(item, town))
      .filter(item => page.slug !== "warszawa" || item.slug.includes("garaz"))
      .slice(0, 1)
  );
  const heroProject = projects[0] ?? (["rzeszow", "krakow", "katowice"].includes(page.slug) ? featured[0] : undefined);
  const intro = {
    katowice: "Realizacje na Górnym Śląsku",
    krakow: "Zobacz też posadzkę w pomieszczeniu czystym w Olkuszu",
    rzeszow: "Garaże na Podkarpaciu",
    lublin: "Jak wyglądają wykończenia balkonów? Przykłady z Podkarpacia",
    warszawa: "Porównaj garaże z Gliwic i Mielca",
  }[page.slug];

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Strona główna", url: SITE_URL },
    { name: "Posadzki żywiczne " + page.city, url },
  ]);

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": url + "#service",
    name: "Wykonanie posadzek żywicznych " + page.city,
    serviceType: "Wykonanie posadzek żywicznych",
    description: page.description,
    url,
    provider: { "@id": SITE_URL + "/#organization" },
    areaServed: { "@type": "City", name: page.city, address: { "@type": "PostalAddress", addressCountry: "PL" } },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  // Only mark up photos that are actually displayed and have a verified DB location.
  const gallery = projects.map(project => ({
    "@type": "ImageObject",
    contentUrl: project.images.main,
    caption: project.title + " – " + project.location,
    associatedMedia: { "@type": "WebPage", url: absoluteUrl("/realizacje/" + project.slug) },
  }));

  return (
    <main className="service-page min-w-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(service) }} />
      {gallery.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@type": "ImageGallery",
              "@id": url + "#galeria",
              name: "Udokumentowane realizacje – " + page.city,
              image: gallery,
            }),
          }}
        />
      )}

      <ServiceHero
        path={"/posadzki-zywiczne/" + page.slug} eyebrow="Wykonanie i renowacja"
        title={"Posadzki żywiczne " + page.city}
        description={page.slug === "krakow" ? "Planujesz garaż, balkon lub halę w Krakowie? Zobacz nasze prace, porównaj wykończenia i prześlij zdjęcia podłoża do wyceny." : page.slug === "rzeszow" ? "Od garażu po halę produkcyjną w Rzeszowie. Zobacz, jak przygotowujemy beton i dobieramy fakturę do ruchu i częstotliwości mycia." : "Powiedz, co najtrudniej Ci dziś domyć i jak korzystasz z podłogi. Dobierzemy fakturę, zaplanujemy prace i ustalimy termin powrotu do codziennych zajęć."}
        image={heroProject?.images.main || "/garaz/garaz-zywica-2.jpg"}
        alt={heroProject?.title || "Przykładowe wykończenie posadzki żywicznej w garażu"}
        location={heroProject?.location || "Przykład technologii – poza lokalnym portfolio"} project={heroProject?.slug}
        more={["#local-cost-heading", "Sprawdź koszt"]}
      />

      <section className="container mx-auto max-w-6xl px-4 py-12">
        <nav aria-label="Obszary oferty" className="mb-8 flex flex-wrap gap-3 text-sm">
          {[["Garaże", "/garaze"], ["Domy i mieszkania", "/kuchnia-salon"], ["Balkony i tarasy", "/posadzki-zywiczne-na-balkony"], ["Hale i magazyny", "/hale-magazyny"], ["ESD", "/posadzki-elektrostatyczne"], ["Realizacje", "/realizacje"]].map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full border px-4 py-2 font-medium hover:border-primary">{label}</Link>
          ))}
        </nav>
        <h2 className="text-2xl font-bold md:text-3xl">Jak dobieramy posadzkę {page.cityLocative}?</h2>
        <p className="mt-4 max-w-4xl leading-relaxed text-muted-foreground">{page.lead}</p>
        <p className="mt-4 max-w-4xl leading-relaxed text-muted-foreground">{page.localContext}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { title: "Ocena podłoża", description: "Sprawdzamy stan betonu, rysy, wilgotność i istniejące warstwy." },
            { title: "Dobór systemu", description: "Ustalamy wymaganą odporność, fakturę, grubość i warunki eksploatacji." },
            { title: "Wycena i realizacja", description: "Przygotowujemy zakres, harmonogram oraz zalecenia użytkowania." },
          ].map(item => (
            <div key={item.title} className="rounded-xl border bg-background p-6">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {projects.length > 0 && (
        <section className="bg-muted/30 py-14" aria-labelledby="local-projects-heading">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 id="local-projects-heading" className="text-2xl font-bold md:text-3xl">
              Posadzki żywiczne {page.city} – zdjęcia naszych realizacji
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              Poniższe zdjęcia pochodzą z opublikowanych kart wykonanych projektów.
              Przy każdej realizacji podajemy jej lokalizację i udokumentowane szczegóły.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map(project => (
                <Link key={project.slug} href={`/realizacje/${project.slug}`}
                  className="group overflow-hidden rounded-xl border bg-background transition-shadow hover:shadow-lg">
                  <div className="relative aspect-[4/3]">
                    <Image src={project.images.main}
                      alt={`${project.title} – ${project.location}`}
                      fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold leading-snug group-hover:text-primary">{project.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {project.location}
                      {project.details.surface && " · " + formatSurface(project.details.surface)}
                    </p>
                    {project.details.system && <p className="mt-2 text-sm">{project.details.system}</p>}
                    <span className="mt-3 block text-sm font-medium text-primary">Zobacz zdjęcia i opis prac</span>
                  </div>
                </Link>
              ))}
            </div>
            <Link href="/realizacje" className="mt-7 inline-block font-medium text-primary underline-offset-4 hover:underline">
              Zobacz całe portfolio
            </Link>
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section className="container mx-auto max-w-6xl px-4 py-10" aria-labelledby="regional-heading">
          <h2 id="regional-heading" className="text-2xl font-bold">{intro}</h2>
          <p className="mt-3 text-muted-foreground">
            {page.slug === "warszawa" ? "Przy wycenie garażu w Warszawie podaj metraż, stan betonu i dostęp do prądu. Możesz dołączyć zdjęcia rys oraz wjazdu."
              : page.slug === "lublin" ? "Do wyceny balkonu w Lublinie dołącz zdjęcia całej powierzchni, progu i krawędzi. Opisz, gdzie zbiera się woda."
              : "Wybierz realizację, aby zobaczyć zdjęcia i opis wykonanych prac."}
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {featured.map(item => (
              <Link key={item.slug} href={"/realizacje/" + item.slug} className="overflow-hidden rounded-xl border">
                <div className="relative aspect-[4/3]">
                  <Image fill src={item.images.main} alt={item.title} sizes="(max-width: 768px) 100vw, 360px" className="object-cover" />
                </div>
                <div className="p-4">
                  <strong>{item.location}{item.details.surface && " · " + formatSurface(item.details.surface)}</strong>
                  <p className="mt-1 text-sm">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link className="mt-5 inline-block font-semibold text-primary underline" href={quote}>Wyceń podobną posadzkę {page.cityLocative}</Link>
        </section>
      )}

      <section className="container mx-auto max-w-6xl px-4 py-12" aria-labelledby="local-cost-heading">
        <div className="grid gap-6 rounded-2xl border bg-muted/30 p-6 md:grid-cols-2 md:items-center md:p-8">
          <div>
            <h2 id="local-cost-heading" className="text-2xl font-bold md:text-3xl">Ile kosztuje posadzka żywiczna {page.cityLocative}?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">Cena zależy od metrażu, stanu betonu, systemu i zakresu napraw. {garageTerms}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/kalkulator?typ=garaz" className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">Oblicz koszt garażu</Link>
              <Link href={quote} className="rounded-lg border bg-background px-5 py-3 font-semibold">Wyceń inny obiekt</Link>
            </div>
          </div>
          <div className="rounded-xl border bg-background p-5">
            <p className="text-sm font-medium text-muted-foreground">Przykład z naszego portfolio – garaż {garageCase.area} m²</p>
            <p className="mt-2 text-3xl font-bold">{garageCasePrice} netto</p>
            <p className="mt-3 text-sm text-muted-foreground">Historyczna cena konkretnego zlecenia, a nie aktualny cennik lokalny. Zakres obejmował przygotowanie podłoża, żywicę, kratkę, cokoły i uszczelnienie.</p>
            <Link href="/garaze#cena" className="mt-4 inline-block font-semibold text-primary underline underline-offset-4">Zobacz zakres przykładowej realizacji</Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl space-y-12 px-4 py-14">
        {page.sections.map(section => (
          <div key={section.title} className="max-w-4xl">
            <h2 className="text-2xl font-bold">{section.title}</h2>
            {section.paragraphs.map(text => <p key={text} className="mt-4 leading-relaxed text-muted-foreground">{text}</p>)}
          </div>
        ))}
        <div className="max-w-4xl rounded-xl border p-6">
          <h2 className="text-2xl font-bold">Wycena posadzki – czego potrzebujemy?</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Podaj metraż, miejscowość, zdjęcia podłoża i planowane zastosowanie.
            Wycena zależy między innymi od przygotowania betonu, napraw, systemu,
            wykończenia i szczegółów takich jak cokoły i dylatacje.
            Bez oceny podłoża nie podajemy niezweryfikowanej ceny za m².
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link href={quote} className="font-semibold text-primary underline-offset-4 hover:underline">Wyślij zapytanie</Link>
            <a href={`mailto:${SITE_EMAIL}`} className="font-semibold text-primary underline-offset-4 hover:underline">{SITE_EMAIL}</a>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-14" aria-labelledby="faq-heading">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 id="faq-heading" className="text-2xl font-bold md:text-3xl">Pytania o posadzki żywiczne {page.cityLocative}</h2>
          <dl className="mt-6 grid max-w-4xl gap-5">
            {page.faq.map(item => (
              <div key={item.question} className="rounded-xl border bg-background p-6">
                <dt className="font-semibold">{item.question}</dt>
                <dd className="mt-3 leading-relaxed text-muted-foreground">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold">Zobacz szczegóły oferty i poradniki</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Link href="/garaze" className="rounded-lg border p-5 font-semibold hover:border-primary">Posadzki żywiczne do garaży</Link>
          <Link href="/kuchnia-salon" className="rounded-lg border p-5 font-semibold hover:border-primary">Posadzki do domów i mieszkań</Link>
          <Link href="/posadzki-zywiczne-na-balkony" className="rounded-lg border p-5 font-semibold hover:border-primary">Balkony i tarasy</Link>
          <Link href="/posadzki-elektrostatyczne" className="rounded-lg border p-5 font-semibold hover:border-primary">Posadzki elektrostatyczne ESD</Link>
          <Link href="/hale-magazyny" className="rounded-lg border p-5 font-semibold hover:border-primary">Posadzki przemysłowe do hal</Link>
          <Link href="/parkingi" className="rounded-lg border p-5 font-semibold hover:border-primary">Posadzki parkingowe</Link>
          <Link href="/systemy" className="rounded-lg border p-5 font-semibold hover:border-primary">Systemy epoksydowe i poliuretanowe</Link>
          <Link href={`/blog/posadzki-zywiczne-${page.slug}`} className="rounded-lg border p-5 font-semibold hover:border-primary">
            {page.slug === "rzeszow" ? "Pięć realizacji w Rzeszowie – od kuchni po halę" : `Poradnik techniczny – ${page.city}`}
          </Link>
          {page.slug === "krakow" && (
            <Link href="/blog/posadzki-esd-krakow" className="rounded-lg border p-5 font-semibold hover:border-primary">ESD w Krakowie – jak wyznaczyć strefę EPA do wyceny?</Link>
          )}
          {page.slug === "rzeszow" && (
            <>
              <Link href="/blog/posadzka-zywiczna-do-garazu-rzeszow" className="rounded-lg border p-5 font-semibold hover:border-primary">Żywica do garażu w Rzeszowie – płatki czy kwarc?</Link>
              <Link href="/blog/posadzki-esd-rzeszow" className="rounded-lg border p-5 font-semibold hover:border-primary">Posadzki ESD w Rzeszowie – wycena i pomiary</Link>
            </>
          )}
        </div>
        {page.slug === "rzeszow" && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold">Posadzki dla firm w Rzeszowie</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Link href="/blog/posadzka-zywiczna-przemyslowa-rzeszow" className="rounded-lg border p-5 font-semibold hover:border-primary">Hale i magazyny – jak dobrać system do ruchu wózków?</Link>
              <Link href="/blog/renowacja-posadzek-rzeszow" className="rounded-lg border p-5 font-semibold hover:border-primary">Renowacja posadzek – kiedy wystarczy naprawa?</Link>
              <Link href="/blog/posadzka-do-warsztatu-rzeszow" className="rounded-lg border p-5 font-semibold hover:border-primary">Warsztat samochodowy – podnośniki i płyny eksploatacyjne</Link>
              <Link href="/blog/posadzki-do-zakladow-spozywczych-rzeszow" className="rounded-lg border p-5 font-semibold hover:border-primary">Zakłady spożywcze – przykład kuchni w Millenium Hall</Link>
            </div>
          </div>
        )}
        <p className="mt-8 text-muted-foreground">
          Prace wyceniamy indywidualnie po ustaleniu zakresu.{" "}
          <Link href={quote} className="font-semibold text-primary hover:underline">Skontaktuj się w sprawie realizacji {page.cityLocative}.</Link>
        </p>
      </section>
    </main>
  );
}
