import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { quoteFor } from "@/lib/quote-links";

type Props = {
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  location?: string;
  project?: string;
  more: [href: string, label: string];
  benefits?: [string, string][];
};

export default function ServiceHero({ path, eyebrow, title, description, image, alt, location, project, more, benefits }: Props) {
  return (
    <>
      <section className="home-hero service-hero" aria-labelledby="service-title">
        <Image src={image} alt={alt} fill priority fetchPriority="high" sizes="100vw"
          unoptimized={image === "/hala-wegrzce.webp"} className="object-cover" />
        <div className="site-shell relative">
          <p className="brand-eyebrow">{eyebrow}</p>
          <h1 id="service-title">{title}</h1>
          <p className="hero-description">{description}</p>
          <div className="hero-actions">
            <Link className="action brand-accent-button" href={quoteFor(path)}>Wyceń posadzkę <ArrowUpRight aria-hidden /></Link>
            <a className="action hero-secondary" href={more[0]}>{more[1]} <ArrowDown aria-hidden /></a>
          </div>
        </div>
        {project && location ? (
          <Link className="hero-credit" href={"/realizacje/" + project}>
            <MapPin size={15} aria-hidden />{location}<ArrowUpRight size={16} aria-hidden />
          </Link>
        ) : (
          <p className="hero-credit">{location && <MapPin size={15} aria-hidden />}{location || "Zdjęcie poglądowe"}</p>
        )}
      </section>
      {benefits && (
        <ul className="site-shell service-benefits">
          {benefits.map(([label, text]) => (
            <li key={label}><h2>{label}</h2><p>{text}</p></li>
          ))}
        </ul>
      )}
    </>
  );
}
