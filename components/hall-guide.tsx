import LayerDemo from "@/components/layer-demo";
import Link from "next/link";
import ProjectPhoto from "@/components/project-photo";
import { productionHall } from "@/lib/featured-projects";
import { Check, Minus } from "lucide-react";
import HallSelector from "@/components/hall-selector";

const systems = [
  {
    id: "rozlewna", name: "Rozlewna", subtitle: "Gładka masa samorozlewna",
    process: "Masę żywiczną rozprowadzamy na przygotowanym podłożu i odpowietrzamy. Powstaje równa, jednolita powierzchnia.",
    plus: "Łatwo zebrać pył i umyć podłogę maszyną. Małe koła paleciaków poruszają się płynnie po gładkiej powierzchni.",
    minus: "Woda lub olej mogą pogorszyć przyczepność. Masa nie wyrówna dużych nierówności płyty, a na jednolitym kolorze widać rysy.",
    example: "Suche alejki, kompletacja zamówień, montaż.",
  },
  {
    id: "zasypywana", name: "Zasypywana", subtitle: "Sypana z piaskiem kwarcowym",
    process: "Na świeżą żywicę rozsypujemy kwarc. Po związaniu usuwamy luźne ziarna i zamykamy powierzchnię kolejną warstwą żywicy.",
    plus: "Uziarnienie i ilość żywicy na wierzchu pozwalają dobrać fakturę do mokrego wjazdu lub stanowiska mycia.",
    minus: "W zagłębieniach zostaje więcej brudu. Przy wyraźnej strukturze płaski mop może nie wystarczyć. Przyda się szczotka i odsysanie wody.",
    example: "Bramy, strefy rozładunku, mokre stanowiska.",
  },
  {
    id: "zacierana", name: "Zacierana", subtitle: "Zaprawa żywiczno-kwarcowa",
    process: "Kruszywo mieszamy z żywicą przed ułożeniem. Zaprawę rozkładamy, zagęszczamy i zacieramy ręcznie lub mechanicznie. Wykończenie dobieramy do sposobu użytkowania.",
    plus: "Można wykonać grubszą warstwę do miejsc narażonych na uderzenia i ścieranie. Odpowiednią zaprawą da się też odtworzyć miejscowe ubytki.",
    minus: "Zacieranie wymaga więcej pracy. Trzeba przewidzieć miejsce na grubość warstw przy bramach i zapewnić odpowiednie zamknięcie porów tam, gdzie podłoga będzie często myta.",
    example: "Strefy odkładania ciężkich elementów, warsztaty, zakręty wózków.",
  },
] as const;

type SystemId = typeof systems[number]["id"];

// Schematic sections show the position of the aggregate, not a specified build-up.
function SectionDrawing({ type }: { type: SystemId }) {
  const pattern = "grain-" + type;
  return (
    <svg viewBox="0 0 300 92" className="w-full" aria-hidden="true">
      <defs>
        <pattern id={pattern} width="22" height="14" patternUnits="userSpaceOnUse">
          <path fill="#c6f5da" d="M1 4l5-3 5 5-6 4zM13 10l4-6 4 3-2 6z" />
          <circle cx="12" cy="12" r="1.6" fill="#76caa4" />
        </pattern>
      </defs>
      <g className="slab">
        <rect x="20" y="58" width="260" height="22" fill="#a9b5b0" />
        {Array.from({ length: 17 }, (_, i) => <circle key={i} cx={29 + i * 15} cy={64 + i * 7 % 12} r={1 + i % 3} fill="#819389" />)}
      </g>
      <rect className="primer" x="20" y="54" width="260" height="4" fill="#18382d" />
      {type === "rozlewna" && <>
        <rect className="resin" x="20" y="32" width="260" height="22" fill="#16714f" />
        <path className="level" d="M20 33H280" stroke="#62de9f" strokeWidth="2" />
      </>}
      {type === "zasypywana" && <>
        <rect className="resin" x="20" y="38" width="260" height="16" fill="#16714f" />
        {Array.from({ length: 20 }, (_, i) => <g key={i} transform={"translate(" + (20 + i * 13) + " 38)"}>
          <path className="grain" style={{ animationDelay: 1550 + i * 35 + (i % 3) * 55 + "ms" }} d="M0 0L6 -6L13 0L7 6Z" fill="#b9efd1" />
          <path className="seal" style={{ animationDelay: 2740 + i * 32 + "ms" }} d="M0 -2L6 -8L13 -2" stroke="#154833" strokeWidth="4" fill="none" strokeLinejoin="round" />
        </g>)}
      </>}
      {type === "zacierana" && <>
        <g className="mortar">
          <rect x="20" y="15" width="260" height="39" fill="#16714f" />
          <rect x="20" y="15" width="260" height="39" fill={"url(#" + pattern + ")"} />
        </g>
        <rect className="topcoat" x="20" y="12" width="260" height="4" fill="#154833" />
        <g className="float-tool" opacity="0">
          <path d="M8 13h40l5-3M20 13V6h17v7" stroke="#12231e" strokeWidth="2.8" fill="none" strokeLinejoin="round" />
        </g>
      </>}
    </svg>
  );
}

export default function HallGuide() {
  return (
    <>
      <nav className="service-index" aria-label="Przewodnik po posadzkach do hal">
        <div className="site-shell">
          <a href="#dobor">Dobór do strefy</a>
          <a href="#porownanie">Porównanie systemów</a>
          <a href="#przyklad">Realizacja</a>
          <a href="#zakres">Zakres prac</a>
          <a href="#service-faq">Pytania</a>
        </div>
      </nav>
      <HallSelector />
      <section id="porownanie" className="bg-[var(--mist)]" aria-labelledby="systems-heading">
        <div className="site-shell home-section">
          <p className="brand-eyebrow">Porównanie systemów</p>
          <h2 className="home-title" id="systems-heading">Rozlewna, zasypywana czy zacierana?</h2>
          <p className="guide-intro">Różnica tkwi w sposobie układania masy i kruszywa. Na schematach szary pas oznacza beton, zielony oznacza żywicę, a jasne ziarna to kwarc. Przekroje są poglądowe, bez zachowania skali.</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {systems.map(system => (
              <article key={system.id} id={system.id} className="flex flex-col rounded-2xl bg-white p-5 sm:p-7 lg:p-5 xl:p-7">
                <LayerDemo name={system.name.toLowerCase()}><SectionDrawing type={system.id} /></LayerDemo>
                <h3 className="text-2xl font-bold">{system.name}</h3>
                <p className="mt-1 font-semibold text-[var(--pine)]">{system.subtitle}</p>
                <p className="my-5 leading-relaxed">{system.process}</p>
                <dl className="space-y-5 border-t py-5">
                  <div>
                    <dt className="flex items-center gap-2 font-bold"><Check size={18} aria-hidden color="var(--pine)" />Zalety</dt>
                    <dd className="mt-2 leading-relaxed text-[var(--muted-ink)]">{system.plus}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 font-bold"><Minus size={18} aria-hidden />Ograniczenia</dt>
                    <dd className="mt-2 leading-relaxed text-[var(--muted-ink)]">{system.minus}</dd>
                  </div>
                </dl>
                <p className="mt-auto rounded-xl bg-[#e8f4ec] p-4 leading-relaxed"><strong className="block">Gdzie ją rozważyć?</strong>{system.example}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section id="powloka" className="border-t border-zinc-300 pt-5">
              <h3 className="text-xl font-bold">Kiedy wystarczy powłoka wałkowana?</h3>
              <p className="mt-3 leading-relaxed">W suchym pomieszczeniu pomocniczym z lekkim ruchem i mocnym betonem może wystarczyć cienka warstwa nakładana wałkiem. Zużywa mniej materiału, ale odwzorowuje nierówności podłoża. Przy intensywnych skrętach wózków łatwiej ją miejscowo przetrzeć.</p>
            </section>
            <section id="mycie" className="border-t border-zinc-300 pt-5">
              <h3 className="text-xl font-bold">Co przy gorącej wodzie i chemii?</h3>
              <p className="mt-3 leading-relaxed">Sposób układania to tylko część decyzji. Przy gorącym myciu sprawdzamy m.in. systemy poliuretanowo-cementowe, takie jak Flowfresh HF. Liczą się konkretna grubość, skoki temperatury i czas kontaktu z preparatami. Nawet gruba warstwa wymaga weryfikacji pod kątem używanej chemii.</p>
            </section>
          </div>
        </div>
      </section>
      <section id="przyklad" className="site-shell grid items-center gap-8 border-b py-14 md:grid-cols-2 md:gap-14">
        <ProjectPhoto src="https://res.cloudinary.com/dvvqfkmsw/image/upload/v1780089204/realizacje/rzeszow-posadzka-zywiczna-zacieranego-typu-w-rzeszowie-trwalosc-i-es-gastronomia/p9hcmlctibgbf39rnqbg.jpg"
          alt="Szara posadzka z barwionym kwarcem w hali produkcyjnej"
          caption="Hala produkcyjna w Rzeszowie · Epoksyd zacierany z kwarcem" />
        <div>
          <p className="brand-eyebrow">Nasza realizacja</p>
          <h2 className="home-title">Posadzka zacierana w hali w Rzeszowie</h2>
          <p className="mt-4 leading-relaxed">W pomieszczeniach czystych zakładu produkcyjnego wykonaliśmy posadzkę epoksydową z barwionym piaskiem kwarcowym. Prace trwały tydzień. Na zdjęciach zobaczysz, jak wygląda drobny wzór kruszywa przy świetle wpadającym przez bramę.</p>
          <Link className="text-link mt-5" href={"/realizacje/" + productionHall}>Zobacz opis i zdjęcia</Link>
        </div>
      </section>
    </>
  );
}
