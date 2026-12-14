import Image from "next/image";
import Link from "next/link";

export default function HeroMainPage() {
  return (
    <section className="brand-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 py-5 sm:px-6 sm:py-10 lg:grid-cols-2 lg:gap-12 lg:py-14">
        <figure className="order-first min-w-0 lg:order-last">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-200 sm:aspect-[16/10] lg:aspect-[4/3]">
            <Image
              src="/hala-wegrzce.webp"
              alt="Jasnoszara posadzka żywiczna w hali w Węgrzcach koło Krakowa"
              fill priority unoptimized fetchPriority="high"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-sm text-zinc-600">
            Nasza realizacja · Hala w Węgrzcach koło Krakowa
          </figcaption>
        </figure>
        <div>
          <p className="brand-eyebrow">Rzeszów, Kraków i okolice</p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-5xl">
            Posadzki żywiczne do domu i przemysłu
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            Wykonujemy posadzki epoksydowe i poliuretanowe w garażach, domach, halach i magazynach. Przygotowujemy podłoże i dobieramy wykończenie do sposobu użytkowania.
          </p>
          <div className="mt-5 grid gap-3 sm:flex sm:flex-wrap">
            <Link href="#home-price-section" className="brand-button rounded-full px-5 py-3.5 text-center font-semibold">Sprawdź cenę</Link>
            <Link href="/realizacje" className="rounded-full border border-zinc-400 px-5 py-3.5 text-center font-semibold text-zinc-950 hover:bg-white">Zobacz realizacje</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
