"use client";
import { quoteFor } from "@/lib/quote-links";

import { Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { serviceGroups } from "@/lib/service-navigation";

const pages = new Set<string>([
  "/", "/realizacje", "/systemy", "/posadzki-zywiczne",
  ...serviceGroups.flatMap(group => group.items.map(item => item.href)),
]);

export function MobileContact() {
  const path = usePathname();
  const enabled = pages.has(path) || path.startsWith("/realizacje/") || path.startsWith("/posadzki-zywiczne/");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const mobile = window.matchMedia("(max-width: 767px)");
    const update = () => setVisible(mobile.matches && window.scrollY >= window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [enabled, path]);

  if (!enabled) return null;
  return (
    <div className="mobile-contact md:hidden print:hidden">
      {visible && (
        <nav aria-label="Szybki kontakt" className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t bg-white/95 backdrop-blur-md px-3 pt-2 text-sm font-semibold shadow-lg">
          <a href="tel:+48507384619" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-zinc-400">
            <Phone size={16} aria-hidden="true" /> Zadzwoń
          </a>
          <Link href={quoteFor(path)} className="brand-accent-button inline-flex min-h-11 flex-[1.4] items-center justify-center rounded-full">
            Wyceń posadzkę
          </Link>
        </nav>
      )}
    </div>
  );
}
