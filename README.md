# Hjemmeside - Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148

Officielt kildekode-repository for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148** (2500 Valby, CVR: `78234512`, 69 ejerlejligheder).

Hjemmesiden fungerer som den samlede digitale informationsportal, dokumentplatform og selvbetjeningsløsning for nuværende ejere, lejere, tilflyttere, potentielle købere og foreningens bestyrelse.

---

## Indholdsfortegnelse

1. [Domæne, Hosting & Teknisk Arkitektur](#domæne-hosting--teknisk-arkitektur)
2. [Sider, Funktioner & Selvbetjening](#sider-funktioner--selvbetjening)
3. [Dataflow med `Vigerslev-Skyttegard/bestyrelsen`](#dataflow-med-vigerslev-skyttegardbestyrelsen)
4. [Interaktivt Områdekort (Leaflet + GeoJSON)](#interaktivt-områdekort-leaflet--geojson)
5. [Chatbot - Vidensbaseret Informationsassistent](#chatbot---vidensbaseret-informationsassistent)
6. [GitHub Actions og Automatisering](#github-actions-og-automatisering)
7. [Komplet Mappestruktur](#komplet-mappestruktur)
8. [Lokal Udvikling og Fejlfinding](#lokal-udvikling-og-fejlfinding)

---

## Domæne, Hosting & Teknisk Arkitektur

- **Aktivt domæne:** [https://skyttegaardvej.dk](https://skyttegaardvej.dk) (konfigureret via `CNAME`)
- **Hosting:** Statisk website på **GitHub Pages** direkte fra repositoryets rod på branchen `main` (ingen `public/`-undermappe og intet krav om build-trin før publicering).
- **Tilknyttet organisation:** [GitHub - Vigerslev-Skyttegard](https://github.com/Vigerslev-Skyttegard)
- **Eksternt data-repository:** `Vigerslev-Skyttegard/bestyrelsen` (leverer dynamiske JSON-data og modtager bestyrelsesopdateringer via workflow-dispatch).
- **Søgemaskiner & SEO:**
  - `sitemap.xml`: Indekserer de 10 offentlige hovedsider (`/`, `/affald-storskrald/`, `/parkering/`, `/noegler/`, `/vedligeholdelse/`, `/kaelderrum/`, `/husorden-vedtaegter/`, `/udlejning/`, `/generalforsamling/`, `/kontakt/`).
  - `robots.txt`: Tillader indeksering af offentlige sider, men blokerer `/bestyrelsen/`, `/chatbot/` og `/scripts/`.
  - `kaelderrumsliste/` og `404.html` har desuden `<meta name="robots" content="noindex, nofollow" />`.
- **Designsystem:** Baseret på HTML5 UP Editorial, tilpasset i `assets/sass/` og kompileret til `assets/css/main.css` med modulære sidestylesheets og klientside-JavaScript uden tunge frontend-frameworks.
- **Fælles navigation (`sidebar.html`):** Indlæses asynkront på alle offentlige sider via `assets/js/load-sidebar.js` (som også tjekker aktiveringsstatus for chatbotten og markerer aktivt menupunkt via `aria-current="page"`).

---

## Sider, Funktioner & Selvbetjening

### 1. Forside (`/`)
- **Filer:** `index.html`, `assets/css/home.css`, `assets/js/home-map.js`
- **Indhold:** Velkomst, overblik over ejendommens 69 lejligheder og daglige administration ved DEAS samt roterende 3D-luftvisning (`assets/video/ejerforeningen-3d.mp4`).
- **Interaktivt områdekort:** Cirkulært Leaflet-kort over nærområdet inden for 1,5 km radius med kategorierne dagligvarebutikker, skoler, busstoppesteder, togstationer, offentlig gadeparkering og privat parkering.

### 2. Affald og storskrald (`/affald-storskrald/`)
- **Dokumentation:** [`affald-storskrald/README.md`](affald-storskrald/README.md)
- **Indhold:** Placering af almindelige skralderum (Vigerslevvej 148 og mellem Skyttegårdvej 5–7), miljøskab til farligt affald og storskraldsrum ved Skyttegårdvej 5.
- **Regler & multimedie:** Sorteringskrav, oprydningsgebyr for henstillet affald (`price-006`), info om ejendomsservice ved Hebsoe Rengøring, oversigtsbillede (`images/Storskraldrum.png`) samt adgangsvideoer (`assets/video/vigerslevvej.mp4` og `skyttegaardvej.mp4`).

### 3. Parkering (`/parkering/`)
- **Dokumentation:** [`parkering/README.md`](parkering/README.md)
- **Indhold:** Cykelparkering i kælder og stativer, dynamiske månedspriser for bil (`price-002`) og MC/scooter (`price-003`), retningslinjer og døgnvagtsnummer til DinParkering (`70 20 89 70`).
- **Selvbetjening & live-data:** Kontaktformular (`assets/js/parking-contact-form.js`) til opskrivning på venteliste samt live parkeringsstatus og venteliste indlæst fra `Vigerslev-Skyttegard/bestyrelsen/parkering/data.json` via `assets/js/parking-overview.js` (9 bilpladser og 2 MC/scooter-pladser på tværs af 69 adresser).

### 4. Nøglekort og nøglebrikker (`/noegler/`)
- **Dokumentation:** [`noegler/README.md`](noegler/README.md)
- **Indhold:** Det elektroniske adgangssystem (TTLock/brikker), håndtering af mistede eller defekte brikker og opkrævning via DEAS.
- **Bestillingsberegner:** Formular (`assets/js/contact-form.js`) med dynamisk enhedspris (`price-001`), valg af antal nøglebrikker (0–10) og nøglekort (0–10), automatisk samlet prisberegning og obligatorisk postkassesamtykke.

### 5. Generel vedligeholdelse (`/vedligeholdelse/`)
- **Dokumentation:** [`vedligeholdelse/README.md`](vedligeholdelse/README.md)
- **Indhold:** Tydelig opdeling mellem ejerens indvendige ansvar og foreningens fælles ansvar jf. vedtægterne § 26, stk. 1 (bl.a. fælles lodrette hovedstigstrenge og faldstammer frem til den individuelle forgrening), procedure for vandlukning (koordinering med autoriseret VVS hos Finn L. & Davidsen og varsling 3–5 dage før) samt gennemgang af bygningsforsikring (Protector Forsikring) vs. egen indboforsikring og selvrisiko (`price-007`).

### 6. Leje af kælderrum (`/kaelderrum/`)
- **Dokumentation:** [`kaelderrum/README.md`](kaelderrum/README.md)
- **Indhold:** Vilkår for leje af foreningens 11 ekstra nummererede kælderrum (3 m² til 27 m²), opskrivning/opsigelse via kontaktformular (`assets/js/contact-form.js`) og månedlig opkrævning via DEAS.
- **Live-tabeller:**
  - `assets/js/kaelderrum-live.js` + `assets/js/cellar-pricing.js`: Viser de 11 rum, faste arealer, status og automatisk indeksreguleret månedsleje pr. år (+2 % hvert år pr. 1. januar fra basisår 2026 på `price-008`).
  - `assets/js/kaelderrum-waitlist.js`: Viser officiel venteliste og tildelinger hentet fra `Vigerslev-Skyttegard/bestyrelsen/kaelderrum/venteliste.json`.

### 7. Husorden og vedtægter (`/husorden-vedtaegter/`)
- **Dokumentation:** [`husorden-vedtaegter/README.md`](husorden-vedtaegter/README.md)
- **Indhold:** Direkte browserlæsning af `Husorden.pdf` via Mozilla **PDF.js** (`assets/js/pdf-viewer.js` og `assets/css/pdf-viewer.css`) og `Vedtægter.docx` via `JSZip` + `docx-preview` (`assets/js/docx-viewer.js` og `assets/css/docx-viewer.css`) inkl. direkte download af DOCX.

### 8. Udlejning (`/udlejning/`)
- **Dokumentation:** [`udlejning/README.md`](udlejning/README.md)
- **Indhold:** Regler for almindelig udlejning/fremleje, navneskilte på postkasse (`price-004`, `price-005`), ejerens fortsatte hæftelse jf. § 24 samt skærpede begrænsninger for korttidsudlejning (Airbnb m.fl.) jf. § 30 (højst 4 udlejninger og maks. 30 dage pr. kalenderår, forbud mod hoteldrift).
- **Blanketter:** Download af `dokumenter/udlejning/udlejningsblanket.pdf` og `udlejningsblanket.docx`.

### 9. Generalforsamling (`/generalforsamling/`)
- **Dokumentation:** [`generalforsamling/README.md`](generalforsamling/README.md)
- **Indhold:** Sektioner for indkaldelse, seneste referater, årsregnskab, driftsbudget og komplet historisk arkiv af årsregnskaber (1996–2027) og referater (2022–2026).
- **Gældende prisblad:** Indlæses dynamisk i `#price-table-body` via `assets/js/general-price-list.js` fra `Vigerslev-Skyttegard/bestyrelsen/generalforsamling/prisblad.json` med årsregulering via `assets/js/cellar-pricing.js`.

### 10. Kontakt (`/kontakt/`)
- **Dokumentation:** [`kontakt/README.md`](kontakt/README.md)
- **Indhold:** Responsivt 3×3-kortgitter for de 9 faste samarbejdspartnere (`#bestyrelsen`, `#deas`, `#protector`, `#ista`, `#hofor`, `#fld`, `#fiva`, `#hebsoe`, `#dinparkering`) og 9 digitale platforme (`#phm-digital`, `#deas-onlineadgang`, `#dandomain`, `#github`, `#bestyrelsen-login`, `#dinparkering-login`, `#onedrive-login`, `#ttlock-login`, `#tapo-login`) med anker-pulsmarkering.

### 11. Bestyrelsens administration (`/bestyrelsen/`) – Intern portal
- **Dokumentation:** [`bestyrelsen/README.md`](bestyrelsen/README.md)
- **Filer:** `bestyrelsen/index.html`, `assets/js/bestyrelsen.js`, `assets/css/bestyrelsen.css`, `assets/js/cellar-pricing.js`
- **Funktion:** Beskyttet enkeltside-applikation (afskærmet med `noindex, nofollow` og stram Content Security Policy), hvor bestyrelsen logger ind med en GitHub Fine-grained Personal Access Token (kun `Actions: Read and write` mod `Vigerslev-Skyttegard/bestyrelsen`, gemmes kun i RAM).
- **5 administrationsfaner:**
  1. **Parkering:** Registrering af nummerplader og ventelistedatoer for alle 69 adresser.
  2. **Prisblad:** Redigering af gebyrer, priser, enheder og årlig indeksregulering.
  3. **Kælderrum:** Styring af venteliste til kælderrum samt udlejning af de 11 betalte kælderrum.
  4. **Kælder/depotrum:** Oversigt og tildeling af foreningens 69 ikke-betalte kælder-/depotrum med filter og direkte download af opslag.
  5. **Chatbot:** Slår chatbotten til eller fra på hjemmesiden.

### 12. Kælderrumsliste (`/kaelderrumsliste/`) – Midlertidig indberetning
- **Dokumentation:** [`kaelderrumsliste/README.md`](kaelderrumsliste/README.md)
- **Filer:** `kaelderrumsliste/index.html`, `kaelderrumsliste/kaelderrumsliste-opslag.pdf`, `assets/js/kaelderrumsliste.js`, `assets/css/kaelderrumsliste.css`
- **Funktion:** 3-trins beboerformular (`noindex, nofollow`) til midlertidig indberetning og oprydning i de 69 depotrum. Danner en forhåndsvist `mailto:`-besked til `bestyrelsen@skyttegaardvej.dk` med emnet `Kælderrumsliste`. Et tosproget (dansk/engelsk) A4-opslag med QR-kode kan regenereres via `scripts/generate-kaelderrumsliste-pdf.mjs`.

### 13. Fejlside (`404.html`)
- Skjult for søgemaskiner (`noindex, nofollow`), indlæser fælles navigation og guider besøgende tilbage til forsiden eller kontaktsiden.

---

## Dataflow med `Vigerslev-Skyttegard/bestyrelsen`

For at undgå at udsætte hjemmesidens statiske kildekode for hyppige datacommits opbevares alle løbende driftsdata i det separate repository **`Vigerslev-Skyttegard/bestyrelsen`**, hvorfra offentlige sider læser via GitHub REST API (`Accept: application/vnd.github.raw+json`, `X-GitHub-Api-Version: 2026-03-10`):

| Datafil i `Vigerslev-Skyttegard/bestyrelsen` | Bruges af på hjemmesiden | Opdateres via workflow i `bestyrelsen` |
|---|---|---|
| `generalforsamling/prisblad.json` | `general-price-list.js`, `public-price-bindings.js`, `kaelderrum-live.js`, `bestyrelsen.js` | `update-price-list.yml` |
| `parkering/data.json` | `parking-overview.js`, `bestyrelsen.js` | `update-data.yml` |
| `kaelderrum/data.json` | `kaelderrum-live.js`, `kaelderrum-waitlist.js`, `bestyrelsen.js` | `update-cellar-rooms.yml` |
| `kaelderrum/venteliste.json` | `kaelderrum-waitlist.js`, `bestyrelsen.js` | `update-cellar-waitlist.yml` |
| `depotrum/data.json` | `bestyrelsen.js` (fanen *Kælder/depotrum*) | `update-depot-rooms.yml` |
| `chatbot/config.json` | `load-sidebar.js` (på live-domænet), `bestyrelsen.js` | `update-chatbot-config.yml` |

*(Ved lokal kørsel på `localhost`, `127.0.0.1` eller `*.run.app` læser `load-sidebar.js` og `bestyrelsen.js` også mod den lokale `chatbot/config/config.json`.)*

---

## Interaktivt Områdekort (Leaflet + GeoJSON)

Områdekortet på forsiden viser ejerforeningens placering (`55.6617458, 12.4828321`) og faciliteter inden for en radius på **1,5 km**, bygget med **Leaflet v1.9.4** og OpenStreetMap-kortfliser.

- **Produktionsfil:** `assets/data/ejerforeningen-omraadekort.geojson` (genereret automatisk).
- **Manuel kildedata:** `assets/data/ejerforeningen-omraadekort-manual.geojson` (manuelt vedligeholdte punkter, som altid vinder over OpenStreetMap-dubletter).
- **Understøttede kategorier (`category`):** `grocery`, `school`, `bus`, `train`, `parkingFree`, `parkingPrivate`.
- **Generator:** `scripts/update-geojson.py` fletter manuelle punkter med friske Overpass API-opslag (butikker, skoler og togstationer inden for 1,5 km; busstoppesteder holdes manuelt kurateret). Detaljeret skema findes i [`assets/data/README.md`](assets/data/README.md).

---

## Chatbot - Vidensbaseret Informationsassistent

Hjemmesiden har en indbygget, browserbaseret informationsassistent (`assets/js/chatbot.js` og `assets/css/chatbot.css`):
- **Aktivering:** `chatbot/config/config.json` (`"enabled": true/false`) lokalt samt `chatbot/config.json` i `Vigerslev-Skyttegard/bestyrelsen` i produktion.
- **Kildeallowlist:** `chatbot/config/knowledge-config.json` styrer præcis hvilke HTML-sider og dokumentfiler (`Husorden.pdf`, `Vedtægter.docx`) der indekseres.
- **Vidensbase:** `chatbot/data/knowledge.json` (strukturerede afsnit med URL'er og PDF-sidetal for `Husorden.pdf`).
- **Trænede svarregler:** `chatbot/config/response-rules.json` (verificerede spørgsmålsformuleringer, der peger på godkendte kildeafsnit).
- **Sikkerhedsprincip:** Chatbotten opfinder aldrig regler eller foretager live AI-API-kald fra besøgendes browsere; hele søgningen afvikles lokalt i browseren mod statiske JSON-filer. Læs mere i [`chatbot/README.md`](chatbot/README.md).

---

## GitHub Actions og Automatisering

I dette repository ligger 4 aktive workflows under [`.github/workflows/`](.github/workflows/README.md):

1. **`update-chatbot-knowledge.yml`:** Kører ved push til godkendte HTML-/PDF-/konfigurationsfiler på `main`, hver søndag kl. 05:20 UTC samt manuelt. Bygger `knowledge.json`, validerer med `validate-knowledge.py` og tester via `test-chatbot.js`.
2. **`train-chatbot.yml`:** Kører dagligt kl. 06:15 UTC samt ved opdatering af `knowledge.json` eller manuel start. Genererer nye scenariespørgsmål (via Gemini API eller lokal Python-fallback) og tilføjer beståede spørgsmål til `response-rules.json`.
3. **`update-geojson.yml`:** Kører den 1. i hver måned kl. 06:15 UTC samt manuelt. Opdaterer `assets/data/ejerforeningen-omraadekort.geojson` fra manuelle punkter og OpenStreetMap.
4. **`nemaffald-weekly.yml`:** Kører hver fredag kl. 04:00 dansk tid (`Europe/Copenhagen`) samt manuelt. Håndterer ugentlig haveaffaldsbestilling via Københavns Kommunes NemAffald-portal med automatisk vinterpause (marts–november) og to-trins godkendelseslås.

*(En tidligere nyheds- og OneDrive-synkronisering er arkiveret i [`.github/archive/nyheder/`](.github/archive/nyheder/README.md).)*

---

## Komplet Mappestruktur

| Mappe / Fil | Formål og indhold | Dokumentation |
|---|---|---|
| `affald-storskrald/` | Side om skralderum, miljøskab, storskrald og Hebsoe Rengøring. | [`affald-storskrald/README.md`](affald-storskrald/README.md) |
| `assets/` | Kompileret CSS, JS-moduler, GeoJSON-data, Sass-kilder, videoer, webfonts og AI Studio-aktiver. | [`assets/README.md`](assets/README.md) |
| `bestyrelsen/` | Beskyttet administrationsportal for bestyrelsen (5 moduler). | [`bestyrelsen/README.md`](bestyrelsen/README.md) |
| `chatbot/` | Chatbot-konfiguration, tilladte kilder, vidensbase og træningsresultater. | [`chatbot/README.md`](chatbot/README.md) |
| `dokumenter/` | Officielle PDF- og Word-dokumenter (forening, generalforsamling, udlejning, velkomstbrev). | [`dokumenter/README.md`](dokumenter/README.md) |
| `generalforsamling/` | Side for indkaldelser, referater, årsregnskaber, budget og live prisblad. | [`generalforsamling/README.md`](generalforsamling/README.md) |
| `.github/` | GitHub Actions-workflows, arkiveret nyhedsløsning og NemAffald-automatisering. | [`.github/README.md`](.github/README.md) |
| `husorden-vedtaegter/` | Side til browserbaseret læsning af `Husorden.pdf` (PDF.js) og `Vedtægter.docx` (DOCX-viewer). | [`husorden-vedtaegter/README.md`](husorden-vedtaegter/README.md) |
| `images/` | Grafiske billedaktiver (bl.a. oversigtskortet `Storskraldrum.png`). | [`images/README.md`](images/README.md) |
| `kaelderrum/` | Side for leje af ekstra kælderrum med live lejeberegner og venteliste. | [`kaelderrum/README.md`](kaelderrum/README.md) |
| `kaelderrumsliste/` | Midlertidig formularside til indberetning af depotrum samt tosproget QR-opslag. | [`kaelderrumsliste/README.md`](kaelderrumsliste/README.md) |
| `kontakt/` | Kontaktside med 9 samarbejdspartnere og 9 digitale platforme. | [`kontakt/README.md`](kontakt/README.md) |
| `noegler/` | Side til bestilling/spærring af nøglebrikker og nøglekort med prisberegner. | [`noegler/README.md`](noegler/README.md) |
| `parkering/` | Parkeringsside med cykelinfo, priser, kontaktformular og live venteliste. | [`parkering/README.md`](parkering/README.md) |
| `scripts/` | Python- og Node.js-scripts til GeoJSON, chatbot-pipeline og PDF-generering. | [`scripts/README.md`](scripts/README.md) |
| `udlejning/` | Side med udlejningsregler, § 30 Airbnb-grænser og blanketter. | [`udlejning/README.md`](udlejning/README.md) |
| `vedligeholdelse/` | Side om ansvarsfordeling (indvendig vs. udvendig), vandlukning og forsikring. | [`vedligeholdelse/README.md`](vedligeholdelse/README.md) |
| `Husorden.pdf` & `Vedtægter.docx` | Foreningens autoritative, gældende regelsæt i roden. | [`husorden-vedtaegter/README.md`](husorden-vedtaegter/README.md) |
| `sidebar.html` | Fælles sidemenu og sidefod indlæst dynamisk af `load-sidebar.js`. | — |
| `404.html` / `robots.txt` / `sitemap.xml` / `CNAME` / `favicon.svg` | Fejlside, SEO-filer, domænekonfiguration og site-ikon. | — |

---

## Lokal Udvikling og Fejlfinding

1. **Forhåndsvisning i lokal browser (uden CORS-fejl ved `fetch`):**
   Da `sidebar.html`, GeoJSON og JSON-filer hentes med `fetch()`, skal sitet altid åbnes over HTTP (ikke `file://`):
   ```bash
   python3 -m http.server 8080
   ```
   *(I AI Studio-miljøet serveres filerne automatisk via `server.js` på port `3000`.)*

2. **Genopbyg og test chatbotten lokalt:**
   ```bash
   python3 scripts/chatbot/build-knowledge.py
   python3 scripts/chatbot/validate-knowledge.py
   node scripts/chatbot/test-chatbot.js
   ```

3. **Opdater områdekortets GeoJSON lokalt:**
   ```bash
   python3 scripts/update-geojson.py
   ```
