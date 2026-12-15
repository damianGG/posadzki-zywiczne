// Only known zone IDs can prefill the editable request. The system is still to be confirmed.
export const hallZones = [
  { id: "sucha", label: "Suchy magazyn lub pakowanie" },
  { id: "wjazd", label: "Mokry wjazd lub rampa" },
  { id: "wozki", label: "Intensywny ruch i skręty wózków" },
  { id: "produkcja", label: "Produkcja z gorącym myciem lub chemią" },
  { id: "pyl", label: "Pylący beton i lekki ruch" },
] as const;

export function hallNote(zone: string | null) {
  const match = hallZones.find(item => item.id === zone);
  return match ? "Strefa do wyceny — " + match.label.toLowerCase() + ". " : "";
}
