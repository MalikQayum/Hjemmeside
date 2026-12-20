# CSS - Hjemmesidens stylesheets (`/assets/css/`)

Denne mappe indeholder samtlige 13 færdige CSS-filer, som indlæses af browseren på **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Oversigt over alle stylesheets

### 1. Globalt grundstylesheet og ikoner
- **`main.css`:**
  - Kompileret fra `assets/sass/main.scss` (HTML5 UP Editorial tilpasset foreningens typografi og farver).
  - **Typografi:** Roboto Slab til overskrifter/knapper og Open Sans til brødtekst.
  - **Farvepalette:** Primær koralfarvet accent (`#f56a6a`), mørkegrå tekst (`#3d4449`), lys grå overflade (`#f5f6f7`) og kantlinjer (`rgba(210, 215, 217, 0.75)`).
  - **Responsivitet & overløbssikring:** Knapper (`.button`) bryder lange danske ord korrekt med `max-width: 100%`, og `.row > *`, `#main`, `#banner` og `.box` har `min-width: 0` for at undgå horisontal scroll på mobiler.
- **`fontawesome-all.min.css`:**
  - Font Awesome 5 Free ikonfont (solid, regular og brands), som henter skrifttyper fra `../webfonts/`.

### 2. Sidespecifikke og modulære stylesheets
- **`home.css`:**
  - Forsidens to-kolonne layout, 3D-videocontainer (`.home-video-container`), cirkulære Leaflet-områdekort (`.home-area-map`) samt affaldssidens `.waste-layout` (40/60-grid på `/affald-storskrald/`).
- **`kontakt.css`:**
  - Responsivt kortgitter (`.contact-grid`) og kontaktkort (`.contact-card`) for `/kontakt/` – 3 kolonner på desktop, 2 på tablet (`<= 980px`) og 1 på mobil (`<= 640px`).
  - Indeholder `:target`-pulsanimation (`cardTargetPulse`) og `overflow-wrap: anywhere` på e-mailadresser/telefonnumre.
- **`contact-form.css`:**
  - Genanvendt på `/noegler/`, `/kaelderrum/`, `/kaelderrumsliste/`, `/vedligeholdelse/` og `/udlejning/`.
  - Styrer 2-kolonnelayout (`.contact-equal-row`, `.contact-card-box`), prisberegnerboks (`.info-contact-price-box`), feedback-bjælker (`.info-contact-status`), udlejningsadvarsler (`.rental-alert-box`) og vedligeholdelsesbadges (`.maint-owner-pill`, `.maint-board-pill`).
- **`parking-overview.css`:**
  - Specialstyling til `/parkering/`: kontaktformular, ledigheds-statuskort (`.parking-status-card`) for bil og MC/scooter samt den offentlige ventelistetabel (`.parking-table`).
- **`kaelderrum-live.css`:**
  - Styling til live-tabellen over de 11 lejede kælderrum (`.kaelderrum-live-table`), status-pills (`.kaelderrum-live-status-pill.is-rented` / ledig), den årlige reguleringsnote (`.kaelderrum-rate-summary`) samt kælderrumsventelisten (`.kaelderrum-waitlist-table-wrap`).
- **`kaelderrumsliste.css`:**
  - Styling til den midlertidige 3-trins indberetningsside `/kaelderrumsliste/`: frist-/advarselsboksen (`.kaelderliste-notice`), nummererede trin (`.kaelderliste-step-num`), live e-mail-forhåndsvisning (`.kaelderliste-preview`) og bekræftelsesboks.
- **`login-guide.css`:**
  - Genanvendelig styling til skjulte login- og vejledningssider uden sidemenu-link (bl.a. `/hofor-login/` og `/ista-login/`): 2 lige høje og brede kolonner pr. afsnit (`.login-guide-grid`), nummererede trin og CTA-knapper.
- **`pdf-viewer.css`:**
  - Styling af PDF.js-beholder og responsive `<canvas class="pdf-page">`-sider for `Husorden.pdf` på `/husorden-vedtaegter/`.
- **`docx-viewer.css`:**
  - Styling af DOCX-beholder, værktøjslinje (inkl. *Download DOCX*-knap) og dokumentsider for `Vedtægter.docx` på `/husorden-vedtaegter/`.
- **`chatbot.css`:**
  - Flydende `"Spørg os"`-knap nederst til højre, dialogpanel (`.acb-panel`), emnegenveje, beskedbobler, kildechips og fuld mobiltilpasning. *(Indlæses dynamisk af `chatbot.js`.)*
- **`bestyrelsen.css`:**
  - Styling for det interne administrationspanel `/bestyrelsen/`: login-kort, sikkerhedsnotits, faneoversigt (`.admin-tabs`), prisblads-editor inkl. indeksfelter, kælderrums-/depotrumstabeller (inkl. filterknapper), parkeringsoversigt, NemAffald-guide og chatbot-aktivering.

---

## Retningslinjer for CSS-vedligeholdelse

1. **Tillad linjeskift i danske knapper:** Brug ikke `white-space: nowrap` uden mobilfallback, da danske tekster ellers sprænger kortbredder.
2. **Bevar `min-width: 0` i flex og grid:** Sikrer at lange URL'er, e-mailadresser og tabeller aldrig skubber sidebredden ud over 100vw.
3. **Hold `main.css` generisk:** Modulær styling hører hjemme i de respektive funktions-stylesheets, mens generelle ændringer til grundtypografi og Editorial-layout foretages i `assets/sass/` og genkompileres til `main.css`.

[Tilbage til assets-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
