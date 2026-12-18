# Chatbot - Vidensbaseret informationsassistent (`/chatbot/`)

Hjemmesidens indbyggede informationsassistent hjælper beboere, ejere og besøgende med hurtigt at finde korrekte svar på praktiske spørgsmål ud fra hjemmesidens godkendte sider, **Husorden** og **Vedtægter** – 100 % lokalt i browseren uden eksterne AI-kald under normal brug.

---

## Arkitektur og mappestruktur

| Fil / Mappe | Rolle |
|---|---|
| [`config/`](config/README.md) | Konfiguration: global aktivering (`config.json`), tilladte kilder (`knowledge-config.json`) og verificerede hurtigsvar (`response-rules.json`). |
| [`data/`](data/README.md) | Genererede datafiler: den indekserede vidensbase (`knowledge.json`) samt træningsrapport (`learning-results.json`). |
| `../assets/js/chatbot.js` | Browsergrænseflade, dansk synonym-/emnegenkendelse, søgemotor og prædefinerede chatsvar (`PREDEFINED_ANSWERS` og `TOPICS`). |
| `../assets/css/chatbot.css` | Flydende `"Spørg os"`-knap, chatpanel (`.acb-panel`), emnegenveje og kildevisninger. |
| `../assets/js/load-sidebar.js` | Kontrollerer om chatbotten er aktiveret og indlæser `chatbot.js` på alle offentlige sider. |
| [`../scripts/chatbot/`](../scripts/chatbot/README.md) | Python- og Node.js-pipeline til opbygning, skemavalidering, regressionstest og daglig spørgsmålstræning. |
| `../.github/workflows/update-chatbot-knowledge.yml` | Bygger og verificerer `knowledge.json` automatisk ved ændring af kildedokumenter samt hver søndag. |
| `../.github/workflows/train-chatbot.yml` | Genererer og tester nye danske hverdagsspørgsmål dagligt kl. 06:15 UTC. |

---

## Slå chatbotten til eller fra

Chatbotten styres via en simpel JSON-konfiguration:
```json
{
  "enabled": true
}
```
- **I produktion (GitHub Pages):** `load-sidebar.js` henter først `chatbot/config.json` fra data-repositoryet `Vigerslev-Skyttegard/bestyrelsen`. Bestyrelsen kan skifte mellem aktiveret og deaktiveret direkte under fanen **Chatbot** på `/bestyrelsen/`.
- **Lokalt (`localhost`, `127.0.0.1`, `*.run.app`):** `load-sidebar.js` læser i stedet den lokale `chatbot/config/config.json`.
- **Sikker fallback:** Hvis konfigurationsfilen midlertidigt ikke kan hentes pga. netværksfejl, indlæses chatbotten som standard aktiv.

---

## Sådan besvares beboerspørgsmål

1. **Prædefinerede hilsner & generelle svar:** Spørgsmål om selve chatbotten besvares via `PREDEFINED_ANSWERS` i `assets/js/chatbot.js`.
2. **Godkendte svarregler (`response-rules.json`):** Præcist testede formuleringer matcher direkte mod et verificeret `document_id` i `knowledge.json`.
3. **Kildebaseret søgning i `knowledge.json`:**
   - Vidensbasen indeholder opdelte afsnit fra HTML-sider samt hvert nummereret punkt i `Husorden.pdf` og hver paragraf (§§ 1–33) i `Vedtægter.pdf` med sidetal og URL-anker.
   - Danske synonymer og emnegenkendelse hjælper søgningen på tværs af alle emner (et valgt emne i startmenuen viser blot forslag og begrænser aldrig efterfølgende søgning).
   - **Streng regel mod opdigtede svar:** Chatbotten må kun gengive og linke til faktiske kilder. Hvis intet afsnit opnår tilstrækkelig relevans, oplyses brugeren ærligt herom og henvises til bestyrelsen.

---

## Automatisk opbygning og spørgsmålstræning

- **Byggeworkflow (`update-chatbot-knowledge.yml`):** Udløses ved push til godkendte kilder på `main`, hver søndag kl. 05:20 UTC og manuelt. Bruger `pypdf`, `python-docx`, `poppler-utils` og dansk Tesseract OCR samt valgfri Gemini-berigelse af søgeord (`GEMINI_API_KEY`).
- **Træningsworkflow (`train-chatbot.yml`):** Kører dagligt kl. 06:15 UTC (`workflow_dispatch` tillader styring af `question_batch_size`). Bruger `gemini-4-hydrogen` (med fallback til `gemini-3.1-flash-lite` og lokal Python-generator) til at foreslå spørgsmål, som kun optages i `response-rules.json`, hvis `train-generated-questions.js` bekræfter korrekt kildematch og svarlængde ≤ 120 ord.
- **Lokal regressionstest:**
  ```bash
  python3 scripts/chatbot/validate-knowledge.py
  node scripts/chatbot/test-chatbot.js
  ```

---

[Tilbage til repositoryoversigten](../README.md)
