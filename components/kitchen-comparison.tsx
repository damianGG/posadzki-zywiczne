"use client";

import Image from "next/image";
import { useState } from "react";

export default function KitchenComparison() {
  const [amount, setAmount] = useState(100);
  const [dragging, setDragging] = useState(false);
  return (
    <section id="metamorfoza" aria-labelledby="kitchen-title" className="site-shell home-section grid items-center gap-7 border-b md:grid-cols-2 md:gap-16">
      <div>
        <p className="brand-eyebrow">Przed i po</p>
        <h2 className="home-title" id="kitchen-title">Ta sama kuchnia, nowa posadzka</h2>
        <p className="guide-intro">Przyjrzyj się podłodze wokół odpływu. W miejscu płytek i fug widać teraz jednolitą powierzchnię, z której łatwiej zebrać wodę po myciu.</p>
        <p className="mt-4 text-sm text-[var(--muted-ink)]">Przesuń suwak lub wybierz zdjęcie poniżej. Ujęcia wykonano z różnych miejsc w tej samej kuchni.</p>
      </div>
      <div className="mx-auto w-full max-w-[26rem]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-[var(--mist)]">
          <Image fill sizes="(max-width: 460px) 91vw, 416px" src="/newsletter/kuchnia_przed.jpg" alt="Płytki i odsłonięty odpływ przed wykonaniem posadzki" className="object-cover" />
          <Image fill sizes="(max-width: 460px) 91vw, 416px" src="/newsletter/kuchnia_po.jpg" alt="Jasna posadzka po wykonaniu prac w kuchni przemysłowej"
            className={dragging ? "object-cover" : "object-cover motion-safe:transition-opacity motion-safe:duration-500"} style={{ opacity: amount / 100 }} />
        </div>
        <div className="mt-3 flex items-center gap-3">
          <button type="button" aria-pressed={amount === 0} onClick={() => setAmount(0)} className="min-h-11 px-2 font-semibold aria-pressed:text-[var(--pine)] aria-pressed:underline underline-offset-4">Przed</button>
          <input type="range" min="0" max="100" value={amount} aria-label="Porównaj podłogę przed pracami i po nich"
            aria-valuetext={amount === 0 ? "Przed" : amount === 100 ? "Po" : "Widoczność zdjęcia po pracach " + amount + "%"}
            onPointerDown={() => setDragging(true)} onPointerUp={() => setDragging(false)} onPointerCancel={() => setDragging(false)}
            onChange={event => setAmount(Number(event.target.value))}
            className="h-11 min-w-0 flex-1 cursor-ew-resize accent-[var(--pine)]" />
          <button type="button" aria-pressed={amount === 100} onClick={() => setAmount(100)} className="min-h-11 min-w-11 font-semibold aria-pressed:text-[var(--pine)] aria-pressed:underline underline-offset-4">Po</button>
        </div>
      </div>
    </section>
  );
}
