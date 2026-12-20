# Velkomstbrev (`/dokumenter/velkomstbrev/`)

Denne mappe indeholder det officielle velkomstbrev til nye ejere og beboere i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Filer i mappen

| Fil | Format | Formål og indhold |
|---|---|---|
| `velkomstbrev.pdf` | PDF-dokument | **Velkomstbrev til tilflyttere.** 7-siders guide med enkel forside, hurtigt overblik med QR-kode, klikbar indholdsfortegnelse samt introduktion til ejendommen (inkl. brugsret til kælder-/loftsrum), bestyrelsen, DEAS (`Kundeteam1@deas.dk` / `SANW@deas.dk`), loginvejledninger til ISTA og HOFOR, adgangsforhold (nøglebrikker, dørtelefoner), affalds- og storskraldsrum, vaskeri (FIVA), parkering, kælderrum og vedligeholdelse/indbrud/forsikring, husorden/vedtægter, udlejning samt generalforsamling og prisblad. |

---

## Generering og vedligeholdelse

`velkomstbrev.pdf` dannes ud fra `scripts/generate-velkomstbrev-pdf.mjs`:

```bash
node scripts/generate-velkomstbrev-pdf.mjs
```

1. **Overensstemmelse med hjemmesiden:** Sørg for at oplysninger om kontaktadresser, loginvejledninger, affaldsregler, nøglebrikker, parkering, kælderrum, vedligeholdelse og udlejning i `scripts/generate-velkomstbrev-pdf.mjs` og `velkomstbrev.pdf` stemmer overens med `skyttegaardvej.dk`, `Husorden.pdf` og `Vedtægter.docx`.
2. **Ingen priser i fast tekst hvor det ikke er nødvendigt:** Henvis så vidt muligt til det dynamiske prisblad på `/generalforsamling/#prisblad`, så velkomstbrevet ikke forældes ved takstændringer.
3. **Tekstsøgbar PDF:** Generer altid PDF'en via scriptet, så teksten forbliver fuldt søgbar, med aktive links og uden følsomme personoplysninger.

---

[Tilbage til dokumentarkivet](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
