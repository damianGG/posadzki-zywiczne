import type { RealizacjaCategory } from "@/types/realizacje";
export const serviceForCategory: Record<RealizacjaCategory,{href:string;label:string}> = {
  garaze:{href:"/garaze",label:"Posadzki do garaży"},
  "balkony-tarasy":{href:"/posadzki-zywiczne-na-balkony",label:"Posadzki na balkony i tarasy"},
  kuchnie:{href:"/kuchnia-salon",label:"Posadzki do wnętrz"},
  "domy-mieszkania":{href:"/kuchnia-salon",label:"Posadzki do domu"},
  "hale-magazyny":{href:"/hale-magazyny",label:"Posadzki przemysłowe"},
  parkingi:{href:"/parkingi",label:"Posadzki parkingowe"},
  esd:{href:"/posadzki-elektrostatyczne",label:"Posadzki ESD"},
  gastronomia:{href:"/gastronomia",label:"Posadzki w gastronomii"},
  "pomieszczenia-czyste":{href:"/pomieszczenia-czyste",label:"Posadzki do pomieszczeń czystych"},
  "lokale-uslugowe":{href:"/zamow",label:"Wycena posadzki do lokalu"},
  schody:{href:"/realizacje?kategoria=schody",label:"Realizacje schodów"},
  inne:{href:"/zamow",label:"Wycena posadzki"},
};
// Explicit editorial relationships, not model-generated guesses.
const editorialCategories: Record<string,RealizacjaCategory[]> = {
  "ile-kosztuje-posadzka-zywiczna-w-garazu":["garaze"],
  "ile-trwa-schniecie-posadzki-zywicznej":["garaze"],
  "jaka-posadzka-zywiczna-do-garazu":["garaze"],
  "jak-wybrac-zywice-do-garazu":["garaze"],
  "posadzki-zywiczne-w-lazience-i-kuchni":["kuchnie","domy-mieszkania"],
  "posadzki-zywiczne-podloze-drewniane":["kuchnie","domy-mieszkania"],
  "czy-posadzka-zywiczna-nadaje-sie-na-taras":["balkony-tarasy"],
  "odpornosc-posadzki-zywicznej-na-scieranie":["hale-magazyny","parkingi"],
  "grubosc-posadzki-zywicznej":["garaze","hale-magazyny","parkingi"],
  "posadzka-zywiczna-showroom-samochodowy":["lokale-uslugowe"],
};
export function categoriesForArticle(slug:string):RealizacjaCategory[]{
  return Object.prototype.hasOwnProperty.call(editorialCategories,slug)?editorialCategories[slug]:[];
}
export function articlesForCategory(category:RealizacjaCategory):string[]{
  return Object.entries(editorialCategories).filter(([,categories])=>categories.includes(category)).map(([slug])=>slug);
}
export function categoriesForService(path:string):RealizacjaCategory[]{
  return (Object.keys(serviceForCategory) as RealizacjaCategory[]).filter(category=>serviceForCategory[category].href===path);
}
