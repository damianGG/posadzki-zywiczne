import HeroMainPage from "@/app/garaze/components/hero_mainpage";
import { Feature5 } from "@/blocks/feature/feature5";


import SocialProofSection from "@/blocks/socialproofsection/SocialProofSection";
import BlogPreviewSection from "@/components/blog-preview-section";
import { getLatestBlogPosts } from "@/lib/blog";
import { getAllRealizacje } from "@/lib/realizacje";
import CustomerPhotoAnswers from "@/components/customer-photo-answers";
import StoneCarpetTeaser from "@/components/stone-carpet-teaser";
import RelatedRealizations from "@/components/related-realizations";
import Link from "next/link";
import { localServicePages } from "@/lib/local-service-pages";
import { getPreviewBalconyRealization } from "@/lib/preview-balcony-realization";

export const revalidate = 300;

export default async function Home() {
  const latestPosts = getLatestBlogPosts(3);
  const serviceProjects = await getAllRealizacje();
  const balcony = getPreviewBalconyRealization();
  const balconyPrice = balcony?.content?.projectPrice;

  return (
    <main>
      <HeroMainPage variant="home" />
      <Feature5 projects={serviceProjects} />
      <section className="mx-auto max-w-7xl scroll-mt-28 px-4 py-10 sm:px-6" id="home-price-section" aria-labelledby="home-price">
        <h2 id="home-price" className="text-3xl font-semibold tracking-tight">Ile kosztuje posadzka żywiczna?</h2>
        <p className="mt-3 max-w-3xl text-zinc-600">Zobacz przykładowe koszty wykonania posadzki w różnych obiektach. Ostateczna cena zależy od metrażu, stanu podłoża i dobranej technologii.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="flex min-w-0 flex-col rounded-2xl brand-surface p-6">
            <h3 className="text-xl font-semibold tracking-tight">Garaż</h3>
            <p className="mt-2 text-sm font-medium text-zinc-600">Wykonana realizacja · 45 m²</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">7 500 zł <span className="text-base">netto</span></p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">Przygotowanie podłoża, żywica, kratka, cokoły i uszczelnienie. Historyczna cena zlecenia, nie cennik.</p>
            <div className="mt-auto pt-5"><Link href="/garaze#cena" className="inline-block font-semibold underline underline-offset-4">Zobacz dokładny zakres</Link></div>
          </article>
          <article className="flex min-w-0 flex-col rounded-2xl brand-surface p-6">
            <h3 className="text-xl font-semibold tracking-tight">Balkon</h3>
            <p className="mt-2 text-sm font-medium text-zinc-600">{balcony ? `Realizacja · ${balcony.location} · ${balcony.details.surface}` : "Balkony i tarasy"}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{balconyPrice ? <>{balconyPrice.approximate && "ok. "}{balconyPrice.amount.toLocaleString("pl-PL")} zł <span className="text-base">{balconyPrice.basis}</span></> : "Wycena indywidualna"}</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">{balcony ? "Prefabrykowany żelbet, Sikafloor-400 N, płatki akrylowe i lakier. Czas wykonania: 3 dni." : "Dobór systemu do podłoża, warunków zewnętrznych i oczekiwanego wykończenia."}</p>
            <div className="mt-auto pt-5"><Link href={balcony ? `/realizacje/${balcony.slug}` : "/posadzki-zywiczne-na-balkony"} className="inline-block font-semibold underline underline-offset-4">{balcony ? "Zobacz szczegóły realizacji" : "Zobacz posadzki balkonowe"}</Link></div>
          </article>
          <article className="flex min-w-0 flex-col rounded-2xl brand-surface p-6">
            <h3 className="text-xl font-semibold tracking-tight">Hala przemysłowa</h3>
            <p className="mt-2 text-sm font-medium text-zinc-600">Przykładowa powierzchnia · 500 m²</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">Wycena indywidualna</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">Koszt zależy od obciążeń, przygotowania betonu, grubości systemu i warunków pracy obiektu.</p>
            <div className="mt-auto pt-5"><Link href="/hale-magazyny" className="inline-block font-semibold underline underline-offset-4">Zobacz posadzki przemysłowe</Link></div>
          </article>
          <article className="flex min-w-0 flex-col rounded-2xl brand-surface p-6">
            <h3 className="text-xl font-semibold tracking-tight">Gabinet kosmetyczny</h3>
            <p className="mt-2 text-sm font-medium text-zinc-600">Przykład do uzupełnienia</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">Wycena indywidualna</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">Metraż, technologia i zakres wykonania do uzupełnienia.</p>
            <div className="mt-auto pt-5"><Link href="/realizacje" className="inline-block font-semibold underline underline-offset-4">Zobacz realizacje</Link></div>
          </article>
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/kalkulator?typ=garaz" className="rounded-full brand-button px-6 py-3 font-semibold">Oblicz koszt garażu</Link>
          <Link href="/zamow" className="rounded-full border px-6 py-3 font-semibold">Zapytaj o inną posadzkę</Link>
        </div>
      </section>
      <div id="home-realizations" className="scroll-mt-28"><RelatedRealizations title="Zobacz efekty naszych prac" projects={serviceProjects} /></div>
      <SocialProofSection />
      <CustomerPhotoAnswers />
      <StoneCarpetTeaser />
      <section className="container mx-auto max-w-6xl px-4 py-12" aria-labelledby="service-areas-heading">
        <h2 id="service-areas-heading" className="text-2xl font-bold md:text-3xl">Posadzki żywiczne w Twoim mieście</h2>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Realizujemy posadzki żywiczne dla klientów indywidualnych i przemysłowych.
          Sprawdź zakres usług oraz informacje potrzebne do wyceny w wybranym mieście.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(localServicePages).map((page) => (
            <Link key={page.slug} prefetch={false} href={"/posadzki-zywiczne/" + page.slug} className="group rounded-xl border p-6 hover:border-primary">
              <h3 className="text-xl font-semibold group-hover:text-primary">Posadzki żywiczne {page.city}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{page.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <BlogPreviewSection
        posts={latestPosts}
        title="Poradniki o posadzkach żywicznych"
        subtitle="Poznaj systemy epoksydowe i poliuretanowe, zasady przygotowania podłoża oraz praktyczne wskazówki dotyczące wyboru posadzki."
      />
      <section className="brand-surface px-4 py-14 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Dobierzmy posadzkę do Twojego obiektu</h2>
        <p className="mx-auto mt-3 max-w-xl text-stone-600">Podaj metraż i lokalizację. Możesz wybrać wygląd lub poprosić nas o pomoc w doborze.</p>
        <Link href="/zamow" className="mt-6 inline-block rounded-full brand-button px-7 py-3.5 font-semibold">Poproś o indywidualną wycenę</Link>
      </section>
    </main>
  );
}
