"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";

export default function LayerDemo({ name, children }: { name: string; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(0);

  useEffect(() => {
    const node = panel.current;
    if (!node || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setPlay(1);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={panel} className="layer-demo mb-4 overflow-hidden rounded-xl bg-[#eff5f1]">
      <div key={play} className={play ? "laying" : undefined}>{children}</div>
      <button type="button" className="flex min-h-11 w-full items-center justify-center gap-2 text-sm font-bold text-[var(--pine)] hover:bg-[#dcece3] focus-visible:outline-offset-[-4px] motion-reduce:hidden"
        aria-label={"Powtórz animację — posadzka " + name} onClick={() => setPlay(n => n + 1)}>
        <RotateCcw aria-hidden size={15} /> Powtórz animację
      </button>
    </div>
  );
}
