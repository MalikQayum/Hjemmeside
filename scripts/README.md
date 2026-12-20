# Scripts - Vedligeholdelse, kortdata, PDF og chatbot (`/scripts/`)

Denne mappe indeholder alle Python- og Node.js-værktøjer til datavedligeholdelse, opdatering af områdekort, generering af QR-opslag og drift/træning af foreningens chatbot for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Oversigt over filer og undermapper

### 1. `update-geojson.py` – Områdekortets datagrundlag
- **Sprog & afhængigheder:** Python 3 standardbibliotek (`urllib`, `json`, `math`, `pathlib`).
- **Formål:** Opdaterer produktionsfilen `assets/data/ejerforeningen-omraadekort.geojson` ud fra `assets/data/ejerforeningen-omraadekort-manual.geojson` og OpenStreetMap Overpass API.
- **Konfiguration i scriptet:**
  - Centrum: `55.6617458, 12.4828321` med `RADIUS_METERS = 1500`.
  - Overpass-endpoints med automatisk fallback mellem tre spejle (`overpass-api.de`, `overpass.kumi.systems`, `maps.mail.ru`).
  - Henter dagligvarebutikker (`grocery`), skoler (`school`) og togstationer (`train`) automatisk; busstoppesteder (`bus`) og parkering (`parkingFree`, `parkingPrivate`) holdes manuelt kurateret i `-manual.geojson`.
  - Indeholder sortliste (`EXCLUDED_NAMES`) og afstandsbaseret dubletfiltrering (`DEDUP_METERS`: `grocery: 65m`, `school: 60m`, `train: 180m`), hvor manuelle punkter altid vinder.
- **Kørsel & automatisering:**
  ```bash
  python3 scripts/update-geojson.py
  ```
  Afvikles automatisk den 1. i hver måned kl. 06:15 UTC via `.github/workflows/update-geojson.yml`.

### 2. `generate-kaelderrumsliste-pdf.mjs` – Tosproget QR-opslag (A4 PDF)
- **Sprog & afhængigheder:** Node.js (ES-modul) med `pdfkit`, `qrcode` samt Linux DejaVu-fonte under `/usr/share/fonts/truetype/dejavu/`.
- **Formål:** Genererer det tosprogede (DANSK + ENGLISH) A4-opslag `kaelderrumsliste-opslag.pdf` med fristvarsel, 3-trins vejledning og vektor-QR-kode (fejlkorrektionsniveau `H`) direkte til `https://skyttegaardvej.dk/kaelderrumsliste/`.
- **Kørsel & bemærkning om sti:**
  Scriptet peger som standard outputsti på `public/kaelderrumsliste/kaelderrumsliste-opslag.pdf`; hvis det køres direkte mod dette repository uden `public/`-mappe, bør `outputPath` peges på `kaelderrumsliste/kaelderrumsliste-opslag.pdf` eller flyttes bagefter.

### 3. `generate-velkomstbrev-pdf.mjs` - Opdateret velkomstbrev (7-siders A4 PDF)
- **Sprog & afhængigheder:** Node.js (ES-modul) med `pdfkit`, `qrcode` samt DejaVu-fonte under `/usr/share/fonts/truetype/dejavu/`.
- **Formål:** Genererer det opdaterede 7-siders velkomstbrev `dokumenter/velkomstbrev/velkomstbrev.pdf` med enkel forside, hurtigt overblik og QR-kode til `skyttegaardvej.dk`, klikbar indholdsfortegnelse samt alle aktuelle oplysninger om DEAS, ISTA/HOFOR-loginvejledninger, kælderrum (brugsret, leje og vedligeholdelse/indbrud/tyveri), generalforsamling og prisblad.
- **Kørsel:**
  ```bash
  node scripts/generate-velkomstbrev-pdf.mjs
  ```

### 4. `chatbot/` – Chatbot-bygge-, validerings- og træningspipeline
Se den fulde tekniske dokumentation i [`chatbot/README.md`](chatbot/README.md). Indeholder:
- `build-knowledge.py`: Ekstraherer og opbygger `chatbot/data/knowledge.json`.
- `validate-knowledge.py`: Skema-, URL- og regressionsvalidering af `knowledge.json` og `response-rules.json`.
- `test-chatbot.js`: Fuld end-to-end test af browser-chatbottens søgemotor i Node.js.
- `generate-questions.py`: Genererer danske scenariespørgsmål via Gemini API eller lokal fallback.
- `train-generated-questions.js`: Tester kandidatspørgsmål og skriver beståede regler til `response-rules.json`.

---

## Generelle retningslinjer

1. **Kør altid scripts fra repositoryets rodmappe**, så relative stier til `assets/` og `chatbot/` opløses korrekt.
2. **Rediger aldrig genererede filer manuelt:** `assets/data/ejerforeningen-omraadekort.geojson`, `chatbot/data/knowledge.json`, `chatbot/data/learning-results.json` og `chatbot/config/response-rules.json` skal altid opdateres gennem deres respektive scripts.

[Chatbot-scripts: detaljeret vejledning](chatbot/README.md) · [Tilbage til repositoryoversigten](../README.md)
