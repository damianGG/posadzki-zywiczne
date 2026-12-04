import type { Realizacja } from "@/types/realizacje";

// Review-only until the correct project photography and CMS record are confirmed.
const balcony: Realizacja = {
  "slug": "posadzka-zywiczna-balkon-20m2-krakow",
  "title": "Posadzka żywiczna na balkonie 20 m² – Kraków",
  "h1": "Posadzka żywiczna na prefabrykowanym balkonie – Kraków",
  "description": "Posadzka żywiczna na prefabrykowanej płycie żelbetowej w Krakowie. Około 20 m², Sikafloor-400 N, płatki akrylowe, trzy dni pracy i około 4 500 zł netto.",
  "category": "balkony-tarasy",
  "location": "Kraków",
  "date": "2026-12-04T00:00:00.000Z",
  "tags": [
    "Kraków",
    "balkon prefabrykowany",
    "Sikafloor-400 N",
    "płatki akrylowe"
  ],
  "images": {
    "main": "",
    "gallery": []
  },
  "details": {
    "surface": "ok. 20 m²",
    "system": "Sikafloor-400 N",
    "duration": "3 dni"
  },
  "features": [
    "Prefabrykowana płyta żelbetowa",
    "Mechaniczne przygotowanie i naprawa podłoża",
    "Powłoka żywiczna Sikafloor-400 N",
    "Dekoracyjne płatki akrylowe",
    "Lakier nawierzchniowy"
  ],
  "keywords": [
    "posadzka żywiczna balkon Kraków",
    "żywica na balkon prefabrykowany",
    "Sikafloor-400 N",
    "koszt posadzki żywicznej na balkonie"
  ],
  "content": {
    "intro": "W Krakowie wykonaliśmy posadzkę żywiczną na prefabrykowanym balkonie żelbetowym o powierzchni około 20 m². Zastosowaliśmy Sikafloor-400 N oraz dekoracyjne płatki akrylowe, zabezpieczone lakierem nawierzchniowym. Prace trwały trzy dni.",
    "execution": "1. Mechaniczne szlifowanie płyty żelbetowej.\n2. Odkurzanie i dokładne odpylenie powierzchni.\n3. Uzupełnienie ubytków oraz gruntowanie podłoża.\n4. Aplikacja masy żywicznej Sikafloor-400 N.\n5. Posypka dekoracyjnymi płatkami akrylowymi.\n6. Zabezpieczenie powierzchni lakierem nawierzchniowym.",
    "projectPrice": {
      "amount": 4500,
      "basis": "netto",
      "approximate": true
    },
    "pricing": "Cena dotyczy opisanego zakresu wykonania na około 20 m². Koszt podobnego balkonu zależy m.in. od stanu podłoża, wymaganych napraw i detali wykończenia."
  }
};

export function getPreviewBalconyRealization(): Realizacja | undefined {
  return process.env.VERCEL_ENV === "preview" ? balcony : undefined;
}
