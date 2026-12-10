import { RealizacjaCategory } from '@/types/realizacje';

/**
 * Get category display name in Polish
 */
export function getCategoryDisplayName(category: RealizacjaCategory): string {
  const names: Record<RealizacjaCategory, string> = {
    'schody': 'Schody',
    'garaze': 'Garaże',
    'kuchnie': 'Kuchnie',
    'balkony-tarasy': 'Balkony i Tarasy',
    'domy-mieszkania': 'Domy i Mieszkania',
    'pomieszczenia-czyste': 'Pomieszczenia Czyste',
    'hale-magazyny': 'Hale i magazyny',
    parkingi: 'Parkingi',
    esd: 'Posadzki ESD',
    'lokale-uslugowe': 'Lokale usługowe',
    gastronomia: 'Gastronomia',
    inne: 'Inne realizacje',
  };
  
  return names[category];
}
