# Kælderrumsliste (`/kaelderrumsliste/`)

Denne mappe indeholder `index.html` og `kaelderrumsliste-opslag.pdf`, som tilsammen udgør ejerforeningens midlertidige registreringsløsning for de **69 almindelige (ikke-betalte) kælder- og depotrum** i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

Formålet er at få kortlagt, hvilke kælderrum der hører til de enkelte ejerlejligheder, så bestyrelsen kan rydde op i historiske uoverensstemmelser og sikre, at ejere uden kælderrum kan tildeles et ledigt rum efter fristen i marts måned.

---

## Filer i mappen

| Fil | Formål og indhold |
|---|---|
| `index.html` | **Indberetningsside (`noindex, nofollow`).** 3-trins mobil- og desktopvenlig formular, hvor beboere vælger adresse og kælderrumsnummer, forhåndsviser teksten og sender den via e-mailprogram. |
| `kaelderrumsliste-opslag.pdf` | **Udskriftsvenligt A4-opslag (dansk & engelsk).** Tosproget opgangs- og kælderopslag med fristvarsel, trin-for-trin-guide og indlejret vektor-QR-kode direkte til `https://skyttegaardvej.dk/kaelderrumsliste/`. |

---

## Sådan fungerer indberetningen (`assets/js/kaelderrumsliste.js`)

Formularen sikrer ensartede og fejlfri indberetninger til bestyrelsen:
1. **Trin 1 – Vælg adresse (`#kaelderliste-address`):** Dropdown-liste med samtlige 69 godkendte lejlighedsadresser på Vigerslevvej 144–148 og Skyttegårdvej 1–11.
2. **Trin 2 – Vælg kælderrum (`#kaelderliste-room`):** Feltet låses op, når en adresse er valgt, og indeholder de 69 depotrumnumre (`4–11`, `14–31`, `34–44`, `47–54`, `60–67`, `70–77`, `82–89` – eksklusive de 11 særskilt udlejede kælderrum).
3. **Trin 3 – Forhåndsvisning & bekræftelse (`#kaelderliste-preview`):** Viser det præcise e-mail-emne (`Kælderrumsliste`) og brødtekst (`kælderrum [nr] - [adresse]`), kræver afkrydsning af bekræftelsesfeltet og åbner brugerens standard-e-mailprogram via `mailto:bestyrelsen@skyttegaardvej.dk`.

---

## Generering af PDF-opslaget (`kaelderrumsliste-opslag.pdf`)

PDF-opslaget på én A4-side dannes af scriptet `scripts/generate-kaelderrumsliste-pdf.mjs` ved hjælp af bibliotekerne `pdfkit` og `qrcode` (vektor-QR-kode med høj fejlkorrektion samt indlejrede DejaVu-fonte fra Linux):
- Indeholder både **DANSK** og **ENGLISH** spalte side om side.
- Linkes direkte fra fanen **Kælder/depotrum** i bestyrelsens administrationsportal (`/bestyrelsen/`).

*(Bemærk: `scripts/generate-kaelderrumsliste-pdf.mjs` peger som udgangspunkt på `public/kaelderrumsliste/kaelderrumsliste-opslag.pdf`; hvis scriptet køres mod denne struktur, skal outputstien justeres til `kaelderrumsliste/kaelderrumsliste-opslag.pdf`.)*

---

## Tilhørende filer

- `index.html`: Formularstruktur og informationsboks om tidsfristen.
- `kaelderrumsliste-opslag.pdf`: Det færdige A4-opslag til ophængning i opgangene.
- `../assets/js/kaelderrumsliste.js`: Validering, adresse-/rumlister, live forhåndsvisning og `mailto:`-afsendelse.
- `../assets/css/kaelderrumsliste.css`: Styling for trinnene, varslingsboksen (`.kaelderliste-notice`) og forhåndsvisningen.
- `../assets/css/contact-form.css` & `../assets/css/main.css`: Overordnet sidestyling.
- `../scripts/generate-kaelderrumsliste-pdf.mjs`: Node.js-script til regenerering af PDF-opslaget.

[Tilbage til repositoryoversigten](../README.md)
