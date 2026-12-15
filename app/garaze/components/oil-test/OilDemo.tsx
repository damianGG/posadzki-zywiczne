"use client";

import { useEffect, useRef } from "react";
import { mountOilDemo } from "./oil";
import "./style.css";

export default function OilDemo() {
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (panel.current) return mountOilDemo(panel.current, ["/olej/spill.webp", "/olej/clean.webp", "/olej/cloth.webp"]);
  }, []);

  return (
    <section ref={panel} id="czyszczenie" className="oil-test" aria-labelledby="oil-heading">
      <div className="oil-wrap">
        <p className="oil-tag">Garaż · Próba z olejem</p>
        <h2 id="oil-heading">Co zostaje po wytarciu oleju?</h2>
        <p className="oil-info">Dwie krople oleju silnikowego i ten sam ruch ściereczki. Przetrzyj jedną próbkę, a druga wyczyści się równocześnie.</p>
        <div className="oil-names"><span>Surowy beton</span><span>Żywica z płatkami</span></div>
        <div className="oil-stage">
          <canvas width="960" height="432" aria-label="Po lewej surowy beton, po prawej posadzka żywiczna. Możesz też użyć przycisku Wyczyść całość."></canvas>
          <video src="/olej/pour.mp4" preload="none" muted playsInline hidden aria-hidden="true"></video>
        </div>
        <p role="status">Przeciągnij palcem lub myszą po jednej z próbek.</p>
        <div className="oil-buttons">
          <button type="button" data-auto disabled>Wyczyść całość</button>
          <button type="button" data-replay disabled>Rozlej ponownie</button>
        </div>
        <small>Symulacja poglądowa. Efekt zależy od rodzaju powłoki, czasu kontaktu z olejem i sposobu mycia. W praktyce po zebraniu oleju trzeba też odtłuścić posadzkę.</small>
      </div>
    </section>
  );
}
