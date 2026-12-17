# Strategia SEO • posadzkizywiczne.com

**Cel** – więcej wartościowych zapytań o wykonanie posadzek z organicznych wejść. Mierzymy je według strony wejścia, usługi i regionu. Kliknięcia w GSC pomagają diagnozować zmiany. O jakości zapytań decydują dane z CRM.

## Jak kontynuować
Przeczytaj rejestr i ostatnie PR-y na main. Wybierz pierwsze otwarte P0, potem P1. Sprawdź obecny stan przed edycją. W PR aktualizuj rejestr, datę, wynik testu, link do dowodu i następny krok. [x] oznacza wykonany zakres konkretnego wiersza. Wdrożenie i pomiar skutków mają oddzielne wpisy. Checklistę poniżej kopiuj dla każdego URL.

## Rejestr • 17.12.2026
- [x] P0-01 | Treść trzech poradników garażowych. Cokół w cenie, kwoty netto, zakres przykładu 45 m² za 7 500 zł, linki do oferty i kalkulatora. Zasady w [calculator-terms](lib/calculator-terms.ts). Pliki i test w [teście SEO](scripts/test-seo-blog.mjs).
- [x] P0-02 | [Indeks bloga](lib/blog.ts) pomija błędny JSON i loguje jego ścieżkę. Test lokalny `node scripts/test-seo-blog.mjs` na Node 24 przeszedł dla obu katalogów, błędnego JSON i szkicu.
- [x] P0-03a | 17.12.2026 • [PR #134](https://github.com/damianGG/posadzki-zywiczne/pull/134) • a64f1f0 • [Lighthouse Mobile](https://github.com/damianGG/posadzki-zywiczne/actions/runs/50054554954) przeszedł. Vercel dpl_AW1zNL49oz7ijjB64Kaqstqnkstq READY. Na www wszystkie trzy poradniki z testu zwróciły HTTP 200, zawierały 7 500 zł netto, cokół w cenie i własny canonical, bez meta noindex. /sitemap.xml HTTP 200, identyczny zbiór 272 URL przed i po, w tym 193 wpisy blogowe.
- [ ] P0-03b | Po ponownym crawlowaniu sprawdź canonical wybrany przez Google w inspekcji GSC dla trzech wpisów. Do tego czasu przejdź do P0-04. Kontrola 7 dni – 24.12.2026, 28 pełnych dni – 15.01.2027 po uzupełnieniu danych GSC.
- [ ] P0-04 | Przejdź wszystkie adresy z produkcyjnej mapy. Raportuj 3xx, 4xx, 5xx, noindex i obcy canonical. Przy wykryciu błędu popraw źródło linków i dodaj test.
- [ ] P0-05 | Sprawdź pozostałe wpisy w data/blog i content/posts pod kątem dopłat, netto/brutto i obietnic gwarancji. Porównaj ofertę z kalkulatorem, PDF i formularzem mobilnym. Nie zmieniaj historycznych kwot.
- [ ] P1-01 | Podłącz wspólne zasady wyceny do treści dynamicznych. Uruchamiaj test SEO w CI na zgodnej wersji Node.
- [ ] P1-02 | CRM po PR #133. Sprawdź przepływ szkicu, akceptacji i publikacji. Dodaj walidację kompletności danych i zdjęć oraz linkowanie usługa ↔ realizacja ↔ miasto. Zacznij od Krakowa i Rzeszowa.
- [ ] P1-03 | Z GSC przypisz grupy zapytań do docelowych stron. Sprawdź konflikt poradnik / oferta / kalkulator. Przetestuj film z mycia garażu oraz porównanie systemów do hal.
- [ ] P2-01 | Po 7 i 28 dniach od produkcji porównaj te same zapytania i urządzenia. Połącz wejścia z kwalifikowanymi zapytaniami i przychodem w CRM.
- [ ] P2-02 | Publikuj zagregowane dane CRM z okresem, liczebnością, zakresem i metodą. Sprawdzaj sezonowość i aktualizuj stare poradniki.

## Checklista wielokrotnego użytku
**Adres strony** …  ·  **Typ** …  ·  **Opiekun** …  ·  **Data publikacji** …  
**Pytanie klienta** …  ·  **Oczekiwane działanie** …  ·  **Źródło danych** …

Przy każdej zmianie przejdź przez P0 i odpowiednią sekcję P1. Przy punktach spoza zakresu wpisz „nie dotyczy”. P2 zaplanuj od daty publikacji. Priorytety i terminy są propozycją dla naszego zespołu.

## P0 • przed publikacją

### Cel i treść
- [ ] Zapisz pytanie klienta jego słowami. Przykład – „Ile zapłacę za wykończenie garażu 45 m² z odpływem?”.
- [ ] Sprawdź w Google Search Console (GSC) zapytanie i zakładkę Strony. Jeśli istniejący adres odpowiada na tę samą potrzebę, najpierw rozważ jego aktualizację.
- [ ] Sprawdź, czy w wynikach Google dominują oferty, poradniki, kalkulatory czy galerie. Dobierz format do zadania klienta.
- [ ] Napisz odrębny tytuł SEO, opis wyniku i czytelny H1. Każda obietnica z tytułu ma pokrycie na stronie.
- [ ] Odpowiedz w pierwszym akapicie. Przy cenie od razu pokaż zakres, metraż i sposób rozliczenia.
- [ ] Dodaj własny dowód – zdjęcie detalu, opis decyzji wykonawczej, wynik pomiaru lub koszt konkretnej realizacji.
- [ ] Porównaj ofertę, kalkulator i powiązane artykuły. Sprawdź netto/brutto, zakres cokołu, minimum zlecenia, dopłaty i datę danych.
- [ ] Zweryfikuj parametry techniczne w dokumentacji użytego systemu. Wskaż warunki i ograniczenia. Usuń niepotwierdzone deklaracje.

### Nawigacja i kontakt
- [ ] Dodaj do nowej strony link z już dostępnej podstrony, używając opisowego tekstu, np. „garaż 45 m² z odpływem”.
- [ ] Zaproponuj kolejny krok zgodny z intencją. Z poradnika przejdź do przykładu, z przykładu do wyceny.
- [ ] Na telefonie sprawdź galerię, kalkulator, link telefonu i formularz. Przyciski nie zasłaniają treści.
- [ ] Sprawdź pomiar. Rozróżnij kliknięcie numeru, ukończenie kalkulacji i przyjęcie formularza przez serwer. Nie wysyłaj danych kontaktowych do analityki.

### Next.js i indeksowanie
- [ ] Docelowy publiczny adres zwraca HTTP 200. Linki wewnętrzne prowadzą bezpośrednio do finalnej wersji URL.
- [ ] Dla strony przeznaczonej do indeksacji sprawdź canonical, robots.txt, meta robots oraz X-Robots-Tag. Wyklucz przypadkowe blokady.
- [ ] W sitemapie jest docelowy adres. Brak wersji roboczych, duplikatów, błędów i przekierowań. Przy zmianie adresu ustaw stałe przekierowanie na odpowiednik.
- [ ] Wyrenderowana strona zawiera odpowiedź, cenę i zwykłe linki z href. Kluczowe dane są dostępne bez uruchamiania animacji lub kalkulatora.
- [ ] Zdjęcia mają odpowiednie rozmiary i zarezerwowane miejsce. Opisy alternatywne mówią, co widać. Obrazy dekoracyjne mają pusty alt.
- [ ] Porównaj mobilny PageSpeed przed zmianą i po niej. Sprawdź zwłaszcza główne zdjęcie, przesunięcia układu i reakcję kalkulatora.
- [ ] Jeśli strona zawiera dane strukturalne, porównaj je z widoczną treścią i sprawdź właściwym walidatorem.

## P1 • wybierz typ podstrony

### Usługa – garaże, balkony, hale
- [ ] Wyjaśnij, komu polecamy rozwiązanie, kiedy wybralibyśmy inne i co trzeba sprawdzić w podłożu.
- [ ] Porównaj warianty według potrzeb klienta. W hali uwzględnij ruch, sposób mycia, wymagany przestój i ekspozycję chemiczną.
- [ ] Pokaż koszt całej przykładowej pracy i zakres. Oddziel czas pracy ekipy od terminu dopuszczenia ruchu.
- [ ] Podaj dane potrzebne do wyceny, np. metraż, miejscowość, zdjęcia podłoża i odpływów.

### Realizacja z CRM
- [ ] Pobierz typ obiektu, lokalizację dopuszczoną do publikacji, metraż, stan podłoża, system, zakres, czas i zatwierdzoną cenę, jeśli jest jawna.
- [ ] Opisz jeden problem, rozważane rozwiązania, powód wyboru i efekt. Pomiń brakujące dane lub skieruj szkic do uzupełnienia.
- [ ] Sprawdź zgodę na publikację i usuń dane identyfikujące klienta. Zdjęcia przed i po dotyczą tego samego obiektu. Korekta barw zachowuje wygląd posadzki.
- [ ] Porównaj liczby w szkicu AI z CRM. Osoba znająca realizację potwierdza opis przed publikacją.
- [ ] Dodaj odnośniki do usługi i właściwej strony miasta, jeśli istnieje. Umieść realizację również w odpowiednim miejscu w ofercie.

### Miasto
- [ ] Potwierdź rzeczywisty zasięg obsługi, zasady dojazdu i dane kontaktowe. Nie sugeruj istnienia fikcyjnego oddziału.
- [ ] Pokaż lokalny przykład lub konkretne informacje organizacyjne istotne dla klienta z tego obszaru.
- [ ] Usuń nazwę miasta na próbę. Jeżeli treść pasuje bez zmian do każdego regionu, rozbuduj ją albo wykorzystaj wspólną stronę usługi.

### Poradnik i cennik
- [ ] Wybierz pytanie z rozmów z klientami lub GSC i odpowiedz na nie wprost. Podaj autora lub osobę weryfikującą.
- [ ] Oznacz, czy liczby pochodzą z konkretnego zlecenia, oferty firmy czy analizy rynku. Dla zestawienia podaj okres, liczbę przypadków i sposób liczenia.
- [ ] Umieść wniosek obok tabeli z jednostkami i warunkami. Pojedynczej realizacji nie przedstawiaj jako średniej rynkowej.
- [ ] Aktualizując artykuł, sprawdź też stare przykłady, odnośniki i zalecenia. Zmień datę po merytorycznej aktualizacji.

## P2 • po publikacji
- [ ] Po wdrożeniu sprawdź produkcyjny URL w inspekcji GSC. Zapisz datę zmiany i stan wyjściowy.
- [ ] Po 7 dniach sprawdź wykrycie strony i ewentualne przyczyny wykluczenia. Przy przekierowaniu kontroluj adres docelowy.
- [ ] Po 28 pełnych dniach porównaj wyświetlenia, kliknięcia, CTR i pozycję z poprzednimi 28 dniami dla tych samych zapytań i urządzeń. Dla nowego URL ustal pierwszy punkt odniesienia.
- [ ] Połącz dane strony wejścia z liczbą wartościowych zapytań w CRM. Uzgodnij definicję, np. realne zlecenie w obsługiwanym regionie z kontaktem i zakresem.
- [ ] Zapisz jedną zmianę do testu i termin ponownej oceny. Przy małej próbie wydłuż obserwację i uwzględnij sezonowość.

| Objaw | Co sprawdzić najpierw |
|---|---|
| Brak wyświetleń | Indeksacja, canonical, linki prowadzące do strony i popyt na temat |
| Dużo wyświetleń, niski CTR | Tytuł i wynik konkurencji przy podobnej pozycji, urządzeniu i zapytaniu |
| Kliknięcia bez zgłoszeń | Zgodność obietnicy z ofertą, widoczność ceny i działanie formularza |
| Dużo zgłoszeń spoza zakresu | Opis regionu, typu prac i minimalnej wartości zamówienia |

## Podstawa opracowania
Wybrane artykuły Neila Patela i materiały Google. Szczegóły procesu CRM, testy i priorytety to zalecenia dla posadzkizywiczne.com.

1. [Dobór zapytań i pomiar](https://neilpatel.com/blog/right-keywords-seo/)
2. [Strony lokalne](https://neilpatel.com/blog/the-step-by-step-guide-to-designing-local-landing-pages-that-convert/)
3. [Linkowanie wewnętrzne](https://neilpatel.com/blog/internal-linking-optimization/)
4. [Odświeżanie treści](https://neilpatel.com/blog/updating-old-content-to-boost-ranking/)
5. [Własne dane i cytowania w AI](https://neilpatel.com/blog/original-data-ai-citations/)
6. [Techniczne SEO](https://neilpatel.com/blog/technical-seo/)
7. [Google – przydatna treść](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
8. [Google – zasady dotyczące spamu](https://developers.google.com/search/docs/essentials/spam-policies)
