"use client";

import { useState } from "react";
import LayerDemo from "@/components/layer-demo";

const variants = [
  { type: "platki-delikatne", label: "Delikatny", detail: "Między płatkami widać więcej jasnoszarej żywicy. Z daleka posadzka wygląda niemal jednolicie." },
  { type: "platki-geste", label: "Gęsty", detail: "Białe i grafitowe płatki tworzą wyraźny wzór. Drobiny piasku mniej się na nim odznaczają." },
] as const;

export default function GarageFlakes() {
  const [selected, setSelected] = useState<number | null>(null);
  const variant = variants[selected ?? 0];

  return (
    <div id="platki" className="mt-8 grid scroll-mt-40 items-center gap-6 rounded-2xl border border-zinc-200 bg-white p-4 sm:p-8 lg:grid-cols-2 lg:gap-10">
      <div>
        <p className="brand-eyebrow">Płatki dekoracyjne</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">Ile płatków wybrać do garażu?</h3>
        <p className="mt-3 leading-relaxed text-zinc-600">Porównaj dwa wzory na tej samej jasnoszarej bazie. Na zagruntowany beton nakładamy barwną żywicę, rozsypujemy płatki i po utwardzeniu usuwamy luźny nadmiar. Na koniec zabezpieczamy wzór bezbarwną warstwą.</p>
        <div role="group" aria-label="Gęstość wzoru" className="mt-5 inline-flex gap-1 rounded-full bg-zinc-100 p-1">
          {variants.map((item, index) => (
            <button type="button" key={item.type} aria-pressed={variant === item}
              onClick={() => { if (item !== variant) setSelected(index); }}
              className="min-h-11 rounded-full px-4 text-sm font-semibold text-zinc-700 aria-pressed:bg-[#18382d] aria-pressed:text-white">
              {item.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-4 leading-relaxed text-zinc-700">{variant.detail}</p>
      </div>
      <div>
        <LayerDemo key={variant.type} type={variant.type} name={"z płatkami, wzór " + variant.label} autoPlayOnView={selected === null} />
        <p className="text-center text-sm text-zinc-600">Przekrój poglądowy. Kolor i gęstość płatków potwierdzamy na próbce.</p>
      </div>
    </div>
  );
}
