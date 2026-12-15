import type { Metadata } from "next";
import { Suspense } from "react";
import OrderFlow from "@/components/order-flow";
import { SITE_EMAIL, SITE_PHONE } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Kontakt i wycena posadzki żywicznej | Rzeszów, Kraków",
  description: "Zapytaj o wycenę posadzki żywicznej do garażu, domu lub na balkon. Podaj miejscowość, powierzchnię i wyślij zdjęcia podłoża.",
  alternates: { canonical: absoluteUrl("/kontakt") },
};

export default function KontaktPage() {
  return (
    <main className="guide-page">
      <header id="kontakt" className="site-shell home-section">
        <p className="brand-eyebrow mb-4">Kontakt i wycena</p>
        <h1 className="max-w-3xl">Porozmawiajmy o Twojej posadzce</h1>
        <p className="guide-intro">Zadzwoń lub wyślij zdjęcia. Wystarczy, że powiesz nam, gdzie ma powstać posadzka i jak chcesz z niej korzystać. Pomożemy dobrać wykończenie.</p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <a className="action brand-accent-button" href={"tel:" + SITE_PHONE}>Zadzwoń 507 384 619</a>
          <a className="text-link" href={"mailto:" + SITE_EMAIL}>{SITE_EMAIL}</a>
        </div>
      </header>
      <Suspense fallback={<a id="zamow" className="action brand-button" href="/zamow">Wyceń posadzkę</a>}>
        <OrderFlow />
      </Suspense>
    </main>
  );
}
