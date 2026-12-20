# Husorden og vedtægter (`/husorden-vedtaegter/`)

Denne mappe indeholder `index.html`, den interaktive læseside for ejerforeningens to grundlæggende regelsæt i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**: **Husorden** og **Vedtægter**.

---

## Sidens dokumenter og indhold

Siden gengiver de to autoritative PDF-dokumenter fra repositoryets rod direkte i browseren:

1. **Husorden (`#husorden-pdf`):**
   - Kilde: `/Husorden.pdf`
   - Indeholder foreningens ordensregler for beboere og lejere, bl.a. nattero, musik/støj, husdyrhold, fodring af dyr, rygning på fællesarealer, brug af gård- og haveanlæg, trappeopgange, kældre og affaldssortering.
   - Hvert nummereret punkt indekseres særskilt til foreningens chatbot med direkte sidereference (`Husorden.pdf#page=X`).
2. **Vedtægter (`#vedtaegter-pdf`):**
   - Kilde: `/Vedtægter.pdf`
   - Indeholder ejerforeningens tinglyste vedtægter (§§ 1–33), herunder formål, medlemskab, fordelingstal, generalforsamling, bestyrelse, budget/regnskab, vedligeholdelsespligt (§§ 26–27), hæftelse ved udlejning (§ 24), regler og begrænsninger for korttidsudlejning (§ 30) samt husdyrregler (§ 32, stk. 2–3, hvor ejere der erhverver lejlighed den 1. august 2026 eller senere ikke må holde eller anskaffe husdyr).

---

## Teknisk implementering (PDF.js)

For at sikre ensartet og mobilvenlig visning uden afhængighed af browserens indbyggede PDF-fremviser benytter siden Mozilla **PDF.js**:
- **Bibliotek:** PDF.js v3.11 indlæses via CDN i `index.html`, og worker konfigureres i `assets/js/pdf-viewer.js`.
- **Rendering:** `assets/js/pdf-viewer.js` henter begge PDF-filer asynkront, måler containerbredden, skalerer efter `window.devicePixelRatio` og tegner hver side på `<canvas class="pdf-page">` i `#husorden-pdf` og `#vedtaegter-pdf` (samt håndterer genrendering ved skærmstørrelsesændringer).
- **Styling:** `assets/css/pdf-viewer.css` tilføjer hvide dokumentsider med kant og diskret skygge samt indlæsnings- og fejlmeddelelser.

---

## Retningslinjer ved opdatering af dokumenter

1. **Placering i roden:**
   - De gældende filer skal hedde nøjagtigt `Husorden.pdf` og `Vedtægter.pdf` og ligge direkte i **repositoryets rod** (`/Husorden.pdf` og `/Vedtægter.pdf` – der findes ingen `public/`-undermappe).
   - *(Historiske udkast eller tidligere udgaver i `dokumenter/forening/ny-vedtaegter.pdf` må ikke forveksles med de gældende vedtægter.)*
2. **Autoritativ ordlyd:**
   - Ændringer i husorden eller vedtægter må kun foretages efter formel vedtagelse på generalforsamlingen.
3. **Genopbygning af chatbot-viden:**
   - Når `Husorden.pdf` eller `Vedtægter.pdf` opdateres på `main`, udløses GitHub Actions-workflowet `.github/workflows/update-chatbot-knowledge.yml` automatisk for at genopbygge `chatbot/data/knowledge.json` med opdaterede paragraffer, punkter og sidetal.

---

## Tilhørende filer

- `index.html`: Sidens HTML-indhold, download-genveje og PDF-containere (`#husorden-pdf`, `#vedtaegter-pdf`).
- `../assets/js/pdf-viewer.js`: Asynkron indlæsning og responsiv `<canvas>`-rendering via PDF.js.
- `../assets/css/pdf-viewer.css`: Styling for PDF-containere og dokumentsider.
- `../assets/js/load-sidebar.js`: Fælles sidebar-navigation og chatbot.
- `../assets/css/main.css`: Overordnet sidestyling.
- `../Husorden.pdf`: Gældende husorden.
- `../Vedtægter.pdf`: Gældende tinglyste vedtægter.

[Tilbage til repositoryoversigten](../README.md)
