import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { SITE_EMAIL, SITE_PHONE } from "@/lib/site-config";

export function CTA2() {
  return (
    <section id="kontakt" className="cost-band mt-12">
      <div className="site-shell home-section">
        <p className="brand-eyebrow">Twoja posadzka</p>
        <h2 className="home-title">Które wykończenie Ci się podoba?</h2>
        <p className="max-w-xl leading-relaxed">Prześlij nam zdjęcie lub link do realizacji. Podpowiemy, jak uzyskać podobny efekt u Ciebie i jak później dbać o podłogę.</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link className="action brand-accent-button" href="/zamow">Wyceń posadzkę <ArrowUpRight aria-hidden /></Link>
          <a className="action hero-secondary" href={"tel:" + SITE_PHONE}><Phone aria-hidden />507 384 619</a>
          <a className="guide-contact" href={"mailto:" + SITE_EMAIL}>{SITE_EMAIL}</a>
        </div>
      </div>
    </section>
  );
}
