# Generalforsamlingsdokumenter (`/dokumenter/generalforsamling/`)

Denne mappe udgør det centrale dokumentarkiv for generalforsamlingerne i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**. Alle dokumenter stilles offentligt til rådighed på hjemmesidens generalforsamlingsside (`/generalforsamling/`).

---

## Mappestruktur

| Undermappe / Fil | Format | Antal / Indhold |
|---|---|---|
| [`referater/`](referater/README.md) | PDF | 7 referater fra ordinære generalforsamlinger (`YYYY-gf-referat.pdf`) og ekstraordinære generalforsamlinger (`YYYY-xgf-referat.pdf`) for perioden 2022–2026. |
| [`regnskab/`](regnskab/README.md) | PDF | 31 reviderede årsregnskaber fra 1996/1997 til 2027 udarbejdet sammen med DEAS A/S og statsautoriseret revisor. |
| `prisblad-2026.pdf` | PDF | **Historisk prisblad for 2026.** Underskrevet/fastfrosset PDF-udgave af gebyrer og takster vedtaget for 2026. |

---

## Aktuelle takster vs. historisk PDF

- **Live prisblad på hjemmesiden:** Tabellen under `/generalforsamling/#prisblad` samt priserne på `/noegler/`, `/parkering/`, `/kaelderrum/`, `/vedligeholdelse/`, `/affald-storskrald/` og `/udlejning/` hentes **ikke** fra `prisblad-2026.pdf`, men dynamisk fra `generalforsamling/prisblad.json` i data-repositoryet `Vigerslev-Skyttegard/bestyrelsen`.
- **Automatisk årlig indeksregulering:** Kælderrumslejen (`price-008`) justeres automatisk af `assets/js/cellar-pricing.js` ud fra basisår og procentstigning gemt i `prisblad.json`.
- **Rolle for `prisblad-2026.pdf`:** Fungerer som fastfrosset dokumentarisk bilag for 2026-taksterne.

---

## Arbejdsgang efter en generalforsamling

1. **Upload årsregnskab:** Gem det godkendte og reviderede regnskab som `regnskab/[ÅR]-regnskab.pdf`.
2. **Upload referat:** Gem det underskrevne referat fra dirigent og referent som `referater/[ÅR]-gf-referat.pdf` (eller `[ÅR]-xgf-referat.pdf` ved ekstraordinær generalforsamling).
3. **Opdatér `/generalforsamling/index.html`:** Opdatér fremhævede links under `#referat` og `#regnskab`, og flyt det foregående års dokumenter ind i arkivlisterne (`<details class="archive-details">`).
4. **Opdatér priser:** Hvis generalforsamlingen har vedtaget nye gebyrsatser, opdateres de under fanen **Prisblad** på `/bestyrelsen/`.

---

[Tilbage til dokumentarkivet](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
