const quotes = new Map([
  ["/", "#zamow"],
  ["/kontakt", "#zamow"],
  ["/garaze", "/zamow?miejsce=garaz"],
  ["/kuchnia-salon", "/zamow?miejsce=dom"],
  ["/posadzki-zywiczne-na-balkony", "/zamow?miejsce=taras"],
  ["/kamienny-dywan", "/zamow?miejsce=taras&wyglad=dywan"],
  ["/hale-magazyny", "/zamow?miejsce=firma&wyglad=hala"],
  ["/parkingi", "/zamow?miejsce=firma&wyglad=parking"],
  ["/gastronomia", "/zamow?miejsce=firma&wyglad=gastro"],
  ["/pomieszczenia-czyste", "/zamow?miejsce=firma&wyglad=cleanroom"],
  ["/posadzki-elektrostatyczne", "/zamow?miejsce=firma&wyglad=esd"],
]);

export const quoteCities = new Map([
  ["rzeszow", "Rzeszów"], ["krakow", "Kraków"], ["lublin", "Lublin"],
  ["katowice", "Katowice"], ["warszawa", "Warszawa"],
]);

export function quoteFor(path: string) {
  if (path.startsWith("/kamienny-dywan/")) return quotes.get("/kamienny-dywan")!;
  if (path.startsWith("/posadzki-zywiczne/")) {
    const city = quoteCities.get(path.split("/")[2]);
    if (city) return "/zamow?miasto=" + encodeURIComponent(city);
  }
  return quotes.get(path) ?? "/zamow";
}
