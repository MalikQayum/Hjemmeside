# GitHub - Automatisering, CI/CD og driftsmiljø (`/.github/`)

Denne mappe indeholder samtlige GitHub Actions-workflows, hjælpedokumentation, det selvstændige NemAffald-bestillingsmodul samt arkivet for den tidligere nyhedsløsning for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

Indholdet her afvikles i GitHub Actions eller lokalt/på server og publiceres ikke som en synlig del af hjemmesidens navigation.

---

## Mappestruktur

| Undermappe | Formål og indhold | Primære teknologier |
|---|---|---|
| [`workflows/`](workflows/README.md) | **4 aktive GitHub Actions-workflows:** Opbygning af chatbot-viden (`update-chatbot-knowledge.yml`), daglig spørgsmålstræning (`train-chatbot.yml`), månedlig GeoJSON-kortopdatering (`update-geojson.yml`) samt ugentlig haveaffaldsbestilling (`nemaffald-weekly.yml`). | GitHub Actions YAML (Ubuntu Latest), Python 3.12, Node.js 22/24. |
| [`nemaffald/`](nemaffald/README.md) | **Selvstændigt NemAffald-modul:** Egen `package.json`, Playwright-browserautomatisering, sæsonkontrol og PowerShell-opgaveværktøjer mod Københavns Kommunes affaldsportal. | Node.js 24, Playwright (`^1.56.1`), PowerShell. |
| [`scripts/`](scripts/README.md) | **Workflow-hjælpescripts:** Mappe til støttescripts (det tidligere OneDrive-synkroniseringsscript ligger nu arkiveret i `archive/nyheder/`). | Node.js (ES-moduler). |
| [`archive/nyheder/`](archive/nyheder/README.md) | **Arkiveret nyhedsløsning:** Komplet sikkerhedskopi af den tidligere `nyhed/`-side, `Nyhedsbrev.docx`, DOCX-viser og OneDrive-synkronisering. | HTML, CSS, JS (`JSZip`/`docx-preview`), GitHub Actions YAML. |

---

## Sikkerhedspolitik for secrets og variabler

Automatiseringerne kommunikerer med eksterne tjenester (Google Gemini API, OpenStreetMap Overpass API og Københavns Kommunes NemAffald-portal). Følgende sikkerhedsregler gælder ubetinget:

1. **Ingen følsomme nøgler eller persondata i versionsstyring:**
   - Adgangskoder, API-nøgler, kontakttelefonnumre og private e-mails må aldrig lægges ind i scripts, JSON-filer eller YAML-workflows.
2. **Repository Secrets (`Settings → Secrets and variables → Actions → Secrets`):**
   - `GEMINI_API_KEY` *(valgfri)*: Bruges i `update-chatbot-knowledge.yml` (søgeordsberigelse) og `train-chatbot.yml` (spørgsmålsgenerering). Mangler nøglen, falder begge workflows sikkert tilbage uden fejl.
   - `NEMAFFALD_CONTACT_JSON` *(påkrævet ved live NemAffald)*: Indeholder kontaktprofilens navn, telefonnummer og e-mailadresse til kommunens bestillingsbekræftelser.
   - `ONEDRIVE_EMAIL` & `ONEDRIVE_PASSWORD` *(kun ved genaktivering af arkiveret nyhedssynkronisering)*.
3. **Repository Variables (`Settings → Secrets and variables → Actions → Variables`):**
   - `NEMAFFALD_ENABLE_SUBMISSION`: Sikkerhedsafbryder for bindende affaldsbestilling. Medmindre variablen er sat eksplicit til `"true"`, stopper `nemaffald-weekly.yml` før den endelige godkendelse.

---

## Samspil med data-repositoryet `Vigerslev-Skyttegard/bestyrelsen`

- Dette repository (`Hjemmeside`) indeholder hjemmesidens statiske kildekode og offentlige aktiver under organisationen [github.com/Vigerslev-Skyttegard](https://github.com/Vigerslev-Skyttegard).
- Løbende driftsdata (prisblad i `generalforsamling/prisblad.json`, parkeringsventeliste i `parkering/data.json`, kælderrum i `kaelderrum/data.json` & `venteliste.json`, depotrum i `depotrum/data.json` samt produktionens chatbot-status i `chatbot/config.json`) bor i det separate repository **`Vigerslev-Skyttegard/bestyrelsen`**, hvor de respektive `update-*.yml`-workflows ligger og opdateres via `/bestyrelsen/`.

---

[Tilbage til repositoryoversigten](../README.md)
