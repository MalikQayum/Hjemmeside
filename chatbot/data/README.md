# Chatbot Data - Vidensbase og træningsresultater (`/chatbot/data/`)

Denne mappe indeholder de automatisk genererede JSON-datasæt, som browser-chatbotten og træningspipelinen arbejder imod i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

Filerne i mappen må **ikke** redigeres manuelt, da de genopbygges og valideres automatisk af scripts og GitHub Actions.

---

## Filer i mappen

| Fil | Rolle og indhold | Opdateres af |
|---|---|---|
| `knowledge.json` | **Kompileret vidensbase.** Indeholder samtlige udtrukne og segmenterede afsnit fra HTML-sider, `Husorden.pdf` (nummererede punkter med sidetal) og `Vedtægter.pdf` (§§ 1–33 med sidetal). | `scripts/chatbot/build-knowledge.py` |
| `learning-results.json` | **Trænings- og evalueringsrapport.** Indeholder `schema_version`, tidsstempel (`tested_at`), antal genererede/godkendte/afviste spørgsmål, listen `attempted_questions` (alle tidligere afprøvede spørgsmål for at undgå dubletter) samt begrundelser for afviste forslag. | `scripts/chatbot/train-generated-questions.js` |

---

## Datastruktur i `knowledge.json`

Hvert afsnit i `documents`-listen indeholder typisk:
- `id`: Entydigt kilde-ID (fx husordenspunkt, vedtægtsparagraf eller sideafsnit)
- `title`: Overskrift vist som svar- og kildetitel i chatbotten
- `category`: Overordnet kategori (fx `husorden`, `vedtaegter`, `parkering`, `affald`, `kaelderrum`, `noeglebrikker`, `vedligeholdelse`, `udlejning`, `generalforsamling`, `kontakt`)
- `url`: Direkte relativ URL med anker eller PDF-sidetal (fx `/Husorden.pdf#page=2`)
- `section_number` / `page`: Paragraf-, punkt- eller sidenummer
- `text`: Ren udtrukket kildetekst
- `keywords`: Domænespecifikke søgeord (kombineret af regelbaseret berigelse og valgfri Gemini-tagging)

---

## Regenerering, validering og test

Kør altid alle tre trin fra repositoryets rod efter kildeændringer:
```bash
# 1. Genopbyg vidensbasen fra kilderne i knowledge-config.json
python3 scripts/chatbot/build-knowledge.py

# 2. Validér JSON-skema, unikke ID'er, URL'er og centrale emner
python3 scripts/chatbot/validate-knowledge.py

# 3. Kør regressionstest direkte mod frontend-søgemotoren i assets/js/chatbot.js
node scripts/chatbot/test-chatbot.js
```

---

## Sikkerhed og integritet

- Alle datafiler i denne mappe er statiske og offentligt tilgængelige via GitHub Pages (men mappen udelukkes fra søgemaskineindeksering via `Disallow: /chatbot/` i `robots.txt`).
- Indeholder aldrig brugerdata, personnumre eller bestyrelsens interne adgangsnøgler.

[Tilbage til chatbot-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
