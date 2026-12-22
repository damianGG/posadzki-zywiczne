import PortfolioStats from "@/components/portfolio-stats";
import { garageCase, garageCasePrice, garageCasePerM2 } from "@/lib/calculator-terms";
import { localServicePages, isProjectInCity } from "@/lib/local-service-pages";
import OilDemo from "./components/oil-test/OilDemo";
import Image from "next/image";
import ServiceHero from "@/components/service-hero";
import GarageEstimate from "@/components/garage-estimate";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { absoluteUrl } from "@/lib/site-config";
import { getRealizacjeByCategory } from "@/lib/realizacje";
import GarageFinishPicker from "./components/garage-finish-picker";
import ProjectPhoto from "@/components/project-photo";
import ServiceSectionNav from "@/components/service-section-nav";
import SocialProofSection from "@/blocks/socialproofsection/SocialProofSection";

const heroImage = "https://res.cloudinary.com/dvvqfkmsw/image/upload/v1793190382/realizacje/chatgpt/posadzka-zywiczna-garaz-30m2-sedziszow-malopolski/garaz-30m2-ral7035-oryginal-b2e28c4ecd288ef1.jpg";

export const metadata: Metadata = {
  title: "Posadzki żywiczne do garażu – wycena z wykonaniem",
  description: `Wpisz metraż i oblicz koszt wykonania posadzki z cokołem. Porównaj zdjęcia garaży i zobacz, co obejmowała realizacja ${garageCase.area} m² za ${garageCasePrice} netto.`,
  keywords: "posadzka żywiczna do garażu, posadzki garażowe, żywica do garażu, płatki dekoracyjne, wycena garażu",
  alternates: { canonical: absoluteUrl("/garaze") },
  openGraph: {
    title: "Posadzki żywiczne do garaży – realizacje i kolory",
    description: "Garaż może wyglądać świetnie. Obejrzyj nasze realizacje, wybierz wykończenie i sprawdź koszt.",
    url: absoluteUrl("/garaze"),
    images: [{ url: heroImage, width: 1200, height: 800, alt: "Garaż z jasnoszarą posadzką żywiczną RAL 7035 w Sędziszowie Małopolskim" }],
  },
};

export const revalidate = false;

const faqs = [
  {
    q: "Jak umyć garaż po zimie?",
    a: "Najpierw odkurz lub zamieć piasek, żeby nie rysował powierzchni. Zmyj sól wilgotnym mopem i zbierz brudną wodę. Do trudniejszych zabrudzeń dobierz preparat zgodny z zaleceniami dla Twojej warstwy wykończeniowej.",
  },
  {
    q: "Czy trzeba wymieniać całą posadzkę, gdy z czasem się zmatowi?",
    a: "Jeśli pozostałe warstwy są w dobrym stanie, często można odnowić samo wykończenie. Przy pęknięciach lub odspojeniach trzeba najpierw sprawdzić podłoże. Zakres i czas gwarancji znajdziesz w ofercie.",
  },
  {
    q: "Czy zdjęcie potwierdza odporność i antypoślizgowość?",
    a: "Zdjęcie pokazuje wygląd i widoczne detale. Nie potwierdza wilgotności betonu, przyczepności, grubości warstw ani klasy antypoślizgowości. Te wymagania ustalamy na podstawie oceny podłoża, doboru systemu i jego dokumentacji.",
  },
  {
    q: "Ile kosztuje posadzka żywiczna w garażu?",
    a: `Koszt zależy od metrażu, betonu, napraw i wykończenia. Cokół jest w cenie. Przykładowy garaż ${garageCase.area} m² wykonaliśmy za ${garageCasePrice} netto. Aktualną wycenę przygotujemy dla Twojego podłoża.`,
  },
  {
    q: "Czy posadzka żywiczna jest śliska?",
    a: "Może być śliska, szczególnie gdy jest mokra. Dlatego do garażu dobieramy fakturę i ewentualną posypkę antypoślizgową do warunków użytkowania. Wykończenie gładkie i strukturalne różnią się także łatwością czyszczenia.",
  },
  {
    q: "Czy żywica może być położona na stary beton?",
    a: "Tak, jeżeli podłoże ma odpowiednią nośność i da się je prawidłowo przygotować. Przed wyceną sprawdzamy m.in. wilgotność, rysy, zanieczyszczenia i dylatacje. Nie każdy stary beton kwalifikuje się do wykonania bez dodatkowych prac.",
  },
  {
    q: "Ile trwa wykonanie posadzki i kiedy można wjechać samochodem?",
    a: "Typowy garaż realizujemy podczas trzech wizyt ekipy. Czas do wejścia pieszo i do pierwszego wjazdu autem zależy od wybranego systemu, temperatury oraz warunków utwardzania. Potwierdzamy go indywidualnie przed rozpoczęciem użytkowania.",
  },
  {
    q: "Czy kolor posadzki żywicznej zmienia się pod wpływem słońca?",
    a: "Niektóre żywice epoksydowe mogą z czasem zmieniać odcień pod wpływem UV. Jeżeli do garażu wpada dużo światła słonecznego, dobieramy warstwę wykończeniową z uwzględnieniem wymaganej odporności na promieniowanie.",
  },
];

export default async function GaragePage() {
  const allGarageProjects = (await getRealizacjeByCategory("garaze"))
    .filter((project) => Boolean(project.slug && project.images.main));
  // Keep documented case studies visible even when newer database entries arrive.
  const featuredSlugs = [
    "posadzka-zywiczna-garaz-100m2-przemysl-ral7035",
    "posadzka-zywiczna-garaz-30m2-sedziszow-malopolski",
  ];
  const projects = [
    ...featuredSlugs.flatMap((slug) => allGarageProjects.filter((project) => project.slug === slug)),
    ...allGarageProjects.filter((project) => !featuredSlugs.includes(project.slug)),
  ].slice(0, 6);
  const garageCities = Object.values(localServicePages).filter(city =>
    allGarageProjects.some(project => isProjectInCity(project.location, city.city)))
  const photoRoot = "/chatgpt-realizacje/posadzka-zywiczna-garaz-100m2-przemysl-ral7035/";
  const detailPhotos = [
    { url: photoRoot + "przemysl-garaz-100m2-wykonczenie-cokolu.jpg", alt: "Cokół i faktura szarej posadzki z płatkami w narożniku garażu w Przemyślu", caption: "Cokół i narożnik · Przemyśl", question: "Jak wykończymy styk ze ścianą?", answer: "Na zdjęciu widać cokół dopasowany do posadzki. Jego wysokość, przygotowanie ściany i uszczelnienie połączenia ustalamy w zakresie wyceny." },
    { url: photoRoot + "przemysl-garaz-100m2-polaczenie-pomieszczen.jpg", alt: "Posadzka z płatkami w garażu oraz przejście do sąsiedniego pomieszczenia", caption: "Przejście między pomieszczeniami · Przemyśl", question: "Co z przejściami i dylatacjami?", answer: "Obejrzyj przebieg podłogi w przejściu. Przy Twoim zleceniu sprawdzimy różnice poziomów, progi i istniejące dylatacje. Wykończenie nie usuwa ruchu konstrukcji." },
    { url: photoRoot + "przemysl-garaz-100m2-strefa-boczna.jpg", alt: "Jasnoszara posadzka z płatkami i odbiciem światła w bocznym pomieszczeniu garażu", caption: "Faktura i odbicie światła · Przemyśl", question: "Czy tak będzie wyglądać w moim świetle?", answer: "Kolor i połysk zmieniają odbiór wraz z oświetleniem. Zdjęcie pomaga wybrać kierunek, a odcień i fakturę potwierdzamy próbką. Ręcznie wykonana powierzchnia ma drobne różnice w układzie płatków." },
  ];

  return (
    <main className="service-page min-w-0">
      <ServiceHero
        path="/garaze" eyebrow="Posadzka żywiczna do garażu"
        title="Czysty garaż bez szorowania fug"
        description="Z kół spływa błoto, a zimą zostaje sól. Z jednolitej posadzki łatwiej zebrać piasek i zmyć ślady opon. W sobotę masz czas na inne plany."
        image={heroImage} alt="Jasnoszara posadzka z płatkami RAL 7035 w garażu"
        location="Sędziszów Małopolski · 30 m² · RAL 7035" project={featuredSlugs[1]}
        more={["#kalkulator", "Sprawdź cenę"]}
        benefits={[
          ["Łatwiej przy ścianach", "Przy myciu podłogi możesz też przetrzeć żywiczny cokół, bez obaw o zabrudzenie tynku."],
          ["Mniej widoczny kurz", "Na delikatnym wzorze z płatków drobiny piasku mniej rzucają się w oczy."],
          ["Spokój na dłużej", "Sprawdzamy beton i uzgadniamy naprawy, zanim przykryjemy go żywicą."],
        ]}
      />

      <ServiceSectionNav items={[{"href":"#cena","label":"Cena"},{"href":"#czyszczenie","label":"Próba z olejem"},{"href":"#wykonczenia","label":"Wykończenia"},{"href":"#realizacje","label":"Zdjęcia"},{"href":"#garaz-detale","label":"Detale"},{"href":"#garaz-przebieg","label":"Przebieg"},{"href":"#garaz-faq","label":"Pytania"},{"href":"#garaz-opinie","label":"Opinie"}]} />
      <div id="cena" className="cost-band">
        <div className="site-shell cost-grid home-section">
          <section aria-labelledby="garaz-cena">
            <p className="brand-eyebrow">Cena i zakres</p>
            <h2 className="home-title" id="garaz-cena">Ile kosztuje posadzka żywiczna w garażu?</h2>
            <p>Wpisz metraż i wybierz podłoże. Ostateczny koszt potwierdzimy po sprawdzeniu betonu i ustaleniu wykończenia.</p>
            <div className="cost-example">
              <p>Przykład zrealizowanego garażu · {garageCase.area} m²</p>
              <p><strong>{garageCasePrice}</strong> netto · ok. {garageCasePerM2} zł/m²</p>
              <p className="mt-4">W tej cenie wyszlifowaliśmy, zaszpachlowaliśmy i zagruntowaliśmy beton. Osadziliśmy kratkę odpływową, wykonaliśmy posadzkę i cokoły oraz uszczelniliśmy styk ze ścianą.</p>
              <p className="mt-3 text-sm">To cena historyczna. Na zdjęciach pokazujemy inne garaże.</p>
            </div>
          </section>
          <GarageEstimate />
        </div>
      </div>

      <OilDemo />
      <GarageFinishPicker />

      <section id="realizacje" aria-labelledby="garage-realizacje" className="scroll-mt-40 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Portfolio</p>
            <h2 id="garage-realizacje" className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Zobacz nasze wykonane garaże.
            </h2>
            <p className="mt-4 text-zinc-600">Otwórz realizację, aby obejrzeć więcej zdjęć i poznać zastosowane rozwiązanie.</p>
          </div>
          <Link href="/realizacje" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-zinc-900 underline underline-offset-4">
            Wszystkie realizacje <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <PortfolioStats projects={allGarageProjects} garages />
        {projects.length > 0 ? (
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Link href={"/realizacje/" + project.slug} key={project.slug} className="work-reveal group block overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                  <Image src={project.images.main} alt={project.title + " – " + project.location} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">{project.location}{project.details.surface ? " · " + project.details.surface + (/^\d+(?:[.,]\d+)?$/.test(project.details.surface) ? " m²" : "") : ""}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-zinc-950">{project.title}</h3>
                  {project.details.color && <p className="mt-2 text-sm text-zinc-600">{project.details.color}</p>}
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">Zobacz zdjęcia <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-9 rounded-2xl bg-zinc-100 p-8 text-zinc-700">
            Zobacz nasze zdjęcia w <Link href="/realizacje" className="font-semibold underline">galerii realizacji</Link>.
          </div>
        )}
        {garageCities.length > 0 && <nav aria-label="Oferta lokalna dla garaży" className="mt-7 flex flex-wrap gap-5">
          {garageCities.map(city => <Link key={city.slug} className="font-semibold underline underline-offset-4" href={"/posadzki-zywiczne/" + city.slug}>Wykonanie posadzki {city.cityLocative}</Link>)}
        </nav>}
      </section>

      {detailPhotos.length > 0 && (
        <section aria-labelledby="garaz-detale" className="brand-surface py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="brand-eyebrow">Jakość w zbliżeniu</p>
              <h2 id="garaz-detale" className="scroll-mt-40 mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">O jakości świadczą szczegóły.</h2>
              <p className="mt-4 leading-relaxed text-zinc-600">Powiększ zdjęcia cokołu, przejścia i faktury. Wszystkie trzy kadry pochodzą z garażu 100 m² w Przemyślu.</p>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {detailPhotos.map((photo) => (
                <article key={photo.url} className="min-w-0 rounded-2xl bg-white p-4 text-zinc-950 sm:p-5">
                  <ProjectPhoto src={photo.url} alt={photo.alt} caption={photo.caption} sizes="(max-width: 768px) 100vw, 33vw" />
                  <h3 className="mt-5 text-xl font-semibold">{photo.question}</h3>
                  <p className="mt-3 leading-relaxed text-zinc-600">{photo.answer}</p>
                </article>
              ))}
            </div>
            <Link href="/realizacje/posadzka-zywiczna-garaz-100m2-przemysl-ral7035" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#007A3D] underline underline-offset-4">
              Zobacz całą realizację z Przemyśla <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      <section aria-labelledby="garaz-przebieg" className="border-y border-zinc-200 bg-zinc-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="garaz-przebieg" className="scroll-mt-40 max-w-2xl text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">Od oceny betonu do gotowej posadzki.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              { number: "01", title: "Oględziny i dobór", content: "Sprawdzamy nośność, wilgotność, pęknięcia oraz dylatacje. Ustalamy wykończenie, kolor i zakres napraw.", shot: "Zbliżenie rysy, dylatacji lub oględzin betonu" },
              { number: "02", title: "Przygotowanie podłoża", content: "Szlifujemy i naprawiamy beton, wykonujemy gruntowanie oraz wymagane warstwy systemu.", shot: "Praca szlifierki na betonie lub etap gruntowania" },
              { number: "03", title: "Detale i odbiór", content: "Wykańczamy posadzkę i cokoły. Informujemy, kiedy można bezpiecznie wejść i wjechać samochodem.", shot: "Detal gotowego cokołu, narożnika i powierzchni posadzki" },
            ].map((step) => (
              <div key={step.number} className="border-t border-zinc-300 pt-5">
                <p className="text-sm font-semibold text-zinc-500">{step.number}</p>
                <h3 className="mt-4 text-xl font-semibold text-zinc-950">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-600">{step.content}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-zinc-600">Typowy garaż wykonujemy podczas trzech wizyt. Termin dopuszczenia ruchu pieszych i pojazdów podajemy osobno, zgodnie z wybranym systemem i warunkami utwardzania.</p>
        </div>
      </section>

      <section aria-labelledby="garaz-dobor" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Technologia, która ma znaczenie</p>
          <h2 id="garaz-dobor" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Kiedy trzeba najpierw zająć się podłożem?</h2>
          <p className="mt-4 leading-relaxed text-zinc-600">
            Do wielu garaży wewnętrznych dobieramy systemy epoksydowe, a przy nasłonecznieniu i innych wymaganiach również odpowiednie warstwy wykończeniowe. Nośność i wilgotność betonu, przyczepność powierzchni oraz odporność na UV zawsze oceniamy dla konkretnego systemu.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 p-6">
            <h3 className="text-lg font-semibold">Trwałość zaczyna się pod żywicą</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">Rysy, wilgoć, dylatacje i słaba warstwa betonu mogą zniweczyć nawet estetyczne wykończenie. Dlatego dobieramy przygotowanie podłoża do jego faktycznego stanu.</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-6">
            <h3 className="text-lg font-semibold">Dobór systemu zamiast przypadkowego produktu</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">Rodzaj gruntu, warstwy zasadniczej, posypki i lakieru wykończeniowego zależy od warunków. Karty techniczne producentów pomagają potwierdzić parametry.</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
          <Link href="/systemy/sika-posadzki-garazowe" className="rounded-full border px-5 py-3 hover:border-zinc-900">Systemy Sika</Link>
          <Link href="/systemy/sicon-posadzki-garazowe" className="rounded-full border px-5 py-3 hover:border-zinc-900">Systemy Sicon</Link>
          <Link href="/systemy/epovio-garaz" className="rounded-full border px-5 py-3 hover:border-zinc-900">EPOVIO · w opracowaniu</Link>
          <Link href="/systemy" className="rounded-full border px-5 py-3 hover:border-zinc-900">Wszystkie systemy</Link>
        </div>
      </section>

      <section aria-labelledby="garaz-faq" className="bg-zinc-50 py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">FAQ</p>
            <h2 id="garaz-faq" className="scroll-mt-40 mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Od pierwszego wjazdu po codzienne mycie</h2>
            <p className="mt-4 text-zinc-600">Wycena, antypoślizgowość, wilgotność podłoża i czas utwardzania — warto znać odpowiedzi przed wyborem.</p>
          </div>
          <div className="divide-y divide-zinc-300 border-t border-zinc-300">
            {faqs.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-zinc-950 marker:hidden">
                  {item.q}
                  <span aria-hidden="true" className="shrink-0 text-xl font-normal text-zinc-500 group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pt-3 text-sm leading-relaxed text-zinc-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div id="garaz-opinie" className="scroll-mt-40"><SocialProofSection /></div>

      <section className="brand-surface px-4 py-16 text-center sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Co chcesz zmienić w swoim garażu?</h2>
          <p className="mt-5 text-zinc-600">Podaj metraż i lokalizację. Jeśli beton wymaga naprawy, dołącz zdjęcia całej podłogi oraz zbliżenia uszkodzeń.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/zamow?miejsce=garaz" className="inline-flex items-center justify-center gap-2 rounded-full brand-button px-7 py-3.5 text-sm font-semibold">
              Wyceń posadzkę <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/kalkulator?typ=garaz" className="inline-flex items-center justify-center rounded-full border border-zinc-400 px-7 py-3.5 text-sm font-semibold text-zinc-900 hover:bg-white">
              Sprawdź orientacyjny koszt
            </Link>
          </div>
          <p className="mt-8 text-sm text-zinc-600">
            Zobacz również: <Link href="/blog/ile-kosztuje-posadzka-zywiczna-w-garazu" className="underline underline-offset-4">co wpływa na koszt</Link> i <Link href="/blog/ile-trwa-schniecie-posadzki-zywicznej" className="underline underline-offset-4">kiedy można parkować</Link>.
          </p>
          <p className="mt-3 text-sm text-zinc-600">Realizujemy zlecenia m.in. w <Link href="/posadzki-zywiczne/rzeszow" className="underline underline-offset-4">Rzeszowie</Link> i <Link href="/posadzki-zywiczne/krakow" className="underline underline-offset-4">Krakowie</Link>.</p>
        </div>
      </section>
    </main>
  );
}
