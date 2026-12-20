# Husorden og vedtægter (`/husorden-vedtaegter/`)

Denne mappe indeholder `index.html`, den interaktive læseside for ejerforeningens to grundlæggende regelsæt i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**: **Husorden** og **Vedtægter**.

---

## Sidens dokumenter og indhold

Siden gengiver de to autoritative dokumenter fra repositoryets rod direkte i browseren:

1. **Husorden (`#husorden-pdf`):**
   - Kilde: `/Husorden.pdf` (PDF via Mozilla PDF.js)
   - Indeholder foreningens ordensregler for beboere og lejere, bl.a. nattero, musik/støj, husdyrhold, fodring af dyr, rygning på fællesarealer, brug af gård- og haveanlæg, trappeopgange, kældre og affaldssortering.
   - Hvert nummereret punkt indekseres særskilt til foreningens chatbot med direkte sidereference (`Husorden.pdf#page=X`).
2. **Vedtægter (`#vedtaegter-docx`):**
   - Kilde: `/Vedtægter.docx` (DOCX via `JSZip` + `docx-preview`)
   - Indeholder ejerforeningens vedtægter (§§ 1–33), herunder formål, medlemskab, fordelingstal, generalforsamling, bestyrelse, budget/regnskab, vedligeholdelsespligt (§§ 26–27), hæftelse ved udlejning (§ 24), regler og begrænsninger for korttidsudlejning (§ 30) samt husdyrregler (§ 32, stk. 2–3, hvor ejere der erhverver lejlighed den 1. august 2026 eller senere ikke må holde eller anskaffe husdyr).

---

## Teknisk implementering

- **Husorden (PDF.js):**
  - PDF.js v3.11 indlæses via CDN i `index.html`, og worker konfigureres i `assets/js/pdf-viewer.js`.
  - `assets/js/pdf-viewer.js` henter `/Husorden.pdf` asynkront, måler containerbredden, skalerer efter `window.devicePixelRatio` og tegner hver side på `<canvas class="pdf-page">` i `#husorden-pdf`.
  - `assets/css/pdf-viewer.css` tilføjer hvide dokumentsider, zoom-/åbn-værktøjslinje samt indlæsnings- og fejlmeddelelser.
  - *(PDF-fremviseren beholdes, så længe `Husorden.pdf` fortsat er i PDF-format.)*
- **Vedtægter (JSZip + docx-preview):**
  - `JSZip` v3.10.1 og `docx-preview` v0.3.6 indlæses via CDN i `index.html`.
  - `assets/js/docx-viewer.js` henter `/Vedtægter.docx` asynkront, renderer Word-dokumentet i `#vedtaegter-docx` og tilføjer en direkte **Download DOCX**-knap (også ved eventuel visningsfejl).
  - `assets/css/docx-viewer.css` matcher `pdf-viewer.css` med ensartet værktøjslinje, responsiv scroll-viewport og skygger på dokumentsiderne.

---

## Retningslinjer ved opdatering af dokumenter

1. **Placering i roden:**
   - De gældende filer skal hedde nøjagtigt `Husorden.pdf` og `Vedtægter.docx` og ligge direkte i **repositoryets rod** (`/Husorden.pdf` og `/Vedtægter.docx` – der findes ingen `public/`-undermappe).
   - *(Tidligere udgaver og udkast i `dokumenter/forening/` — herunder den arkiverede `Vedtægter.pdf` og `ny-vedtaegter.pdf` — må ikke forveksles med de gældende vedtægter.)*
2. **Autoritativ ordlyd:**
   - Ændringer i husorden eller vedtægter må kun foretages efter formel vedtagelse på generalforsamlingen.
3. **Genopbygning af chatbot-viden:**
   - Når `Husorden.pdf` eller `Vedtægter.docx` opdateres på `main`, udløses GitHub Actions-workflowet `.github/workflows/update-chatbot-knowledge.yml` automatisk for at genopbygge `chatbot/data/knowledge.json` med opdaterede paragraffer og punkter.

---

## Tilhørende filer

- `index.html`: Sidens HTML-indhold samt containere (`#husorden-pdf`, `#vedtaegter-docx`).
- `../assets/js/pdf-viewer.js`: Asynkron indlæsning og responsiv `<canvas>`-rendering af `Husorden.pdf` via PDF.js.
- `../assets/css/pdf-viewer.css`: Styling for PDF-container og dokumentsider.
- `../assets/js/docx-viewer.js`: Asynkron indlæsning og gengivelse af `Vedtægter.docx` via `JSZip` + `docx-preview`.
- `../assets/css/docx-viewer.css`: Styling for DOCX-container, værktøjslinje og dokumentsider.
- `../assets/js/load-sidebar.js`: Fælles sidebar-navigation og chatbot.
- `../assets/css/main.css`: Overordnet sidestyling.
- `../Husorden.pdf`: Gældende husorden (PDF).
- `../Vedtægter.docx`: Gældende vedtægter (DOCX).

[Tilbage til repositoryoversigten](../README.md)
