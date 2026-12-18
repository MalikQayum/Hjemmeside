# Generalforsamling (`/generalforsamling/`)

Denne mappe indeholder `index.html`, den officielle portal for ordinære og ekstraordinære generalforsamlinger, indkaldelser, referater, årsregnskaber, driftsbudget og det gældende prisblad i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

Generalforsamlingen er foreningens øverste myndighed og afholdes ordinært hvert forår i henhold til foreningens vedtægter.

---

## Sidens struktur og ankersektioner

Øverst på siden giver navigationslinjen (`.gf-nav`) hurtige ankerlinks til de fem hovedsektioner:

### 1. Indkaldelser (`#indkaldelse`)
- Viser den seneste udsendte indkaldelse og dagsorden til ordinær eller ekstraordinær generalforsamling.
- Oplyser mødedato, tidspunkt, mødested samt frister for indsendelse af forslag og regler for fuldmagter.
- Tilbyder direkte knapper til både browservisning og download.

### 2. Referater (`#referat`)
- Fremhæver det senest godkendte generalforsamlingsreferat med vedtagne forslag, beretning og bestyrelsens sammensætning.
- **Historisk arkiv (`<details class="archive-details">`):** Sammenfoldelig liste med samtlige arkiverede referater fra ordinære og ekstraordinære generalforsamlinger (2022–2026).
- **Filplacering:** `dokumenter/generalforsamling/referater/` med formatet `YYYY-gf-referat.pdf` eller `YYYY-xgf-referat.pdf`.

### 3. Årsregnskab (`#regnskab`)
- Præsenterer det seneste godkendte og reviderede årsregnskab udarbejdet i samarbejde med DEAS A/S og statsautoriseret revisor.
- **Historisk regnskabsarkiv:** Sammenfoldelig arkivliste over alle regnskaber tilbage til regnskabsåret 1996/1997 (31 regnskabsår frem til 2027).
- **Filplacering:** `dokumenter/generalforsamling/regnskab/` med formatet `YYYY-YYYY-regnskab.pdf` (1996–2010) og `YYYY-regnskab.pdf` (fra 2011).
- Direkte link til regnskabsspørgsmål hos DEAS (`/kontakt/#deas`).

### 4. Budget (`#budget`)
- Viser det vedtagne driftsbudget for det kommende regnskabsår, som ligger til grund for ejernes månedlige fællesbidrag fordelt efter tinglyst fordelingstal.

### 5. Gældende prisblad (`#prisblad`)
- **Live HTML-tabel (`#price-table-body`):** Indlæses og bygges automatisk i browseren af `assets/js/general-price-list.js`.
- **Autoritativ datakilde:** `Vigerslev-Skyttegard/bestyrelsen/generalforsamling/prisblad.json` via GitHub REST API (`Accept: application/vnd.github.raw+json`, `X-GitHub-Api-Version: 2026-03-10`).
- **Indeksregulering:** `assets/js/cellar-pricing.js` (`EfoCellarPricing`) beregner automatisk gældende priser inkl. evt. årlig procentregulering (f.eks. +2 % hvert år pr. 1. januar fra basisår 2026 for kælderrumsleje `price-008`) og viser forklaringsnote under posten samt tidsstempel i `#price-last-updated`.
- **Historisk PDF:** `dokumenter/generalforsamling/prisblad-2026.pdf` opbevares som historisk bilag, mens prisbladet på siden altid viser den seneste live-version fra bestyrelsens datalager.

---

## Retningslinjer ved nye generalforsamlinger

1. **Referater og regnskaber:**
   - Placér nye filer i henholdsvis `dokumenter/generalforsamling/referater/` og `dokumenter/generalforsamling/regnskab/`.
   - Overhold navngivningskonventionen (`YYYY-gf-referat.pdf`, `YYYY-xgf-referat.pdf`, `YYYY-regnskab.pdf`).
   - Sørg for, at PDF-filerne er tekstsøgbare (OCR) og fri for fortrolige restancelister eller personoplysninger (GDPR).
2. **Opdatering af `index.html`:**
   - Sæt det nyeste dokument som primært fremhævet dokument øverst i sektionen og flyt det forrige års dokument ned i arkivlisten (`<ul class="doc-list">`).
3. **Opdatering af gebyrer:**
   - Vedtagne takstændringer indtastes under fanen **Prisblad** på `/bestyrelsen/`, hvorefter de slår igennem automatisk på både `/generalforsamling/`, `/noegler/`, `/parkering/`, `/kaelderrum/`, `/vedligeholdelse/`, `/affald-storskrald/` og `/udlejning/`.
4. **Chatbot:**
   - Siden indekseres af `scripts/chatbot/build-knowledge.py` i henhold til `chatbot/config/knowledge-config.json`.

---

## Tilhørende filer

- `index.html`: Sidens HTML-struktur, sektioner og dokumentlister.
- `../assets/js/cellar-pricing.js`: Indeksregulering og dansk prisformatering (`EfoCellarPricing`).
- `../assets/js/general-price-list.js`: Asynkron hentning, validering og rendering af pristabellen `#price-table-body`.
- `../assets/js/load-sidebar.js`: Fælles sidebar-navigation og chatbot.
- `../assets/css/main.css`: Overordnet stylesheet og tabelstyling.
- `../dokumenter/generalforsamling/`: Arkivmappe for PDF-referater, årsregnskaber og historisk prisblad.

[Dokumentarkiv: generalforsamling](../dokumenter/generalforsamling/README.md) · [Tilbage til repositoryoversigten](../README.md)
