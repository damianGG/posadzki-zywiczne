import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

export default function HeroMainPage() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <Image src="/hala-wegrzce.webp" alt="Jasnoszara posadzka żywiczna w hali w Węgrzcach koło Krakowa"
        fill priority unoptimized fetchPriority="high" className="object-cover" />
      <div className="site-shell relative">
        <p className="brand-eyebrow">Rzeszów, Kraków i okolice</p>
        <h1 id="home-title">Posadzki żywiczne<br />do domu<br className="sm:hidden" /> i przemysłu</h1>
        <p className="hero-description">Od przygotowania betonu po ostatnią warstwę żywicy. Wykonujemy posadzki w garażach, domach i halach produkcyjnych.</p>
        <div className="hero-actions">
          <Link className="action brand-accent-button" href="#home-price-section">Sprawdź cenę <ArrowDown /></Link>
          <Link className="action hero-secondary" href="#home-realizations">Zobacz realizacje <ArrowUpRight /></Link>
        </div>
      </div>
      <p className="hero-credit"><MapPin size={15} aria-hidden="true" /> Nasza realizacja · Hala w Węgrzcach koło Krakowa</p>
    </section>
  );
}
