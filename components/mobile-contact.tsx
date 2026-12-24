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
    <>
      <a
        href="https://wa.me/48507384619"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Napisz do nas na WhatsApp (otwiera nową kartę)"
        title="Napisz na WhatsApp"
        className={`fixed right-4 z-30 grid h-12 w-12 place-items-center rounded-full bg-[#128C46] text-white shadow-lg ring-2 ring-white hover:bg-[#096B37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:right-6 md:bottom-6 md:h-14 md:w-14 print:hidden [body:has(input:focus,textarea:focus,select:focus)_&]:hidden ${
          visible ? "bottom-[calc(5rem+env(safe-area-inset-bottom))]" : "bottom-[calc(1rem+env(safe-area-inset-bottom))]"
        }`}
      >
        <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd" d="M12 1a11 11 0 1 1-5.3 20.64L1 23.2l1.52-5.62A11 11 0 0 1 12 1Zm0 1.9a9.1 9.1 0 0 0-7.45 14.33l-.87 3.28 3.36-.9A9.1 9.1 0 1 0 12 2.9Z" />
          <path d="M8.2 6.7h.74c.3 0 .45.12.6.47l1 2.4c.12.3.05.51-.15.8l-.8.98c-.16.19-.15.36-.03.56a9 9 0 0 0 4 3.42c.28.12.44.08.62-.13l1.07-1.32c.2-.25.4-.26.68-.14l2.26 1.08c.3.15.37.24.34.55-.12 1.65-1.43 2.6-3 2.57-3.1-.05-8.98-4.45-9.16-8.31-.04-1.17.86-2.93 1.83-2.93Z" />
        </svg>
      </a>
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
    </>
  );
}
