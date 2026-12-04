"use client";

import { useEffect, useState } from "react";

const titles = ["piękna?", "trwała?", "nowoczesna?", "czysta?", "łatwa w sprzątaniu?"];

export default function HeroAnimatedTitle() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => setIndex(previous => (previous + 1) % titles.length), 3000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  return (
    <div>
      <p className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
        <span className="sr-only">Chcesz, żeby Twoja posadzka była piękna, trwała, nowoczesna, czysta i łatwa w sprzątaniu?</span>
        <span aria-hidden="true" className="block">
          Chcesz, żeby Twoja posadzka była
          <span className="mt-2 grid text-emerald-300">
            <span className="invisible col-start-1 row-start-1">łatwa w sprzątaniu?</span>
            <span key={index} className="col-start-1 row-start-1 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">{titles[index]}</span>
          </span>
        </span>
      </p>
      {!reducedMotion && <button type="button" onClick={() => setPaused(value => !value)} className="mt-2 min-h-11 text-sm text-zinc-200 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">{paused ? "Wznów animację" : "Wstrzymaj animację"}</button>}
    </div>
  );
}
