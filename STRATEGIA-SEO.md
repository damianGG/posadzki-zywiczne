# Strategia SEO • posadzkizywiczne.com

**Cel** – więcej wartościowych zapytań o wykonanie posadzek z organicznych wejść. Mierzymy je według strony wejścia, usługi i regionu. Kliknięcia w GSC pomagają diagnozować zmiany. O jakości zapytań decydują dane z CRM.

## Jak kontynuować
Przeczytaj rejestr i ostatnie PR-y na main. Wybierz pierwsze otwarte P0, potem P1. Sprawdź obecny stan przed edycją. W PR aktualizuj rejestr, datę, wynik testu, link do dowodu i następny krok. [x] oznacza wykonany zakres konkretnego wiersza. Wdrożenie i pomiar skutków mają oddzielne wpisy. Checklistę poniżej kopiuj dla każdego URL.

## 02.01.2027 • P5 • Garaże

- [x] Pięć nowych poradników i dwie aktualizacje w gałęzi seo/p5-garaze-2027-01-02. Na produkcji przed zmianą widoczne były dwa poradniki o podobnych tytułach porównujące epoksyd i poliuretan. Rozdzielono dobór warstw i dobór faktury. Źródła i przykłady w tekstach.
- [Jaka wylewka do garażu? Beton, jastrych cementowy, anhydryt czy żywica](data/blog/jaka-wylewka-do-garazu.json)
- [Mikrocement do garażu pod samochód. Kiedy wybrać go zamiast żywicy?](data/blog/mikrocement-do-garazu.json)
- [Wylewka epoksydowa do garażu. Zużycie przy 2 mm, koszt i pierwszy wjazd](data/blog/wylewka-epoksydowa-do-garazu.json)
- [Żywica epoksydowa do garażu czy poliuretan? Jak dobrać grunt, bazę i lakier](data/blog/jak-wybrac-zywice-do-garazu.json)
- [Jaka posadzka żywiczna do garażu? Płatki, piasek kwarcowy czy barwione kruszywo](data/blog/jaka-posadzka-zywiczna-do-garazu.json)
- [Epoxy garage floor po polsku. Jak odtworzyć efekt amerykańskiego garażu z płatkami](data/blog/epoxy-garage-floor.json)
- [Żywica do garażu samodzielnie czy z wykonawcą? Pełny koszt na przykładzie 30 m²](data/blog/zywica-do-garazu-samodzielnie-czy-z-wykonawca.json)
- [x] Test lokalny `node scripts/test-seo-blog.mjs` na wycinku repozytorium (56 opublikowanych plików) oraz kontrola HTML, liczby kolumn, cen netto, canonicali i linków przychodzących w serii. Bez pełnego builda.
- [ ] Po scaleniu sprawdzić 7 adresów na produkcji, zdjęcia, CTA, sitemapę i kanoniczne URL. Po 7 i 28 dniach od wdrożenia porównać strony wejścia i zapytania w GSC, kontakty w GA4 oraz potwierdzone zlecenia w CRM. Dla nowych stron mierzyć od pierwszych wyświetleń. Sprawdzić nakładanie się zapytań między poradnikami.

## 22.12.2026 • Stan produkcji i prace w PR

### Produkcja po #140 • main 58129c8

- [x] [Mapa](https://www.posadzkizywiczne.com/sitemap.xml) zawiera 322 unikalne adresy. Odczyt GET bez przekierowań wykazał 291 odpowiedzi 200, w tym 243/243 artykuły, pięć ofert miast, /systemy i /realizacje. Każdy artykuł ma własny canonical i nie ma meta noindex. Adres główny z ukośnikiem i bez niego oznacza ten sam korzeń domeny.
- [x] GSC, właściwość domenowa, mapa www bez błędów i ostrzeżeń, ostatni zgłoszony odczyt 17.12.2026 23:27 UTC. Inspekcja adresów wykazała 32/40 w Małopolsce (ESD 6/8) i 13/18 na Podkarpaciu (7 + 8 oraz Rzeszów, garaż i ESD). Wszystkie 45 zaindeksowanych mają zgodny canonical Google. Nie oznacza to ponownego pobrania każdej aktualizacji.
- [ ] Ponowić inspekcje po kolejnym pobraniu mapy. Google nie zna jeszcze poniższych adresów pod /blog/. Nie zmieniać ich slugów.
  - Małopolska — `posadzki-esd-niepolomice`, `renowacja-posadzki-esd-zabierzow`, `schody-w-zamieszkanym-domu-chrzanow`, `taras-przy-apartamencie-zakopane`, `taras-nad-garazem-nowy-targ`, `zywica-w-mieszkaniu-tarnow`, `podloga-w-lokalu-uslugowym-nowy-sacz`, `posadzka-w-laboratorium-krakow`.
  - Podkarpacie — `posadzki-zywiczne-swilcza`, `posadzka-zywiczna-garaz-boguchwala-tyczyn`, `posadzki-zywiczne-garaz-przemysl`, `posadzki-zywiczne-krosno`, `posadzki-zywiczne-jaroslaw`.
- [ ] **P0. Przywrócić dostęp do bazy.** Dwa odczyty 31 z 33 adresów realizacji zwróciły 404. Widoczne tylko dwie pozycje lokalne. Vercel, produkcja, 22.12 około 07:51 UTC, /realizacje i zapytania szczegółowe zgłaszają przekroczenie limitu bazy. Ustalić zasób i limit w panelu dostawcy. Nie kasować linków ani pozycji z mapy. Sprawdzić również kalkulator, zapis CRM i potwierdzenia zapytań.

### Zmiany oczekujące na publikację

- [x] [PR #141](https://github.com/damianGG/posadzki-zywiczne/pull/141) rozróżnia błąd bazy od braku rekordu. W razie awarii wykorzystuje pełną kopię opublikowanych realizacji z cache mapy, o ile istnieje. Bez kopii i wiarygodnej odpowiedzi z bazy nie zapisuje fałszywego 404. Testy npm test na Next 15.5.9 przeszły. Po przywróceniu bazy odświeżyć mapę i zweryfikować ponownie wszystkie adresy przez node scripts/audit-seo-sitemap.mjs.
- [x] [PR #132](https://github.com/damianGG/posadzki-zywiczne/pull/132) P3. Scalono main do gałęzi PR. Zachowano opisy miast i obsługę przemysłu z CRM. Pięć stron ma nawigację usług, zdjęcie lokalne, regionalne lub opisany przykład. Liczniki i linki do miast respektują korektę Izdebnik/Kraków. /systemy porównuje cztery technologie.
- [x] Test tytułów i opisów. Dane GSC www, 24.11–19.12.2026, 26 dni w dostępnym oknie. To punkt diagnostyczny, obejmuje wcześniejsze wersje stron.

| Strona | Kliknięcia / wyświetlenia | CTR | Pozycja | Zmiana |
|---|---:|---:|---:|---|
| /garaze | 0 / 101 | 0% | 5,29 | wykonanie z cokołem i kalkulacja według metrażu |
| /blog/posadzki-zywiczne-katowice | 1 / 598 | 0,17% | 8,44 | fraza lokalna i wybór faktury, odrębnie od oferty miasta |
| /blog/posadzki-zywiczne-tarnow | 2 / 466 | 0,43% | 5,87 | garaż, balkon i wycena, osobna ścieżka dla firm |

- [x] Na komputerach fraza „posadzki żywiczne katowice” miała 99 wyświetleń, „posadzki antyelektrostatyczne tarnów” 35. Na mobile „posadzki żywiczne do garażu” miały 5 wyświetleń do /garaze. Mała próba. Zostawiono bez zmian poradnik cenowy objęty P0-03c.
- [x] [Flowcrete](https://www.flowcrete.eu/pl-pl/posadzki-zywiczne/znajdz-system-posadzkowy/peran-esd-sl/) łączy dobór posadzki z ruchem i obciążeniem. [Sika](https://pol.sika.com/pl/budownictwo/posadzki/przemys-chemicznyfarmaceutyczny/posadzki-epoksydowe-systemsikafloormultidur/sikafloor-2350-esd.html) opisuje warianty wykończenia. Na naszej stronie ESD dodano informacje potrzebne do porównania zakresów wyceny, w tym kotwienie maszyn, zmianę stanowisk, mycie i odbiór. Linki do Niepołomic, Zabierzowa, Tarnowa i Sanoka. Poradniki z wyłączną kategorią ESD prowadzą do oferty i formularza z wybranym typem obiektu. Nie dodano artykułów ani realizacji.
- [x] Lokalnie node scripts/test-seo-blog.mjs na 53 pobranych wpisach, w tym cała grupa 40, test dopasowania miejscowości i opcji firma/esd. Kontrola TypeScript modułów dopasowania, ofert wizualnych i miast. Pełny build sprawdza Vercel.

### Publikacja i pomiar

- [ ] Po publikacji zapisać osobne daty i SHA. Zweryfikować 33 adresy realizacji, liczniki miast, obustronne linki przy następnej publikacji z CRM i ścieżkę poradnik → oferta ESD → formularz. Sprawdzić na telefonie i komputerze.
- [ ] Zachować dane bazowe przed wypadnięciem z 30-dniowego okna. Porównać 28 pełnych dni przed i po publikacji, osobno według strony wejścia, urządzenia i zapytania przy podobnej pozycji. Dla nowych URL ustalić pierwszą bazę. W CRM liczyć unikalne zapytania organiczne o wykonanie z miejscowością i zakresem, liczbę przygotowanych ofert i wygranych zleceń. Sprawdzić event quote_confirmed i zgodność z CRM. Oddzielić okres awarii i kontakty odzyskane z poczty.

## Rejestr • 17.12.2026
- [x] P0-01 | Treść trzech poradników garażowych. Cokół w cenie, kwoty netto, zakres przykładu 45 m² za 7 500 zł, linki do oferty i kalkulatora. Zasady w [calculator-terms](lib/calculator-terms.ts). Pliki i test w [teście SEO](scripts/test-seo-blog.mjs).
- [x] P0-02 | [Indeks bloga](lib/blog.ts) pomija błędny JSON i loguje jego ścieżkę. Test lokalny `node scripts/test-seo-blog.mjs` na Node 24 przeszedł dla obu katalogów, błędnego JSON i szkicu.
- [x] P0-03a | 17.12.2026 • [PR #134](https://github.com/damianGG/posadzki-zywiczne/pull/134) • a64f1f0 • [Lighthouse Mobile](https://github.com/damianGG/posadzki-zywiczne/actions/runs/50054554954) przeszedł. Vercel dpl_AW1zNL49oz7ijjB64Kaqstqnkstq READY. Na www wszystkie trzy poradniki z testu zwróciły HTTP 200, zawierały 7 500 zł netto, cokół w cenie i własny canonical, bez meta noindex. /sitemap.xml HTTP 200, identyczny zbiór 272 URL przed i po, w tym 193 wpisy blogowe.
- [x] P0-03b | 17.12.2026 • GSC URL Inspection dla trzech wpisów z PR #134. PASS, indeksowane i zgodne canonicale. Ostatnie pobrania przed zmianą – Rzeszów 05.12, wybór systemu 13.12, koszt 16.12.
- [ ] P0-03c | Po nowym pobraniu sprawdź wersję po wdrożeniu w GSC. Kontrola 24.12.2026, porównanie 28 pełnych dni od 15.01.2027 po uzupełnieniu danych. Sprawdź również nowe adresy systemów garażowych.
- [x] P0-04a | 17.12.2026 • [Audyt przed wdrożeniem](https://github.com/damianGG/posadzki-zywiczne/actions/runs/50081161163) – 268 poprawnych URL i 4 odpowiedzi 404 na 272. [PR #135](https://github.com/damianGG/posadzki-zywiczne/pull/135) – zmiana końcówki do-garaży na do-garazy dla Sika, Sicon, Remmers i Flowcrete, poprawione linki i przekierowania. Test produkcji bez śledzenia przekierowań – node scripts/audit-seo-sitemap.mjs.
- [x] P0-04b | 17.12.2026 • Produkcja fb4f25c, Vercel READY. [Ponowny audyt](https://github.com/damianGG/posadzki-zywiczne/actions/runs/50081522558/attempts/2) – 193 wpisy, 272/272 URL z HTTP 200 bez przekierowania, poprawny canonical, brak noindex. Mapa zamieniła tylko 4 adresy. Stare linki prowadzą do nowych stron, potwierdzone na www. [Lighthouse Mobile](https://github.com/damianGG/posadzki-zywiczne/actions/runs/50081522567) przeszedł. GSC jeszcze nie zna 4 nowych adresów. Ostatnie pobranie zarejestrowanej mapy według GSC 07.12, bez ostrzeżeń i błędów. Wróć do P0-03c po ponownym pobraniu.
- [x] P0-05 | 17.12.2026 • Sprawdzono programowo 193 wpisy z mapy. W 8 poradnikach garażowych usunięto osobną dopłatę za cokół. Doprecyzowano warunki gwarancji, pozostawiono gwarancje balkonowe na warunkach umowy. Dla wcześniejszych przykładów bez określonego VAT dodano wyjaśnienie. Nie przeliczano stawek historycznych. Sprawdzono HTML kalkulatora garażu oraz w kodzie kwoty netto i wspólną notę FINAL_PRICE_NOTE w PDF i mobilnym podsumowaniu (components/blocks/kalkulator-posadzki-client.tsx). Test regresji – node scripts/test-seo-blog.mjs na Node 24.
- [x] P1-00a | 17.12.2026 • Test Chromium 390 × 844. Garaż 45 m², nowa wylewka, podstawowa lekko chropowata RAL 7035. 9 000 zł netto w formularzu i PDF. Naprawa nakładania się kolumn i przenoszenia stopki. Historyczny przykład 7 500 zł pozostaje oddzielny.
- [ ] P1-00b | VAT starszych przykładów wymaga potwierdzenia w dokumentach konkretnych zleceń. Nie przeliczaj dawnych kwot bez źródła.
- [x] P1-01 | Wspólne zasady wyceny i przykład garażu w lib/calculator-terms.ts dla oferty, poradników, lokalnych stron i szybkiej wyceny. Bez zmian stawek i algorytmu. Test treści na Node 24 dla PR do main.
- [x] P1-02 | [CRM #14](https://github.com/damianGG/projekt-crm-posadzkizywiczne/pull/14), e14664c, Vercel success. Wskazówki przed zatwierdzeniem, kontrola zdjęć po obu stronach formularza. Zgoda właściciela pozostaje wymagana. Testy z danymi syntetycznymi. Witryna łączy realizacje z usługami i ofertami lokalnymi, odświeża stronę usługi po publikacji. Test scripts/test-crm-portfolio.mjs z atrapą bazy.
- [ ] P1-02b | Przy następnej zaakceptowanej realizacji sprawdź zapis w rzeczywistym CRM i widoczność po publikacji. Nie publikowano fikcyjnego zlecenia.
- [x] P1-03 | [Analiza GSC](docs/seo-p1-2026-12-17.md). Uzupełniono linki lokalne i usługowe. Test mobilny pięciu stref hali, symulacji oleju i ponownego rozlania. Na stronie brak filmu z rzeczywistego mycia garażu.
- [ ] P1-03b | Po otrzymaniu nagrania z mycia garażu sprawdź jego odtwarzanie na telefonie i wpływ na wydajność.
- [x] P1-04 | 17.12.2026 • [PR #136](https://github.com/damianGG/posadzki-zywiczne/pull/136) • 03106c1 Vercel READY, [Lighthouse Mobile](https://github.com/damianGG/posadzki-zywiczne/actions/runs/50087781102) i [test SEO](https://github.com/damianGG/posadzki-zywiczne/actions/runs/50087781169) przeszły. Na produkcji 7/7 próbek HTTP 200 z właściwym canonicalem i oczekiwanymi odnośnikami lub treścią (garaże, hale, Kraków, Rzeszów, 2 poradniki i realizacja hali). Ponowny test P1-00a na www w Chromium 390 × 844 – formularz i PDF 9 000 zł netto, 200 zł/m², cokół w cenie, 1 strona zamiast 2 i oddzielne kolumny. Monitoruj GSC po 28 pełnych dniach. Otwarte P1-00b, P1-02b i P1-03b.
- [x] P2-01a | 17.12.2026 • [CRM #15](https://github.com/damianGG/projekt-crm-posadzkizywiczne/pull/15) • 04c2c75. Raport właściciela /zapytania?days=28, także 7 i 90 pełnych dni względem poprzedniego okresu. Okna według wpływu w Europe/Warsaw. Kwalifikowane = quoted, won lub zakończone zlecenie. Suma cen netto ukończonych prac jest miarą wartości, nie wpływów. Test SQL z wieloma zleceniami i powtórzonym wpisem audytu przeszedł. Korekta źródła po przejściu z Google do formularza bez przeładowania.
- [x] P2-01b | Zaplanowano dwa raporty po opóźnieniu danych GSC. 28.12.2026 porównaj 18–24 XII z 10–16 XII, 18.01.2027 porównaj 18 XII–14 I z 19 XI–16 XII. Grupy zapytań z [raportu P1](docs/seo-p1-2026-12-17.md). Dane 16 XII były jeszcze niedostępne przy wdrożeniu. Zestawiaj GSC i CRM według ścieżek, bez przypisywania zapytania Google do osoby. Oddziel profil, reklamy i inne źródła. W teście kontrolnym wykorzystaj mobile i desktop osobno. Uwzględnij święta i czas domykania zleceń.
- [ ] P2-01c | Po raportach dopisz wyniki, sprawdź czy formularz dostarcza realne zgłoszenia i oceń zmiany po sezonie.
- [x] P2-02a | Statystyki metraży /garaze#metraze oraz /realizacje#metraze i odnośnik z poradnika kosztowego. Liczymy raz na opublikowany adres ze zdjęciem. Wymagany pojedynczy dodatni metraż i data wpisu. Próg 5 dla każdej prezentowanej grupy, w tym osobnego zestawienia publikacji z CRM. Bez publicznych danych finansowych klientów. Testy scripts/test-p2.mjs.
- [ ] P2-02b | Po otrzymaniu wystarczającej próby jednorodnych zleceń sprawdź możliwość raportu cenowego. Do sezonowości prac potrzebne daty wykonania. Data wpisu służy wyłącznie do opisu portfolio.
- [x] P2-03 | 17.12.2026 • [PR #137](https://github.com/damianGG/posadzki-zywiczne/pull/137) • a78792d, Vercel READY, [test mobilny](https://github.com/damianGG/posadzki-zywiczne/actions/runs/50102714300) i [test SEO](https://github.com/damianGG/posadzki-zywiczne/actions/runs/50102714013) przeszły. Na produkcji sprawdzono HTTP 200 dla obu zestawień i linku w poradniku oraz 272 adresy w mapie. Dane zgadzają się z niezależnym przeliczeniem. Wpisy ze zdjęciem z okresu XII 2025 – X 2026, metraż podano w 29/32 wpisów (2120 m²), dla garaży 13/14 (720 m²). Obie mediany 50 m². Stan początkowy pochodzi z portfolio, brak jeszcze publikacji przez most CRM. Przy pierwszym rzeczywistym zgłoszeniu sprawdź kanał i ścieżkę w raporcie właściciela.

## Rzeszów • 18.12.2026

- [x] Rozbudowane poradniki [pięć realizacji](data/blog/posadzki-zywiczne-rzeszow.json) i [żywica do garażu](data/blog/posadzka-zywiczna-do-garazu-rzeszow.json), nowy [poradnik ESD](data/blog/posadzki-esd-rzeszow.json). Linki ze strony miasta. Główny adres ofertowy pozostaje /posadzki-zywiczne/rzeszow. Brak potwierdzenia ESD dla hali JPB.
- [x] Rozbudowany [poradnik przemysłowy](data/blog/posadzka-zywiczna-przemyslowa-rzeszow.json) i nowe artykuły o [renowacji](data/blog/renowacja-posadzek-rzeszow.json), [warsztatach](data/blog/posadzka-do-warsztatu-rzeszow.json) i [produkcji spożywczej](data/blog/posadzki-do-zakladow-spozywczych-rzeszow.json). Przykłady z portfolio obejmują kuchnię w Millenium Hall i garaż 20 m². Zdjęcia garaży ilustrują wykończenie, bez przypisywania im remontu lub funkcji serwisu.
- [ ] Po wdrożeniu sprawdzić HTTP 200, canonical, sitemapę i indeksowanie siedmiu wpisów. Po 28 pełnych dniach porównać w GSC z poprzednimi 28 dniami kliknięcia i wyświetlenia zapytań lokalnych dla miasta, garażu, ESD, przemysłu, renowacji, warsztatu i gastronomii z podziałem na ofertę, poradniki i siedem galerii. Uwzględnić wdrożenie P2 i okres świąteczny.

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

## Podkarpacie • 18.12.2026

- [x] Świlcza – nowy wpis. Sześć aktualizacji pod dotychczasowymi adresami. [Poradnik Rzeszów](data/blog/posadzki-zywiczne-rzeszow.json) prowadzi do wszystkich siedmiu tekstów. Boguchwała i Tyczyn mają wspólny adres. Galerie z sześciu realizacji w Świlczy, Sędziszowie Małopolskim, Głogowie Małopolskim i Dębicy.
- [ ] Po publikacji sprawdzić sitemapę, canonical i indeksację. Po 28 pełnych dniach porównać w GSC kliknięcia i wyświetlenia z poprzednimi 28 dniami dla każdej miejscowości oraz udział galerii i poradników w ruchu.

## Podkarpacie II • 18.12.2026

- [x] PR #138 scalony, e86964b, Vercel success. Świlcza w mapie strony.
- [x] Sanok (ESD), Mielec (garaż na płytkach), Stalowa Wola (etapowanie hali) pod istniejącymi adresami. Nowe poradniki dla Przemyśla, Tarnobrzega, Krosna, Jarosławia i Jasła. Każdy połączony z tematycznie powiązanym wpisem. Adres /blog/posadzki-zywiczne-przemysl pozostaje artykułem branżowym.
- [ ] Po publikacji sprawdzić osiem adresów i canonicale. Po 28 pełnych dniach porównać w GSC kliknięcia i wyświetlenia dla każdej miejscowości z poprzednimi 28 dniami. Dla Sanoka osobno ESD. Zastąpić zdjęcie poglądowe po uzyskaniu zdjęć realizacji z Sanoka do publikacji.

## Małopolska i powiązania z CRM • 18.12.2026

- [x] [Spis 40 poradników](data/blog/posadzki-zywiczne-krakow.json) w ośmiu grupach, w tym osiem o ESD. Lokalizacja poradnika oznacza obszar obsługi. Zdjęcia wskazują faktyczne miejsce realizacji albo są poglądowe.
- [x] W JSON bloga pole portfolio.categories zawiera kategorie z types/realizacje.ts. Opcjonalne portfolio.city ogranicza galerię do jednej miejscowości. Dla nowych realizacji w CRM wpisuj faktyczną miejscowość, ewentualnie po przecinku ulicę. Wpisy bez tego pola zachowują wcześniejsze reguły.
- [x] Po zapisie CRM odświeża widoki artykułów przy następnym wejściu. [Dobór linków](lib/portfolio-guides.ts) wykorzystuje opublikowane realizacje ze zdjęciem, do trzech od najnowszej. Strona realizacji prowadzi do trzech poradników z priorytetem lokalnego tematu. Wyjątki starych danych dotyczą konkretnych identyfikatorów.
- [ ] Po wdrożeniu sprawdzić canonicale i sitemapę. Przy kolejnej prawdziwej publikacji z CRM potwierdzić linki w obu kierunkach. Po 28 pełnych dniach porównać w GSC kliknięcia i zapytania z rozbiciem na miejscowość, ESD, pozostałe zastosowania i ofertę Krakowa.

## Statyczne strony i odzyskanie portfolio • 22.12.2026

- [x] Przygotowano wspólną wersję #132 i #141. Kopia awaryjna [31 publicznych realizacji](data/portfolio-public.json) pochodzi z HTML i galerii wcześniejszej produkcji 221444b z 18 grudnia. Dopasowanie po adresach obecnej mapy. Dwa pozostałe wpisy pochodzą z repo. Kopia obejmuje wyłącznie widoczne dane, bez szkiców i danych administracyjnych. Schody fleks w Krakowie pozostały bez zdjęcia.
- [x] Poradniki, miasta, systemy i szczegóły realizacji powstają na żądanie. Serwer generuje listę wpisów, kategorie, wyniki wyszukiwania i miniatury galerii. Podgląd zdjęć pobiera się po kliknięciu. Dawne filtry portfolio prowadzą do podstron kategorii. Zachowano paginację /blog?page=2.
- [x] Wspólna pamięć danych Next dla opublikowanego portfolio na dobę. Przy zimnym odczycie lub odświeżaniu możliwe jedno zapytanie o opublikowane rekordy na instancję cache. CRM i panel odświeżają dane po zapisie. W razie przekroczenia transferu do 01.01.2027 UTC używamy kopii z repo. Po tym terminie błąd odświeżenia ma zachować ostatnią pełną wersję w cache, bez automatycznego przywracania wycofanych realizacji.
- [x] Testy npm test i node scripts/test-seo-blog.mjs. Test serii 100 odczytów po rozgrzaniu pamięci bez dodatkowych zapytań.
- [ ] Po publikacji sprawdzić pełną mapę, indeksację 31 przywróconych stron oraz liczbę potwierdzonych zapytań z wejść organicznych. Po resecie limitu zweryfikować odczyt Neon, rzeczywistą publikację z CRM i widoczność w obu kierunkach. Porównać transfer i CU-h po 7 i 28 dniach. Aktualizować awaryjną kopię po zmianach w portfolio.
