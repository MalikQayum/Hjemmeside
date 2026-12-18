# JavaScript - Browserfunktioner og scripts (`/assets/js/`)

Denne mappe indeholder alle 19 klientside-JavaScript-filer, som driver interaktion, formularer, live-datahentning fra `Vigerslev-Skyttegard/bestyrelsen`, kort, PDF-visning, chatbot og bestyrelsespanel på **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

Samtlige scripts afvikles direkte i brugerens browser uden eksterne build-trinskrav.

---

## Moduler og scripts

### 1. Fælles navigation, skabelon og indlæsning
- **`load-sidebar.js`:**
  - Henter `/sidebar.html` asynkront (med indbygget `DEFAULT_SIDEBAR_HTML`-fallback ved netværksfejl) og indsætter navigationen i `#sidebar`.
  - Markerer aktiv side ud fra `window.location.pathname` (`aria-current="page"`).
  - Indlæser derefter `main.js` og kontrollerer chatbot-status (henter `chatbot/config.json` fra `Vigerslev-Skyttegard/bestyrelsen` i produktion og `/chatbot/config/config.json` lokalt på `localhost`, `127.0.0.1` eller `*.run.app`), hvorefter `chatbot.js` indlæses, hvis `enabled !== false`.
- **`main.js`:**
  - Håndterer HTML5 UP Editorial-skabelonens sidebar-skuffe (`.toggle`), åbne/lukke-mekanismer og breakpoint-tilpasninger.
- **`util.js`, `browser.min.js`, `breakpoints.min.js` & `jquery.min.js`:**
  - Understøttende Editorial-værktøjer til viewport-breakpoints, browserdetektion og overgange.

### 2. Priser, indeksregulering og live-data fra `Vigerslev-Skyttegard/bestyrelsen`
- **`cellar-pricing.js` (`window.EfoCellarPricing`):**
  - Fælles modul (UMD-kompatibelt til både browser og Node.js) for prisformatering og automatisk årlig indeksregulering.
  - Indeholder dansk kalenderår i tidstzone `Europe/Copenhagen`, procentregulering pr. 1. januar (standard for kælderrumsleje `price-008`: basisår `2026`, årlig stigning `+2 %`), beregning af månedsleje pr. lokale (`calculateRoomMonthlyRent`) samt generering af reguleringsnoter (`formatRegulationNote`).
- **`public-price-bindings.js`:**
  - Finder elementer med `data-price-id`, `data-price-unit-id` og `data-price-regulation-id` på `/noegler/`, `/parkering/`, `/kaelderrum/`, `/vedligeholdelse/`, `/affald-storskrald/` og `/udlejning/`.
  - Henter `generalforsamling/prisblad.json` via GitHub REST API og indsætter opdaterede beløb inkl. `data-unit-price` til bestillingsformularer.
- **`general-price-list.js`:**
  - Henter `generalforsamling/prisblad.json` på `/generalforsamling/` og bygger hele tabellen `#price-table-body` inkl. reguleringsnote og tidsstempel (`#price-last-updated`).
- **`kaelderrum-live.js`:**
  - Henter både `kaelderrum/data.json` og `generalforsamling/prisblad.json`.
  - Validerer de 11 faste kælderrum og arealer (3 m² til 27 m²), beregner aktuel månedsleje for året via `EfoCellarPricing` og renderer `#kaelderrum-live-rows`.
- **`kaelderrum-waitlist.js`:**
  - Henter `kaelderrum/venteliste.json` og `kaelderrum/data.json` og renderer hele kælderrumsventelisten (sorteret efter dato samt tildelte rumnumre) på `/kaelderrum/` i `#kaelderrum-waitlist-table-wrap`.
- **`parking-overview.js`:**
  - Henter `parkering/data.json` (validerer 69 rækker og kapacitet: 9 bilpladser / 2 MC-pladser) og renderer live statuskort og ventelistetabellen på `/parkering/`.

### 3. Formularer og beboerhenvendelser (`mailto:`)
- **`contact-form.js`:**
  - Driver `.info-contact-form` på både `/noegler/` og `/kaelderrum/`.
  - Skifter dynamisk mellem bestillingsfelter (0–10 nøglebrikker/kort, live totalpris, obligatorisk postkassesamtykke) og fritekstfelter ved mistet/defekt brik eller spørgsmål, og åbner færdigudfyldt `mailto:` til `bestyrelsen@skyttegaardvej.dk`.
- **`parking-contact-form.js`:**
  - Validerer og danner `mailto:`-henvendelser fra `#parking-contact-form` på `/parkering/`.
- **`kaelderrumsliste.js`:**
  - Driver 3-trins indberetningsformularen på `/kaelderrumsliste/` med de 69 lejlighedsadresser, de 69 depotrumnumre (`4–89`), live forhåndsvisning (`kælderrum [nr] - [adresse]`), bekræftelsesafkrydsning og `mailto:`-afsendelse til bestyrelsen.

### 4. Kort, PDF, chatbot og bestyrelsespanel
- **`home-map.js`:**
  - Initialiserer det cirkulære Leaflet-områdekort (`#home-area-map`) på forsiden over `assets/data/ejerforeningen-omraadekort.geojson` med 1,5 km radius og lagfiltre (`grocery`, `school`, `bus`, `train`, `parkingFree`, `parkingPrivate`).
- **`pdf-viewer.js`:**
  - Indlæser `Husorden.pdf` og `Vedtægter.pdf` på `/husorden-vedtaegter/` via Mozilla PDF.js og tegner sider responsivt på `<canvas>`.
- **`chatbot.js`:**
  - Klientside-chatbot med dansk synonym-, emne- og tekstsøgning mod `chatbot/data/knowledge.json` samt direkte match mod `chatbot/config/response-rules.json` og `PREDEFINED_ANSWERS`.
- **`bestyrelsen.js`:**
  - Driver hele den beskyttede administrationsportal `/bestyrelsen/` (GitHub PAT-login i hukommelsen, 5 administrationsfaner, validering, polling af `workflow_dispatch`-kørsler i `Vigerslev-Skyttegard/bestyrelsen`).

### 5. Ældre / udfasede hjælpescripts
- **`excel-viewer.js` & `parking-waitlist.js`:**
  - Tidligere SheetJS/Excel-baseret visning og farvekodning af `Venteliste Parkering.xlsx`. Erstattet i aktiv drift af den JSON-baserede `parking-overview.js`, men bevaret i mappen for kompatibilitet/reference.

---

## Retningslinjer for JavaScript-udvikling

1. **Ingen hemmeligheder i kildekoden:** Adgangstokens og private nøgler må aldrig hardcodes i klientside-JavaScript. På `/bestyrelsen/` indtastes brugerens egen Fine-grained PAT kun i RAM.
2. **GitHub API-fejlhåndtering:** Offentlige fetch-scripts skal håndtere `HTTP 403` (rate limit) og netværksfejl pænt med danske fejlmeddelelser i DOM'en.
3. **XSS-sikker DOM-opbygning:** Brug `textContent` frem for `innerHTML`, når data kommer fra ekstern JSON eller brugerinput.

[Tilbage til assets-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
