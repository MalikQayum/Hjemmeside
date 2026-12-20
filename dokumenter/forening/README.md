# Foreningsdokumenter - Historisk vedtægts- og aftalearkiv (`/dokumenter/forening/`)

Denne mappe indeholder historiske vedtægtsdokumenter og vaskeriforeningens vedtægter med tilknytning til **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Filer i mappen

| Fil | Format | Beskrivelse, oprindelse og brug |
|---|---|---|
| `fiva-vedtaegter-2012.doc` | Microsoft Word (`.doc`) | **Vedtægter fra 2012 for Andelsvaskeriforeningen FIVA**, som driver det selvstændige fællesvaskeri i kælderen under Skyttegårdvej 9. Downloades direkte fra FIVA-kontaktkortet på `/kontakt/#fiva`. |
| `Vedtægter.pdf` | PDF-dokument | **Arkiveret tidligere PDF-udgave af ejerforeningens vedtægter.** Flyttet hertil efter skiftet til DOCX i repositoryets rod (`/Vedtægter.docx`). Bevares udelukkende til arkiv- og sammenligningsformål. |
| `Vedtægter for Ejerforeningen Skyttegårdvej 1-11 og Vigerslevvej 144-148.docx` | Microsoft Word (`.docx`) | **Arkiv-/originalnavngivet kopi** af den gældende vedtægtsfil (identisk med `/Vedtægter.docx` i roden). |
| `ny-vedtaegter.pdf` | PDF-dokument | **Arkiveret historisk udkast / tidligere vedtægtsversion** for ejerforeningen. Bevares udelukkende til dokumentations- og sammenligningsformål. |

---

## Vigtig skelnen: Gældende vedtægter vs. arkiverede filer

- **Ejerforeningens gældende officielle vedtægter:**
  Ligger direkte i repositoryets rod under `/Vedtægter.docx` og vises på `/husorden-vedtaegter/` via `docx-viewer.js` (`JSZip` + `docx-preview`) samt danner grundlag for chatbottens paragrafhenvisninger (§§ 1–33).
- **Filer i denne mappe:**
  `Vedtægter.pdf`, `ny-vedtaegter.pdf` og kopien i denne mappe må **aldrig** linkes eller præsenteres som gældende vedtægter (mappen `dokumenter/forening/` holdes også ude af chatbottens kildeallowlist i `chatbot/config/knowledge-config.json`).

---

## Retningslinjer for arkivering

1. **Bevar historik med datering:** Gamle eller erstattede foreningsdokumenter bør arkiveres med årstal i filnavnet (fx `vedtaegter-[aar].pdf`) frem for at blive overskrevet.
2. **Ingen fortrolige personoplysninger:** Offentlige dokumenter må ikke indeholde personnumre, private telefonnumre eller sagsakter om enkeltpersoner.
3. **Langtidsholdbart format:** Nye arkivdokumenter bør gemmes som tekstsøgbar PDF (gerne PDF/A).

---

[Tilbage til dokumentarkivet](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
