# Chatbot - Konfigurationsfiler og kildestyring (`/chatbot/config/`)

Denne mappe indeholder de tre JSON-konfigurationsfiler, der styrer synlighed, kildeafgrænsning og godkendte hurtigregler for chatbotten i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Filer i mappen

| Fil | Rolle | Opdateres af |
|---|---|---|
| `config.json` | Global aktivering (`"enabled": true/false`) ved lokal kørsel/fallback. | Manuelt eller lokalt admin-API |
| `knowledge-config.json` | Streng allowlist og udelukkelsesliste for `build-knowledge.py`. | Manuelt ved nye sider/dokumenter |
| `response-rules.json` | Automatiske spørgsmålsregler, der mapper konkrete spørgsmål til et verificeret `document_id`. | `train-generated-questions.js` / `build-knowledge.py` |

---

## Detaljeret gennemgang

### 1. `config.json`
```json
{
  "enabled": true
}
```
- Kontrolleres af `assets/js/load-sidebar.js` med `cache: "no-store"` ved lokal afvikling.
- På det offentlige live-site henter `load-sidebar.js` primært `chatbot/config.json` fra `Vigerslev-Skyttegard/bestyrelsen`, så bestyrelsen kan tænde og slukke chatbotten fra `/bestyrelsen/` uden commit til hjemmeside-repoet.

### 2. `knowledge-config.json`
Definerer den præcise kilde-allowlist og udelukkelsesliste, så kun offentligt godkendte, gældende tekster indgår i `knowledge.json`:
```json
{
  "version": 1,
  "description": "Allowlist over offentligt indhold, som må indgå i ejerforeningens chatbot.",
  "include": [
    "index.html",
    "sidebar.html",
    "husorden-vedtaegter/index.html",
    "parkering/index.html",
    "kaelderrum/index.html",
    "noegler/index.html",
    "kontakt/index.html",
    "affald-storskrald/index.html",
    "generalforsamling/index.html",
    "udlejning/index.html",
    "vedligeholdelse/index.html",
    "Husorden.pdf",
    "Vedtægter.docx"
  ],
  "exclude": [
    "Venteliste Parkering.xlsx",
    ".github/",
    "assets/",
    "scripts/",
    "images/",
    "chatbot/data/",
    "README.md"
  ],
  "chunk_chars": 1200,
  "overlap_chars": 160
}
```
- **`include`:** De 10 offentlige sider + `sidebar.html` + de to autoritative dokumentfiler i roden (`Husorden.pdf` og `Vedtægter.docx`). (Bemærk at interne sider som `/bestyrelsen/` og midlertidige formularer som `/kaelderrumsliste/` bevidst **ikke** er medtaget.)
- **`chunk_chars` / `overlap_chars`:** Størrelse og overlap ved segmentering af længere HTML-tekster til søgbare stykker.

### 3. `response-rules.json`
- Indeholder verificerede spørgsmålsformuleringer, der alle peger entydigt på et `document_id` i `../data/knowledge.json`.
- Oprydning sker automatisk i `build-knowledge.py`, hvis et `document_id` ikke længere findes efter en kildeopdatering.
- Nye regler tilføjes udelukkende gennem `scripts/chatbot/train-generated-questions.js`, når søgetesten bekræfter korrekt kilde og svarlængde ≤ 120 ord.

---

## Ved ændring af kilder

Når der tilføjes nye offentlige sider, som chatbotten skal kende til:
1. Tilføj stien til `"include"` i `knowledge-config.json`.
2. Tilføj samme sti under `on.push.paths` i `.github/workflows/update-chatbot-knowledge.yml`.
3. Kør `build-knowledge.py`, `validate-knowledge.py` og `test-chatbot.js`.

[Tilbage til chatbot-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
