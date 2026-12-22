import { unstable_cache } from "next/cache";
import { cache } from "react";
import { Realizacja, RealizacjaCategory, RealizacjeMetadata } from '@/types/realizacje';
import { listRealizacje, getRealizacjaBySlug as getRealizacjaBySlugFromDB, RealizacjaData } from './neon-realizacje';
import { chatgptRealizacje } from './chatgpt-realizacje';

/**
 * Map RealizacjaData from Supabase to Realizacja type
 */
function mapToRealizacja(data: RealizacjaData): Realizacja {
  // Map project_type to category
  // Includes backward compatibility for old short format
  const categoryMap: Record<string, RealizacjaCategory> = {
    // Full format (new, correct format)
    'posadzka-w-garażu': 'garaze',
    'posadzka-w-kuchni': 'kuchnie',
    'posadzka-na-balkonie': 'balkony-tarasy', // both balkon and taras map to same category
    'posadzka-na-tarasie': 'balkony-tarasy',
    'posadzka-na-schodach': 'schody',
    'posadzka-w-domu': 'domy-mieszkania',
    'posadzka-w-mieszkaniu': 'domy-mieszkania',
    'posadzka-w-gastronomii': 'pomieszczenia-czyste', // clean rooms include gastronomy/food service
    'przemysl': 'przemysl', 'esd': 'esd', 'parkingi': 'parkingi',
    // Short format (old, for backward compatibility with existing records)
    'garaz': 'garaze',
    'kuchnia': 'kuchnie',
    'taras': 'balkony-tarasy',
    'balkon': 'balkony-tarasy',
    'schody': 'schody',
    'mieszkanie': 'domy-mieszkania',
    'gastronomia': 'pomieszczenia-czyste',
  };

  const category = categoryMap[data.project_type] || 'domy-mieszkania' as RealizacjaCategory;

  // Process images - extract URLs from database structure
  // Database structure: { main: "url", gallery: [{url: "...", alt: "..."}] }
  
  const mainImage = typeof data.images?.main === 'string' && data.images.main.trim() !== '' 
    ? data.images.main.trim() 
    : '';
  
  
  const galleryImages = Array.isArray(data.images?.gallery) 
    ? data.images.gallery
        .map((img: any) => {
          
          // Fallback for string URLs (check this first)
          if (typeof img === 'string') {
            const url = img.trim();
            return url;
          }
          
          // Database stores images as objects: { url: string, alt?: string }
          if (typeof img === 'object' && img !== null && 'url' in img) {
            const url = typeof img.url === 'string' ? img.url.trim() : '';
            return url;
          }
          
          return '';
        })
        .filter((url: string) => url && url.trim() !== '')
    : [];


  // Use mainImage if available, otherwise use first gallery image, otherwise empty string
  const finalMainImage = mainImage || (galleryImages.length > 0 ? galleryImages[0] : '');
  
  
  // If mainImage is same as first gallery image, don't duplicate it
  const finalGallery = mainImage && galleryImages[0] === mainImage 
    ? galleryImages.slice(1) 
    : galleryImages;
    

  return {
    slug: data.slug,
    title: data.title,
    h1: data.h1,
    description: data.description,
    metaDescription: data.meta_description,
    category,
    location: data.location,
    date: data.created_at || "",
    tags: data.tags || [],
    images: {
      main: finalMainImage,
      mainAlt: data.images?.mainAlt,
      gallery: finalGallery.map(url => { const original = data.images?.gallery?.find(img => typeof img === 'object' && img.url === url); return original && typeof original === 'object' ? original : url; }),
    },
    details: {
      surface: data.surface_area || '',
      system: data.technology || '',
      color: data.color,
      duration: data.duration,
    },
    features: data.features || [],
    keywords: data.keywords || [],
    content: data.content,
    faq: data.faq,
    technologyLinks: data.technology_links,
  };
}

/**
 * Get all realizacje from Supabase database
 * This function is async and fetches from the database
 */
export const getAllRealizacje = cache(async (requireDatabase = false): Promise<Realizacja[]> => {
  let databaseProjects: Realizacja[] = [];
  let unavailable = false;
  try {
    const result = await listRealizacje({
      orderBy: 'created_at',
      orderDirection: 'desc',
      includeCount: false,
    });

    if (result.success && result.data) {
      databaseProjects = result.data.filter(row => row.publication_status === "published").map(mapToRealizacja);
    } else {
      if (requireDatabase) throw new Error('Nie można pobrać kompletnej listy realizacji.');
      unavailable = true;
      console.error('Error loading realizacje from database:', result.error);
    }
  } catch (error) {
    // A sitemap must never cache the two local fallback entries as a full list.
    if (requireDatabase) throw error;
    unavailable = true;
    console.error('Error loading realizacje:', error);
  }

  if (unavailable) {
    // The snapshot callback always uses strict mode, so it cannot recurse here.
    try { return await getSitemapRealizacje(); }
    catch { return chatgptRealizacje; }
  }

  // Keep existing CMS entries authoritative if a slug is accidentally reused.
  // GitHub-reviewed entries stay available even during a database outage.
  const existingSlugs = new Set(databaseProjects.map(project => project.slug));
  return [
    ...databaseProjects,
    ...chatgptRealizacje.filter(project => !existingSlugs.has(project.slug)),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
});

// Cache only complete lists. A failed refresh keeps the last successful snapshot;
// with no snapshot, fail the request instead of publishing a partial sitemap.
export const getSitemapRealizacje = unstable_cache(
  () => getAllRealizacje(true),
  ["sitemap-complete-realizacje-v1"],
  { revalidate: 3600 },
);

/**
 * Get realizacje filtered by category
 */
export async function getRealizacjeByCategory(category: RealizacjaCategory): Promise<Realizacja[]> {
  const allRealizacje = await getAllRealizacje();
  return allRealizacje.filter((realizacja) => realizacja.category === category);
}

/**
 * Search realizacje by tags, title, or description
 */
export async function searchRealizacje(query: string): Promise<Realizacja[]> {
  const allRealizacje = await getAllRealizacje();
  const lowerQuery = query.toLowerCase();
  
  return allRealizacje.filter((realizacja) => {
    // Search in title, description, tags
    const matchesTitle = realizacja.title.toLowerCase().includes(lowerQuery);
    const matchesDescription = realizacja.description.toLowerCase().includes(lowerQuery);
    const matchesTags = realizacja.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
    const matchesLocation = realizacja.location.toLowerCase().includes(lowerQuery);
    
    return matchesTitle || matchesDescription || matchesTags || matchesLocation;
  });
}

/**
 * Get all unique tags from all realizacje
 */
export async function getAllTags(): Promise<string[]> {
  const allRealizacje = await getAllRealizacje();
  const tagsSet = new Set<string>();
  
  allRealizacje.forEach((realizacja) => {
    realizacja.tags.forEach(tag => tagsSet.add(tag));
  });
  
  return Array.from(tagsSet).sort();
}

/**
 * Get realizacje filtered by tag
 */
export async function getRealizacjeByTag(tag: string): Promise<Realizacja[]> {
  const allRealizacje = await getAllRealizacje();
  return allRealizacje.filter((realizacja) => 
    realizacja.tags.some(t => t.toLowerCase() === tag.toLowerCase())
  );
}

/**
 * Get a single realizacja by slug from Supabase
 */
// A failed query is not evidence that the publisher removed a project.
// On a cold outage propagate the error so ISR cannot cache a false 404.
export const getRealizacjaBySlug = cache(async (slug: string): Promise<Realizacja | null> => {
  const local = chatgptRealizacje.find(project => project.slug === slug);
  const result = await getRealizacjaBySlugFromDB(slug);
  if (result.success) {
    return result.data?.publication_status === "published" ? mapToRealizacja(result.data) : null;
  }
  if (result.notFound) return local ?? null;
  if (local) return local;
  const snapshot = await getSitemapRealizacje();
  const published = snapshot.find(project => project.slug === slug);
  if (published) return published;
  throw new Error("Nie można potwierdzić dostępności realizacji.");
});

/**
 * Get metadata about realizacje
 */
export async function getRealizacjeMetadata(): Promise<RealizacjeMetadata> {
  const allRealizacje = await getAllRealizacje();
  
  const byCategory: Record<RealizacjaCategory, number> = {
    'schody': 0,
    'garaze': 0,
    'kuchnie': 0,
    'balkony-tarasy': 0,
    'domy-mieszkania': 0,
    'pomieszczenia-czyste': 0, 'przemysl': 0, 'esd': 0, 'parkingi': 0,
  };

  allRealizacje.forEach((realizacja) => {
    byCategory[realizacja.category]++;
  });

  return {
    totalCount: allRealizacje.length,
    byCategory,
  };
}

// Re-export helper functions that can be used in client components
export { getCategoryDisplayName } from './realizacje-helpers';

/**
 * Get latest realizacje (for homepage/previews)
 */
export async function getLatestRealizacje(limit: number = 3): Promise<Realizacja[]> {
  const allRealizacje = await getAllRealizacje();
  return allRealizacje.slice(0, limit);
}
