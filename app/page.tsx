import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, Phone, Star, Home as House, Factory } from "lucide-react";
import HeroMainPage from "@/app/garaze/components/hero_mainpage";
import { getLatestBlogPosts } from "@/lib/blog";
import { getAllRealizacje } from "@/lib/realizacje";
import { localServicePages } from "@/lib/local-service-pages";
import { productionHall } from "@/lib/featured-projects";
import { serviceGroups } from "@/lib/service-navigation";
import { GOOGLE_MAPS_PROFILE_URL, displayedReviewsAverage, googleReviews } from "@/lib/google-reviews";
import { SITE_PHONE } from "@/lib/site-config";
import { brands } from "@/lib/floor-system-catalog";
import { getCategoryDisplayName } from "@/lib/realizacje-helpers";
import OrderFlow from "@/components/order-flow";
import GarageEstimate from "@/components/garage-estimate";

export const revalidate = 300;

const workSteps = [
  ["Rozmowa i wycena", "Prześlij metraż i zdjęcia. Ustalimy, jak korzystasz z pomieszczenia i co powinna uwzględniać oferta."],
  ["Ocena podłoża", "Sprawdzamy beton, wilgotność i miejsca wymagające naprawy. Uzgadniamy kolor, fakturę i zakres prac."],
  ["Wykonanie", "Przygotowujemy powierzchnię, gruntujemy ją i nakładamy kolejne warstwy dobranego systemu."],
  ["Odbiór posadzki", "Oglądamy wykończenie razem z Tobą. Wyjaśniamy, kiedy można wejść, wjechać autem i jak czyścić posadzkę."],
];

const questions = [
  ["Co wysłać do wyceny?", "Podaj miejscowość, metraż i przeznaczenie pomieszczenia. Dołącz zdjęcie całej podłogi i zbliżenie pęknięć. W przypadku hali przyda się też rzut oraz opis ruchu wózków."],
  ["Czy można położyć żywicę na płytkach?", "Tak, jeśli płytki dobrze trzymają się podłoża. Sprawdzamy ich przyczepność i stan fug. Odspojone fragmenty trzeba usunąć, a powierzchnię przygotować mechanicznie."],
  ["Jak wygląda połączenie ze ścianą?", "Możemy wykonać cokół w kolorze podłogi lub wyoblenie ułatwiające mycie. Wysokość i uszczelnienie ustalamy w ofercie."],
  ["Jak dobrać powierzchnię na balkon lub taras?", "Uwzględniamy nasłonecznienie, spadki i odprowadzanie wody. Na mokrej powierzchni ważna jest przyczepność. Kamienny dywan wymaga odpowiedniej hydroizolacji pod spodem."],
  ["Kiedy można wjechać do garażu?", "Zależy to od systemu, temperatury i czasu utwardzania ostatniej warstwy. Termin wjazdu samochodem podajemy przy odbiorze. Na ruch pieszy zwykle można pozwolić wcześniej."],
];

function Heading({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><p className="brand-eyebrow">{label}</p><h2 className="home-title">{children}</h2></div>;
}

function ReviewGrid({ reviews }: { reviews: typeof googleReviews }) {
  return <div className="review-grid">
    {reviews.map(review => (
      <figure key={review.id}>
        <span className="flex gap-1" role="img" aria-label={review.rating + " na 5"}>
          {Array.from({ length: review.rating }, (_,i) => <Star key={i} size={16} fill="currentColor" aria-hidden="true" />)}
        </span>
        {review.content ? <blockquote>{review.content}</blockquote> : <p className="my-6 flex-1">Ocena bez komentarza</p>}
        <figcaption>{review.author}{review.excerpt ? " · fragment opinii" : ""}</figcaption>
      </figure>
    ))}
  </div>;
}

export default async function Home() {
  const posts = getLatestBlogPosts(3);
  const portfolio = await getAllRealizacje();
  const projects = portfolio.filter(p => p.images.main && p.slug);
  const picks = [...new Set([
    projects.find(p => p.category === "garaze"), projects.find(p => p.slug === productionHall),
    projects.find(p => p.category === "balkony-tarasy"), ...projects,
  ].filter(p => p !== undefined))].slice(0, 3);
  const cities = Object.values(localServicePages);
  const featured = googleReviews.filter(r => r.content && !r.excerpt).slice(0,3);
  const remaining = googleReviews.filter(r => !featured.includes(r));
  const rating = displayedReviewsAverage.toFixed(1).replace(".", ",");
  return (
    <main className="home">
      <HeroMainPage />
      <section className="home-numbers site-shell" aria-label="Nasze doświadczenie">
        <Link href="/realizacje"><strong>{portfolio.length}</strong><span>Realizacje w portfolio</span></Link>
        <a href="#opinie-google"><strong>{rating}<Star fill="currentColor" size={19} aria-hidden="true" /></strong><span>Średnia z {googleReviews.length} wybranych opinii Google</span></a>
        <a href="#producenci"><strong>4</strong><span>Producenci systemów żywicznych</span></a>
      </section>

      <section className="site-shell home-section" aria-labelledby="services-heading">
        <p className="brand-eyebrow">Zakres usług</p>
        <h2 className="home-title" id="services-heading">Gdzie potrzebujesz posadzki?</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {serviceGroups.map((group,i) => (
            <article key={group.title} id={i ? "home-services-business" : "home-services-private"} className="service-group">
              {i ? <Factory className="mb-5 text-emerald-800" size={32} strokeWidth={1.6} aria-hidden="true" /> : <House className="mb-5 text-emerald-800" size={32} strokeWidth={1.6} aria-hidden="true" />}
              <h3>{i ? "Firma i przemysł" : "Dom i garaż"}</h3>
              <p>{i ? "Dobieramy posadzkę do ruchu wózków, obciążeń i sposobu mycia." : "Porównaj kolory i faktury do wnętrz oraz na zewnątrz."}</p>
              {group.items.map(item => <Link className="home-row" key={item.href} href={item.href}>{item.title}<ArrowUpRight /></Link>)}
            </article>
          ))}
        </div>
      </section>

      <section className="home-section site-shell" id="home-realizations">
        <div className="home-split">
          <Heading label="Portfolio">Wybrane realizacje</Heading>
          <Link href="/realizacje" className="text-link">Wszystkie realizacje <ArrowUpRight /></Link>
        </div>
        <div className="project-grid">
          {picks.map(project => {
            const size = String(project.details.surface || "").trim();
            return <Link key={project.slug} href={`/realizacje/${project.slug}`} className="project-link">
              <div><Image alt={project.title} src={project.images.main} fill sizes="(min-width: 1280px) 395px, (min-width: 768px) 32vw, 88vw" className="object-cover" /></div>
              <h3>{project.slug === productionHall ? "Hala produkcyjna" : getCategoryDisplayName(project.category)} <ArrowUpRight /></h3>
              <p>{project.location}{size && " · " + size + (/^\d+([,.]\d+)?$/.test(size) ? " m²" : "")}</p>
            </Link>;
          })}
        </div>
      </section>

      <div className="cost-band">
        <div className="site-shell cost-grid home-section">
          <section id="home-price-section">
            <Heading label="Koszt wykonania">Ile kosztuje posadzka żywiczna?</Heading>
            <p className="mt-5">Cenę ustalamy na podstawie powierzchni, stanu betonu i wykończenia. Sprawdź, co obejmowała jedna z naszych realizacji.</p>
            <div className="cost-example">
              <p>Garaż 45 m² · cena zrealizowanego zlecenia</p>
              <p><strong>7 500 zł</strong> netto</p>
              <p className="flex items-start gap-2"><Check size={19} className="mt-1 shrink-0" /> Przygotowanie podłoża, żywica, kratka, cokoły i uszczelnienie.</p>
              <Link href="/garaze#cena" className="text-link">Zobacz zakres prac <ArrowUpRight /></Link>
            </div>
          </section>
          <GarageEstimate />
        </div>
      </div>

      <section className="home-section site-shell">
        <Heading label="Etapy realizacji">Jak pracujemy?</Heading>
        <ol className="work-steps">
          {workSteps.map(([title,copy],i) => <li key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></li>)}
        </ol>
      </section>

      <section id="opinie-google" className="home-section site-shell">
        <div className="home-split">
          <Heading label="Opinie z Google">Co mówią klienci?</Heading>
          <a className="text-link" href={GOOGLE_MAPS_PROFILE_URL} target="_blank" rel="noopener noreferrer">Opinie w Google <ArrowUpRight /></a>
        </div>
        <ReviewGrid reviews={featured} />
        {remaining.length > 0 && <details className="review-more">
          <summary className="text-link">Pozostałe opinie ({remaining.length}) <ChevronDown /></summary>
          <ReviewGrid reviews={remaining} />
        </details>}
      </section>

      <section id="producenci" className="home-section site-shell">
        <Heading label="Producenci">Na jakich systemach pracujemy?</Heading>
        <div className="brand-list">
          {(["sika","flowcrete","sto","sicon"] as const).map(id => <Link key={id} href={"/systemy#"+id}>{brands[id].name}<ArrowUpRight /></Link>)}
        </div>
      </section>

      <section className="home-section site-shell home-faq">
        <div>
          <Heading label="Przed realizacją">Częste pytania</Heading>
          <a className="text-link mt-6" href={"tel:"+SITE_PHONE}><Phone />507 384 619</a>
        </div>
        <div>
          {questions.map(([question,answer]) => <details key={question}>
            <summary>{question}<ChevronDown /></summary><p>{answer}</p>
          </details>)}
          <details><summary>Gdzie wykonujecie posadzki?<ChevronDown /></summary>
            <div className="pb-5">{cities.map(city => <Link key={city.slug} className="home-row" href={"/posadzki-zywiczne/"+city.slug}>Posadzki żywiczne {city.city}<ArrowUpRight /></Link>)}</div>
          </details>
          <details><summary>Gdzie przeczytam więcej o żywicach?<ChevronDown /></summary>
            <div className="pb-5">{posts.map(post => <Link key={post.id} className="home-row" href={"/blog/"+post.id}>{post.title}<ArrowUpRight /></Link>)}
            <Link href="/blog" className="text-link mt-4">Wszystkie poradniki <ArrowUpRight /></Link></div>
          </details>
        </div>
      </section>
      <Suspense fallback={<div id="zamow" className="site-shell py-12"><Link className="action brand-button" href="/zamow">Wyceń posadzkę</Link></div>}>
        <OrderFlow />
      </Suspense>
    </main>
  );
}
