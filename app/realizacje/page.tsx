import PortfolioStats from "@/components/portfolio-stats";
import { getAllRealizacje } from '@/lib/realizacje';
import { CTA2 } from '@/blocks/cta/cta2';
import { Metadata } from 'next';
import { absoluteUrl } from '@/lib/site-config';
import RealizacjeClient from './realizacje-client';

// Revalidate every 60 seconds to show new realizacje
export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Realizacje posadzek żywicznych | Zdjęcia i opis prac',
  description: 'Zobacz nasze najnowsze realizacje posadzek żywicznych w domach, garażach, na balkonach i tarasach. Profesjonalne wykonanie, gwarancja jakości.',
  keywords: 'realizacje posadzki żywiczne, portfolio posadzek, projekty epoksydowe, realizacje garaż, posadzka balkon realizacja',
  openGraph: {
    title: 'Realizacje posadzek żywicznych | Zdjęcia i opis prac',
    description: 'Zobacz nasze najnowsze realizacje posadzek żywicznych w domach, garażach, na balkonach i tarasach.',
    url: absoluteUrl("/realizacje"),
    images: [
      {
        url: 'https://posadzkizywiczne.com/garaz/garaz-zywica-2.jpg',
        width: 1200,
        height: 630,
        alt: 'Realizacje posadzek żywicznych',
      },
    ],
  },
  alternates: {
    canonical: absoluteUrl("/realizacje"),
  },
};

type Props = { searchParams: Promise<{ kategoria?: string | string[] }> };

export default async function RealizacjePage({ searchParams }: Props) {
  const { kategoria } = await searchParams;
  const selectedCategory = typeof kategoria === 'string' ? kategoria : undefined;
  const allRealizacje = await getAllRealizacje();

  return (
    <div className="guide-page w-full">
      {/* Filters and cards are rendered on the server, also for search crawlers. */}
      <RealizacjeClient realizacje={allRealizacje} selectedCategory={selectedCategory} />

      {!selectedCategory && <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><PortfolioStats projects={allRealizacje} /></div>}

      {/* CTA Section */}
      <CTA2 />
    </div>
  );
}
