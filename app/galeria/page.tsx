import { getAllRealizacje } from '@/lib/realizacje';
import { CTA2 } from '@/blocks/cta/cta2';
import { Metadata } from 'next';
import { absoluteUrl } from '@/lib/site-config';
import { Suspense } from 'react';
import GaleriaClient from './galeria-client';
import { RealizacjaCategory } from '@/types/realizacje';

// Revalidate every 60 seconds to show new images
export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Galeria Zdjęć - Posadzki Żywiczne | Wszystkie Realizacje',
  description: 'Zobacz pełną galerię zdjęć naszych realizacji posadzek żywicznych. Garaże, kuchnie, balkony, tarasy i więcej - wszystkie projekty w jednym miejscu.',
  keywords: 'galeria posadzki żywiczne, zdjęcia posadzek, portfolio posadzek epoksydowych, realizacje garaż zdjęcia, posadzki żywiczne galeria',
  openGraph: {
    title: 'Galeria Zdjęć - Posadzki Żywiczne | Wszystkie Realizacje',
    description: 'Zobacz pełną galerię zdjęć naszych realizacji posadzek żywicznych.',
    url: absoluteUrl("/galeria"),
    images: [
      {
        url: 'https://posadzkizywiczne.com/garaz/garaz-zywica-2.jpg',
        width: 1200,
        height: 630,
        alt: 'Galeria posadzek żywicznych',
      },
    ],
  },
  alternates: {
    canonical: absoluteUrl("/galeria"),
  },
};

interface GalleryImage {
  url: string;
  realizacjaTitle: string;
  realizacjaSlug: string;
  category: RealizacjaCategory;
}

export default async function GaleriaPage() {
  const allRealizacje = await getAllRealizacje();

  // Aggregate all images from all realizacje
  const allImages: GalleryImage[] = [];
  
  allRealizacje.forEach((realizacja) => {
    // Add main image
    if (realizacja.images.main) {
      allImages.push({
        url: realizacja.images.main,
        realizacjaTitle: realizacja.title,
        realizacjaSlug: realizacja.slug,
        category: realizacja.category,
      });
    }
    
    // Add gallery images, filtering out hidden ones
    realizacja.images.gallery.forEach((image) => {
      const imageUrl = typeof image === 'string' ? image : image.url;
      const isHidden = typeof image === 'string' ? false : (image.hidden || false);
      
      if (imageUrl && !isHidden) {
        allImages.push({
          url: imageUrl,
          realizacjaTitle: realizacja.title,
          realizacjaSlug: realizacja.slug,
          category: realizacja.category,
        });
      }
    });
  });

  return (
    <div className="guide-page w-full">
      <header className="site-shell py-10 md:py-16">
        <p className="brand-eyebrow mb-4">Nasze realizacje</p>
        <h1>Galeria posadzek żywicznych</h1>
        <p className="guide-intro">Zobacz, jak kolor i faktura zmieniają się w świetle. Przyjrzyj się narożnikom, progom i połączeniom ze ścianą.</p>
        <p className="mt-5 font-semibold">{allImages.length} zdjęć · {allRealizacje.length} realizacji</p>
      </header>

      {/* Client-side gallery component */}
      <Suspense fallback={<div className="w-full py-8 text-center">Ładowanie galerii...</div>}>
        <GaleriaClient images={allImages} />
      </Suspense>

      {/* CTA Section */}
      <CTA2 />
    </div>
  );
}
