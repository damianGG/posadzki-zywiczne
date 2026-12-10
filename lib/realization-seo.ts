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

const editorialCities: Record<string,string> = {
  rzeszow:"Rzeszów",krakow:"Kraków",warszawa:"Warszawa",katowice:"Katowice",lublin:"Lublin",
  poznan:"Poznań",wroclaw:"Wrocław",tarnow:"Tarnów",kielce:"Kielce",szczecin:"Szczecin",
  lodz:"Łódź",olsztyn:"Olsztyn","nowy-sacz":"Nowy Sącz",ostroleka:"Ostrołęka",plock:"Płock",
  pruszkow:"Pruszków",siedlce:"Siedlce","stalowa-wola":"Stalowa Wola",zamosc:"Zamość",
  bydgoszcz:"Bydgoszcz",sanok:"Sanok",
};
export function editorialCityForArticle(id:string):string|undefined {
  const prefix="posadzki-zywiczne-";
  const slug=id.startsWith(prefix)?id.slice(prefix.length):"";
  return Object.prototype.hasOwnProperty.call(editorialCities,slug)?editorialCities[slug]:undefined;
}
const cityKey=(name:string)=>name.toLowerCase().replace(/ł/g,"l").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
export function cityArticleForLocation(location:string):string|undefined {
  const key=cityKey(location.split(",")[0]);
  const match=Object.entries(editorialCities).find(([,name])=>cityKey(name)===key);
  return match?"posadzki-zywiczne-"+match[0]:undefined;
}
