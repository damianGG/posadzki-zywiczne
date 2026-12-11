import Image from "next/image";
import Link from "next/link";
import HeroAnimatedTitle from "@/components/HeroAnimatedTitle";

export default function HeroMainPage({ variant = "home" }: { variant?: "home" | "garage" }) {
  const garage = variant === "garage";
  if (!garage) {
    return (
      <section className="relative isolate overflow-hidden bg-zinc-900 text-white" aria-labelledby="home-hero-heading">
        <Image
          src="/garaz/garaz-hala.png"
          alt="Przykładowa duża powierzchnia posadzkowa w obiekcie przemysłowym"
          fill
          priority
          fetchPriority="high"
          quality={72}
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-zinc-950/95 via-zinc-950/75 to-zinc-950/30" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-zinc-950/25 lg:hidden" />
        <div className="mx-auto flex min-h-[540px] max-w-7xl items-center px-5 py-10 sm:min-h-[600px] sm:px-8 sm:py-14 lg:min-h-[640px] lg:px-10">
          <div className="w-full max-w-2xl">
            <h1 id="home-hero-heading" className="mb-4 text-base font-semibold leading-snug text-zinc-100 sm:text-lg">Posadzki żywiczne do garażu, domu i firmy</h1>
            <HeroAnimatedTitle />
            <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-100 sm:text-lg">Estetyczne powierzchnie do codziennego użytkowania. Dobieramy technologię do Twojego garażu, domu lub obiektu przemysłowego.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="#services-heading" className="rounded-full bg-white px-6 py-3.5 text-center font-semibold text-zinc-950 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Wybierz rodzaj posadzki</Link>
              <Link href="/kalkulator" className="rounded-full border border-white px-6 py-3.5 text-center font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Kalkulator posadzki</Link>
            </div>
            <nav aria-label="Szybki dostęp" className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium"><Link href="#home-services-private" className="inline-flex min-h-11 items-center underline underline-offset-4">Dom i garaż</Link><Link href="#home-services-business" className="inline-flex min-h-11 items-center underline underline-offset-4">Firma i przemysł</Link><Link href="#home-price-section" className="inline-flex min-h-11 items-center underline underline-offset-4">Koszt</Link><Link href="#home-realizations" className="inline-flex min-h-11 items-center underline underline-offset-4">Realizacje</Link></nav>
            <p className="mt-3 text-sm text-zinc-100">Rzeszów, Kraków i okolice · <a className="font-semibold underline underline-offset-4" href="tel:+48507384619">507 384 619</a></p>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="brand-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 py-5 sm:px-6 sm:py-10 lg:grid-cols-2 lg:gap-12 lg:py-14">
        <figure className="order-first min-w-0 lg:order-last">
          <div className="relative aspect-[16/8] overflow-hidden rounded-2xl bg-zinc-200 sm:aspect-[16/10] lg:aspect-[4/3]">
            <Image src="/chatgpt-realizacje/posadzka-zywiczna-garaz-30m2-sedziszow-malopolski/garaz-30m2-ral7035-oryginal.jpg" alt="Jasnoszara posadzka z płatkami w garażu 30 m² w Sędziszowie Małopolskim" fill priority fetchPriority="high" quality={72} sizes="(min-width: 1280px) 592px, (min-width: 1024px) calc((100vw - 96px) / 2), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)" className="object-cover object-bottom" />
          </div>
          <figcaption className="mt-3 text-sm text-zinc-600">
            <Link href="/realizacje/posadzka-zywiczna-garaz-30m2-sedziszow-malopolski" className="underline underline-offset-4">Nasza realizacja · Sędziszów Małopolski · 30 m²</Link>
          </figcaption>
        </figure>
        <div>
          <p className="brand-eyebrow">Rzeszów, Kraków i okolice</p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-5xl">{garage ? "Posadzka żywiczna do garażu" : "Posadzki żywiczne do garażu, domu i firmy"}</h1>
          <p className="mt-3 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-600">{garage ? "Zobacz nasze realizacje i porównaj wykończenia. Sprawdź koszt, zakres prac i to, na co uważać przed wyborem posadzki." : "Wykonujemy posadzki epoksydowe i poliuretanowe do garaży, domów, hal, magazynów oraz obiektów usługowych. Dobieramy system do podłoża, obciążenia i warunków użytkowania."}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href={garage ? "/garaze#wykonczenia" : "#services-heading"} className="rounded-full brand-button px-6 py-3.5 text-center font-semibold">Wybierz rodzaj posadzki</Link>
            <Link href="/kalkulator?typ=garaz" className="rounded-full border border-zinc-400 px-6 py-3.5 text-center font-semibold text-zinc-950 hover:bg-white">Sprawdź cenę garażu</Link>
          </div>
          {!garage && <nav aria-label="Szybki dostęp" className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium"><Link href="#home-services-private" className="inline-flex min-h-11 items-center underline underline-offset-4">Dom i garaż</Link><Link href="#home-services-business" className="inline-flex min-h-11 items-center underline underline-offset-4">Firma i przemysł</Link><Link href="#home-price-section" className="inline-flex min-h-11 items-center underline underline-offset-4">Koszt</Link><Link href="#home-realizations" className="inline-flex min-h-11 items-center underline underline-offset-4">Realizacje</Link></nav>}
          <p className="mt-5 text-base text-zinc-600">Masz pytanie? <a className="font-semibold underline underline-offset-4" href="tel:+48507384619">507 384 619</a></p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">Wycenę przygotujemy na podstawie metrażu, miejscowości i stanu podłoża. Nie musisz znać nazwy systemu.</p>
        </div>
      </div>
    </section>
  );
}
