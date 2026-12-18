# Chatbot Scripts - Bygge-, validerings- og træningspipeline (`/scripts/chatbot/`)

Denne mappe indeholder alle Python- og Node.js-scripts, der opbygger, validerer, træner og regressionstester den browserbaserede chatbot for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Komplet moduloversigt (5 scripts)

| Script | Runtime | Afhængigheder | Funktion og ansvarsområde |
|---|---|---|---|
| `build-knowledge.py` | Python 3.12 | `pypdf`, `python-docx`, valgfri `poppler-utils`/`tesseract-ocr` | Læser allowlisten i `chatbot/config/knowledge-config.json`. Parser HTML-sider (fjerner navigation/støj), opdeler `Husorden.pdf` pr. nummereret punkt og `Vedtægter.pdf` pr. paragraf (§§ 1–33) med eksakt PDF-sidetal, beriger med synonymer (og valgfri Gemini-nøgleord ved `GEMINI_API_KEY`) og skriver `chatbot/data/knowledge.json`. Rydder også op i forældede regler i `response-rules.json`. |
| `validate-knowledge.py` | Python 3.12 | Python standardbibliotek | Kontrollerer skema og dataintegritet i både `chatbot/data/knowledge.json` og `chatbot/config/response-rules.json`: entydige ID'er, gyldige URL'er, minimumstekst, paragrafstruktur samt obligatoriske stikprøver for husdyr, nattero og parkering. |
| `test-chatbot.js` | Node.js 22 | Node standardbibliotek (`fs`, `vm`, `path`, `assert`) | Indlæser `assets/js/chatbot.js` i en sandboxet kontekst og verificerer hele søgemotoren mod forventede resultater: bl.a. standardaktivering i `config.json`, emneknapper, prædefinerede svar samt præcise kildeopslag for hund, nattero, parkering, venteliste, uretmæssig parkering, haveaffald, vedtægter, nøglebrikker, generalforsamling, udlejning, forgreninger, vandskade og forsikring. |
| `generate-questions.py` | Python 3.12 | Python standardbibliotek + valgfri `GEMINI_API_KEY` | Genererer op til `QUESTION_BATCH_SIZE` (standard 50) nye naturlige danske hverdagsspørgsmål ud fra `knowledge.json`, samtidig med at allerede testede spørgsmål i `learning-results.json` filtreres fra. Bruger `gemini-4-hydrogen` med automatisk fallback til `gemini-3.1-flash-lite` og lokal regelbaseret Python-generator ved manglende nøgle eller kvotegrænse. |
| `train-generated-questions.js` | Node.js 22 | Node standardbibliotek | Tester de genererede kandidatspørgsmål direkte mod frontend-algoritmen i `chatbot.js`. Kun spørgsmål, hvor topresultatet rammer det tiltænkte `document_id` (eller samme kategori/sektion), har gyldig URL og producerer et svar på højst **120 ord**, optages i `chatbot/config/response-rules.json`. Alle resultater logges i `chatbot/data/learning-results.json`. |

---

## Lokal afvikling af hele pipelinen

Kør følgende kommandoer fra repositoryets rodmappe:

```bash
# 1. Installer Python-pakker til dokumentudtrækning
python3 -m pip install pypdf python-docx

# 2. Genopbyg vidensbasen
python3 scripts/chatbot/build-knowledge.py

# 3. Validér datastruktur og regler
python3 scripts/chatbot/validate-knowledge.py

# 4. Kør fuld test mod browser-chatbotten
node scripts/chatbot/test-chatbot.js
```

### Lokal afprøvning af spørgsmålstræning (uden API-nøgle via lokal fallback):
```bash
python3 scripts/chatbot/generate-questions.py
node scripts/chatbot/train-generated-questions.js
python3 scripts/chatbot/validate-knowledge.py && node scripts/chatbot/test-chatbot.js
```

---

## Sikkerheds- og kvalitetsgarantier

1. **Ingen hallucinerede foreningsregler:** Hverken Gemini eller den lokale generator må skrive svarindhold – alle svar i chatbotten stammer ordret fra `knowledge.json`.
2. **Streng URL- og kildestyring:** Hvert punkt i `response-rules.json` er kun et spørgsmåls-opslag, der peger på et eksisterende, verificeret dokument-ID.
3. **Automatisk CI/CD-beskyttelse:** GitHub Actions committer aldrig opdateringer fra `update-chatbot-knowledge.yml` eller `train-chatbot.yml`, medmindre både `validate-knowledge.py` og `test-chatbot.js` består uden fejl.

[Tilbage til scripts-oversigten](../README.md) · [Tilbage til chatbot-oversigten](../../chatbot/README.md) · [Tilbage til repositoryoversigten](../../README.md)
