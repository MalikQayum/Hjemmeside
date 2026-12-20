# GitHub Actions Workflows (`/.github/workflows/`)

Denne mappe indeholder de 4 aktive GitHub Actions-workflows til automatisk vedligeholdelse, datavalidering og drift for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

*(Workflows til opdatering af parkering, prisblad, kælderrum, depotrum og produktionens chatbot-aktivering ligger i det separate data-repository `Vigerslev-Skyttegard/bestyrelsen`.)*

---

## Oversigt over de 4 aktive workflows

| Workflow-fil | Tidsplan / Udløser | Miljø | Secrets / Variabler | Formål |
|---|---|---|---|---|
| `update-chatbot-knowledge.yml` | Push til godkendte kilder på `main`, søndage kl. `05:20 UTC`, samt manuel (`workflow_dispatch`). | Python 3.12 + Node 22 + Poppler/Tesseract | `GEMINI_API_KEY` *(valgfri)* | Bygger `chatbot/data/knowledge.json`, validerer skema og tester søgemotoren; committer opdateringer hvis ændret. |
| `train-chatbot.yml` | Dagligt kl. `06:15 UTC`, push til `knowledge.json`/træningsscripts samt manuel (`workflow_dispatch`). | Python 3.12 + Node 22 | `GEMINI_API_KEY` *(valgfri)* | Genererer nye danske hverdagsspørgsmål (`question_batch_size`, standard 50), tester dem mod `chatbot.js` og gemmer beståede regler i `response-rules.json`. |
| `update-geojson.yml` | Den 1. i hver måned kl. `06:15 UTC` samt manuel (`workflow_dispatch`). | Python 3.12 | Ingen | Fletter manuelle kortpunkter med friske OpenStreetMap Overpass-opslag og opdaterer `assets/data/ejerforeningen-omraadekort.geojson`. |
| `nemaffald-weekly.yml` | Hver fredag kl. `04:00` (`Europe/Copenhagen`) samt manuel (`workflow_dispatch` med `mode` og `force_season`). | Node 24 + Playwright Chromium | `NEMAFFALD_CONTACT_JSON`, `NEMAFFALD_ENABLE_SUBMISSION` | Tjekker sæsonvindue (marts–november), kører ugentlig test/draft eller bindende bestilling af haveaffald på NemAffald-portalen og gemmer run-state som artifact. |

---

## Detaljeret gennemgang

### 1. `update-chatbot-knowledge.yml` (*Opdater chatbotens vidensdatabase*)
- **Stifiltrering på `main`:** Kører automatisk ved ændringer i `index.html`, `sidebar.html`, de 9 offentlige undersider (`affald-storskrald/**`, `generalforsamling/**`, `husorden-vedtaegter/**`, `kaelderrum/**`, `kontakt/**`, `noegler/**`, `parkering/**`, `udlejning/**`, `vedligeholdelse/**`), `Husorden.pdf`, `Vedtægter.docx`, `chatbot/config/**`, `scripts/chatbot/**` eller selve workflow-filen.
- **Trin:**
  1. Installerer `poppler-utils`, `tesseract-ocr`, `tesseract-ocr-dan` samt Python-pakkerne `pypdf` og `python-docx`.
  2. Kører `python scripts/chatbot/build-knowledge.py` (med `GEMINI_MODEL: gemini-4-hydrogen`, falder sikkert tilbage uden API-nøgle).
  3. Kører `python scripts/chatbot/validate-knowledge.py` og `node scripts/chatbot/test-chatbot.js`.
  4. Committer kun `chatbot/data/knowledge.json` og `chatbot/config/response-rules.json`, hvis der er faktiske ændringer.

### 2. `train-chatbot.yml` (*Træn chatbot med nye spørgsmål*)
- **Trin:**
  1. Kører indledende kontrol (`validate-knowledge.py` og `test-chatbot.js`).
  2. Genererer kandidatspørgsmål med `scripts/chatbot/generate-questions.py` (`GEMINI_MODEL: gemini-4-hydrogen` → fallback `gemini-3.1-flash-lite` → lokal Python-generator).
  3. Evaluerer hvert spørgsmål via `scripts/chatbot/train-generated-questions.js` (godkendes kun ved korrekt kildematch og svar ≤ 120 ord).
  4. Genvaliderer og committer ændringer til `chatbot/config/response-rules.json` og `chatbot/data/learning-results.json`.

### 3. `update-geojson.yml` (*Opdater områdekortets GeoJSON*)
- Kører `python scripts/update-geojson.py` og committer `assets/data/ejerforeningen-omraadekort.geojson` til `main`, hvis filen er ændret.

### 4. `nemaffald-weekly.yml` (*NemAffald weekly Haveaffald*)
- **Sæsonpause-kontrol:** Læser `seasonStartMonth` (`3`), `seasonEndMonth` (`11`), `reopenMonth` (`2`) og `reopenDay` (`22`) fra `.github/nemaffald/config/settings.github.json`. Hvis sæsonen er lukket (og `force_season` ikke er `true`), udskrives en statusnotits i GitHub Step Summary, og jobbet afsluttes grønt uden browserkørsel.
- **Kørsel i sæson:** Installerer Playwright Chromium, gendanner tidligere ikke-følsom workflow-tilstand fra artifact (`gh run download`), forbereder runtime-konfiguration via `prepare-github-config.js` og kører enten testtilstand (`weekly:test`) eller produktion (`weekly` – kun ved `NEMAFFALD_ENABLE_SUBMISSION == "true"`).
- **Artifacts:** Gemmer ikke-følsomme kørelogfiler/readiness-tilstand til næste uges kørsel (og fejldiagnostik ved fejl).

> **Arkiveret workflow:** `sync-onedrive-to-github.yml` er flyttet til [`../archive/nyheder/`](../archive/nyheder/README.md).

---

[Tilbage til GitHub-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
