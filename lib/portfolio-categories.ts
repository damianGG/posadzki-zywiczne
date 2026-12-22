export const categories = [
  'garaze', 'przemysl', 'balkony-tarasy', 'schody',
  'domy-mieszkania', 'kuchnie', 'pomieszczenia-czyste', 'esd', 'parkingi',
] as const;

export function isPortfolioCategory(value: string): value is typeof categories[number] {
  return categories.some(category => category === value);
}
