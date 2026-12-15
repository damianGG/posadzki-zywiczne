"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { hallZones } from "@/lib/hall-zones";
import { quoteFor } from "@/lib/quote-links";

type Zone = typeof hallZones[number]["id"];
const advice: Record<Zone, { title: string; why: string; check: string; href: string }> = {
  sucha: {
    title: "Zacznij od posadzki rozlewnej",
    why: "Na gładkiej powierzchni łatwiej zebrać pył z kartonów i umyć alejkę maszyną. Przy bramie, gdzie koła wnoszą wodę, warto osobno dobrać fakturę.",
    check: "Jakie koła mają paleciaki i którędy najczęściej jeżdżą?",
    href: "#rozlewna",
  },
  wjazd: {
    title: "Rozważ posadzkę zasypywaną kwarcem",
    why: "Przy bramie przydaje się wyczuwalna faktura. Zbyt szorstką powierzchnię trudniej domyć, dlatego warto sprawdzić próbkę ze szczotką, której używa Twoja ekipa.",
    check: "Czy na podłogę trafia woda, błoto lub olej? Gdzie odpływa woda po myciu?",
    href: "#zasypywana",
  },
  wozki: {
    title: "Porównaj zaprawę zacieraną z systemem rozlewnym do dużych obciążeń",
    why: "Na zakrętach i przy odkładaniu palet posadzka pracuje inaczej niż na prostym odcinku. Przy uderzeniach warto sprawdzić grubszą zaprawę. Na równej trasie liczy się też płynny przejazd małych kół.",
    check: "Podaj obciążenie na koło, materiał kół i liczbę przejazdów na zmianę. Zaznacz miejsca hamowania oraz ubytki przy dylatacjach.",
    href: "#zacierana",
  },
  produkcja: {
    title: "Najpierw sprawdź temperaturę i środki myjące",
    why: "Przy gwałtownych zmianach temperatury warto rozważyć system poliuretanowo-cementowy. Odporność na konkretny preparat sprawdzamy osobno w tabeli producenta.",
    check: "Podaj temperaturę wody, nazwy i stężenia środków, czas kontaktu oraz częstotliwość mycia.",
    href: "#mycie",
  },
  pyl: {
    title: "Sprawdź, czy wystarczy powłoka wałkowana",
    why: "Na mocnym, równym betonie przy lekkim ruchu cienka powłoka może ograniczyć pylenie. Jeżeli beton kruszy się pod kołami, najpierw ustalamy głębokość uszkodzeń i zakres napraw.",
    check: "Czy po zamiataniu zostaje drobny pył, czy odrywają się też fragmenty betonu?",
    href: "#powloka",
  },
};

export default function HallSelector() {
  const [zone, setZone] = useState<Zone>("sucha");
  const result = advice[zone];
  return (
    <section id="dobor" className="site-shell home-section" aria-labelledby="zone-title">
      <p className="brand-eyebrow">Dobór posadzki</p>
      <h2 className="home-title" id="zone-title">Co dzieje się na podłodze w Twojej hali?</h2>
      <p className="guide-intro">Wybierz jedną strefę. W tej samej hali możesz połączyć gładkie alejki z bardziej szorstkim wjazdem.</p>
      <div className="mt-7 grid items-start gap-5 lg:grid-cols-[2fr_3fr] lg:gap-10">
        <fieldset className="min-w-0 space-y-2">
          <legend className="sr-only">Wybierz strefę hali</legend>
          {hallZones.map(item => (
            <label key={item.id} className="hall-option">
              <input type="radio" name="hall-zone" value={item.id} checked={zone === item.id}
                onChange={() => setZone(item.id)} aria-controls="zone-result" />
              {item.label}
            </label>
          ))}
        </fieldset>
        <div className="rounded-2xl bg-[var(--ink)] p-6 text-white sm:p-9">
          <div id="zone-result" aria-live="polite" aria-atomic="true">
            <p className="text-sm font-bold text-[var(--mint)]">Wstępny kierunek</p>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{result.title}</h3>
            <p className="mt-4 leading-relaxed text-white/90">{result.why}</p>
            <p className="mt-5 border-t border-white/25 pt-4 leading-relaxed"><strong className="block">Przed wyceną</strong>{result.check}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={quoteFor("/hale-magazyny") + "&strefa=" + zone} className="action brand-accent-button">Wyceń posadzkę <ArrowUpRight aria-hidden /></Link>
            <a href={result.href} className="action hero-secondary">Poznaj szczegóły <ArrowDown aria-hidden /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
