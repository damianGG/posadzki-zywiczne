import type { RealizacjaCategory } from "@/types/realizacje"

const services: Partial<Record<RealizacjaCategory, {href:string; label:string}>> = {
  garaze: {href:"/garaze",label:"Garaże – wykończenia i kalkulator"},
  "balkony-tarasy": {href:"/posadzki-zywiczne-na-balkony",label:"Balkony i tarasy – zakres prac"},
  przemysl: {href:"/hale-magazyny",label:"Hale i magazyny – porównaj systemy"},
  parkingi: {href:"/parkingi",label:"Parkingi – dobór posadzki"},
  esd: {href:"/posadzki-elektrostatyczne",label:"Posadzki ESD – wymagania i wycena"},
  "pomieszczenia-czyste": {href:"/pomieszczenia-czyste",label:"Posadzki do pomieszczeń czystych"},
  kuchnie: {href:"/kuchnia-salon",label:"Kuchnie i salony – wykończenia"},
  "domy-mieszkania": {href:"/kuchnia-salon",label:"Wnętrza mieszkalne – wykończenia"},
}

export function projectService(category: string) {
  return Object.prototype.hasOwnProperty.call(services, category) ? services[category as RealizacjaCategory] : undefined
}
