# Arkiveret underside: Nyheder og nyhedsbrev (`/nyhed/`)

*(Bemærk: Denne mappe og dokumentation er en del af det arkiverede nyhedsmodul i `.github/archive/nyheder/` og er ikke aktiv på `skyttegaardvej.dk` i øjeblikket. Se [arkivets hoved-README](../README.md) for trinvis genetablering.)*

Denne mappe indeholder `index.html`, den tidligere side for aktuelle beboeropdateringer og visning af bestyrelsens nyhedsbreve i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Sidens funktion og visning

- **Dokument:** Henter og viser `Nyhedsbrev.docx` placeret i repositoryets rod.
- **Container:** Indlæses asynkront i `#docx-container`.

---

## Teknisk implementering (DOCX Preview i browseren)

1. **Eksterne biblioteker:**
   - **JSZip** (`jszip@3.10.1`): Udpakker `.docx`-filens zip-komprimerede XML-struktur i browseren.
   - **docx-preview** (`docx-preview@0.3.6`): Gengiver formatering, overskrifter, tabeller og afsnit direkte til HTML/CSS.
2. **Viewer-script & styling:**
   - `../assets/js/docx-viewer.js` henter `Nyhedsbrev.docx` og styrer indlæsnings-, visnings- og fejltilstande.
   - `../assets/css/docx-viewer.css` formaterer dokumentsiden på mobil og desktop.
3. **Fallback ved deaktiveret JavaScript:** Indeholder `<noscript>`-besked samt fejlcontainer (`.docx-error`).

---

## Procedure ved manuel opdatering eller OneDrive-synkronisering

- **Manuel udskiftning (ved genaktivering):** Gem det nye nyhedsbrev i Word-format som `/Nyhedsbrev.docx` direkte i **repositoryets rod** (der findes ingen `public/`-undermappe).
- **OneDrive-synkronisering:** Workflowet `sync-onedrive-to-github.yml` + scriptet `sync-onedrive-to-github.mjs` kan hente `Nyhedsbrev.docx` automatisk fra OneDrive ved brug af `ONEDRIVE_EMAIL` og `ONEDRIVE_PASSWORD`.

---

## Tilhørende arkiverede filer

- `index.html`: Sidens HTML-struktur og `#docx-container`.
- `../assets/js/docx-viewer.js`: Klientscript for DOCX-gengivelse.
- `../assets/css/docx-viewer.css`: Styling for nyhedsbrevsvisningen.
- `../Nyhedsbrev.docx`: Seneste arkiverede Word-nyhedsbrev.

[Tilbage til nyhedsarkivet](../README.md) · [Tilbage til repositoryoversigten](../../../../README.md)
