import PortfolioStats from "@/components/portfolio-stats";
import { getAllRealizacje } from '@/lib/realizacje';
import { CTA2 } from '@/blocks/cta/cta2';
import RealizacjeClient from './realizacje-client';

export default async function PortfolioList({selectedCategory}: {selectedCategory?: string}) {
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
