"use client";

import { garageTerms } from "@/lib/calculator-terms";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { calculateFloorEstimate } from "@/lib/calculator-engine";
import type { getPublicCalculatorOptions } from "@/lib/public-calculator";

type Catalog = Awaited<ReturnType<typeof getPublicCalculatorOptions>>;

function estimate(catalog: Catalog, area: number, surfaceId: string, concreteId: string) {
  const surface = catalog.surfaces.find(s => s.id === surfaceId);
  const color = catalog.colors.find(c => c.id === "ral7035");
  const concrete = catalog.concrete_states.find(c => c.id === concreteId);
  if (!surface || !color || !concrete || !catalog.rooms.some(room => room.id === "garaz-piwnica")) return null;
  try {
    return calculateFloorEstimate({
      area_m2: area, surface, color, concrete,
      services: catalog.services.filter(s => s.is_mandatory || s.is_default),
    }).total_pln;
  } catch {
    return null;
  }
}

export default function GarageEstimate() {
  const [catalog, setCatalog] = useState<Catalog | null>();
  const [area, setArea] = useState("30");
  const [surface, setSurface] = useState("akrylowa");
  const [base, setBase] = useState("nowa-wylewka");
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    fetch("/api/v1/calculator/options", { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error();
        const data: Catalog = await response.json();
        if (data.price_basis !== "net" || !data.surfaces.length || !data.concrete_states.length) throw new Error();
        setCatalog(data);
      })
      .catch(() => setCatalog(null))
      .finally(() => clearTimeout(timeout));
    return () => { clearTimeout(timeout); controller.abort(); };
  }, []);

  const valid = /^\d{1,3}$/.test(area) && +area >= 1 && +area <= 200;
  const price = catalog && valid ? estimate(catalog, +area, surface, base) : null;
  const look = surface === "akrylowa" ? "platki" : surface === "podstawowa" ? "kwarc" : "doradztwo";
  const quote = new URLSearchParams({ miejsce: "garaz", wyglad: look, metraz: area, podloze: base });

  return (
    <section className="estimate" aria-labelledby="quick-title" id="kalkulator">
      <h2 id="quick-title">Kalkulator garażu</h2>
      <p className="mb-5 text-sm text-zinc-600">Orientacyjna cena bez podawania telefonu</p>
      {catalog && <>
        <label htmlFor="quick-area">Powierzchnia garażu (m²)</label>
        <input id="quick-area" inputMode="numeric" value={area} onChange={e => setArea(e.target.value)}
          aria-invalid={!valid} aria-describedby={!valid ? "quick-error" : undefined} />
        {!valid && <p id="quick-error" className="text-sm text-red-700">Wpisz pełne metry od 1 do 200.</p>}
        <label>Podłoże
          <select value={base} onChange={e => setBase(e.target.value)}>
            {catalog.concrete_states.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <label>Wykończenie
          <select value={surface} onChange={e => setSurface(e.target.value)}>
            {catalog.surfaces.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
      </>}
      <div role="status" aria-live="polite" aria-atomic="true">
        {catalog === undefined ? "Pobieramy aktualny cennik…" :
          price !== null ? <><strong>{price.toLocaleString("pl-PL")} zł</strong> netto</> :
          valid ? "Nie udało się obliczyć ceny. Skorzystaj z pełnego kalkulatora lub napisz do nas." : null}
      </div>
      {price !== null && <>
        <p className="text-sm leading-relaxed text-zinc-600">Jasnoszary RAL 7035. {garageTerms}</p>
        <Link className="action brand-accent-button mt-5 w-full" href={"/zamow?" + quote}>Wyceń posadzkę <ArrowUpRight /></Link>
      </>}
      <Link href={catalog && valid ? "/kalkulator?typ=garaz&metraz=" + encodeURIComponent(area) + "&wyglad=" + look : "/kalkulator?typ=garaz"} className="text-link mt-3">Pełny kalkulator garażu <ArrowUpRight /></Link>
    </section>
  );
}
