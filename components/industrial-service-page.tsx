import { getRealizacjeByCategory } from "@/lib/realizacje";
import { localServicePages, isProjectInCity } from "@/lib/local-service-pages";
import KitchenComparison from "@/components/kitchen-comparison";
import Link from "next/link";
import HallGuide from "@/components/hall-guide";
import ServiceHero from "@/components/service-hero";
import { quoteFor } from "@/lib/quote-links";
import { SITE_EMAIL, SITE_PHONE } from "@/lib/site-config";
import { serviceGroups } from "@/lib/service-navigation";
import RelatedSystems from "@/components/related-systems";
import { industrialServices } from "@/lib/industrial-services";

const applications = {
  "hale-magazyny": {
    image: "/hala-wegrzce.webp", alt: "Jasnoszara posadzka w hali w Węgrzcach",
    location: "Hala · Węgrzce koło Krakowa",
    description: "Chcesz wiedzieć, kiedy znów wjadą wózki. Ustalamy etapy prac i czas utwardzania, a fakturę posadzki dobieramy do ruchu i sposobu mycia hali.",
  },
  parkingi: {
    image: "/garaz/garaz-hala.png", alt: "Samochód na jasnej posadzce w hali",
    description: "Zimą na parking trafia sól i błoto. Dobieramy fakturę do mycia maszynowego i ruchu na rampach. Wspólnie planujemy, kiedy można otwierać kolejne strefy.",
  },
  gastronomia: {
    image: "/gastronomia.jpg", alt: "Jasna podłoga w kuchni przemysłowej",
    description: "Pod koniec zmiany liczy się każda minuta. Planujemy cokoły, spadki i okolice wpustów tak, żeby ekipie łatwiej było domyć również trudno dostępne miejsca.",
  },
  "pomieszczenia-czyste": {
    image: "/produkcja.jpg", alt: "Przykładowa przestrzeń produkcyjna",
    description: "Zaczynamy od procedur mycia i listy używanych preparatów. Uzgadniamy detale przy ścianach i przejściach, żeby ułatwić zespołowi codzienną dezynfekcję.",
  },
};

export default async function IndustrialServicePage({ slug }: { slug: keyof typeof industrialServices }) {
  const page = industrialServices[slug];
  const projects = slug === "hale-magazyny"
    ? (await getRealizacjeByCategory("przemysl")).filter(p => p.slug && p.images.main).slice(0, 3) : [];
  const services = serviceGroups.flatMap(group => [...group.items]);
  return (
    <main className="service-page">
      <ServiceHero path={"/" + slug} eyebrow="Firma i przemysł" title={page.title}
        {...applications[slug]} more={slug === "hale-magazyny" ? ["#dobor", "Dobierz system"] : slug === "gastronomia" ? ["#metamorfoza", "Przed i po"] : ["#zakres", "Zakres prac"]} />
      {slug === "hale-magazyny" && <HallGuide />}
      {slug === "gastronomia" && <KitchenComparison />}
      <div id="zakres" className="site-shell home-section">
        <p className="brand-eyebrow">Przed rozpoczęciem prac</p>
        <h2 className="home-title">Co ustalimy wspólnie?</h2>
        <p className="guide-intro mb-10">{page.intro}</p>
        <div className="grid gap-8 md:grid-cols-2">{page.sections.map(([title, text]) => (
          <section key={title} className="rounded-xl border p-6"><h2 className="text-2xl font-semibold">{title}</h2><p className="mt-4 leading-relaxed text-muted-foreground">{text}</p></section>
        ))}</div>
        <section className="mt-12" aria-labelledby="service-faq">
          <h2 id="service-faq" className="text-2xl font-semibold">Pytania przed wyborem posadzki</h2>
          {page.questions.map(([question, answer]) => <details key={question} className="mt-4 border-b pb-4"><summary className="cursor-pointer py-2 font-medium">{question}</summary><p className="mt-2 leading-relaxed text-muted-foreground">{answer}</p></details>)}
        </section>
        {slug === "hale-magazyny" ? (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold">Realizacje przemysłowe</h2>
            {projects.map(project => {
              const city = Object.values(localServicePages).find(c => isProjectInCity(project.location, c.city))
              return <div key={project.slug} className="flex flex-wrap gap-3 border-b py-4">
                <Link className="font-semibold underline" href={"/realizacje/" + project.slug}>{project.title}</Link>
                {city && <Link className="underline" href={"/posadzki-zywiczne/" + city.slug}>Oferta {city.cityLocative}</Link>}
              </div>
            })}
            <Link className="text-link mt-6" href="/realizacje/kategoria/przemysl">Zobacz realizacje przemysłowe</Link>
          </section>
        ) : (
          <section className="mt-12 rounded-xl bg-muted/40 p-6">
            <h2 className="text-2xl font-semibold">Poznaj zakres naszych prac</h2>
            <p className="mt-3 text-muted-foreground">W portfolio znajdziesz zdjęcia i opisy wykonanych prac. Zastosowany system i zakres podajemy przy konkretnym projekcie.</p>
            <Link href="/realizacje" className="mt-4 inline-block font-semibold underline">Zobacz portfolio realizacji</Link>
          </section>
        )}
        {(slug === "parkingi" || slug === "hale-magazyny") && <RelatedSystems application={slug === "parkingi" ? "parkingi" : "hale"} />}
        <section className="mt-12" aria-labelledby="related-services">
          <h2 id="related-services" className="text-2xl font-semibold">Powiązane usługi</h2>
          <div className="mt-4 flex flex-wrap gap-3">{page.related.map(href => <Link key={href} href={href} className="rounded-lg border px-4 py-3 hover:bg-muted">{services.find(service => service.href === href)?.title}</Link>)}</div>
        </section>
      </div>
      <section className="cost-band">
        <div className="site-shell home-section">
          <p className="brand-eyebrow">Plan realizacji</p>
          <h2 className="home-title">Kiedy obiekt ma wrócić do pracy?</h2>
          <p className="max-w-2xl leading-relaxed">Podaj termin, metraż i lokalizację. Specyfikację projektu możesz przesłać na <a className="underline" href={"mailto:" + SITE_EMAIL}>{SITE_EMAIL}</a>.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="action brand-accent-button" href={quoteFor("/" + slug)}>Wyceń posadzkę</Link>
            <a className="action hero-secondary" href={"tel:" + SITE_PHONE}>Zadzwoń 507 384 619</a>
          </div>
        </div>
      </section>
    </main>
  );
}
