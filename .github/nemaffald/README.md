# NemAffald - Automatiseret bestilling af haveaffald (`/.github/nemaffald/`)

Dette selvstændige delprojekt varetager automatiseret, rute-drevet bestilling af **Haveaffald - Tømning af materiel (240 l Havebeholder)** via Københavns Kommunes affaldsportal (`https://nemaffaldsservice.kk.dk/`) for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148** (`Vigerslevvej 148`).

Modulet har sin egen `package.json` (`playwright ^1.56.1`), konfiguration, Playwright-kildekode og PowerShell-værktøjer.

---

## Formål og forløb

1. Kontrollerer først, om Københavns Kommunes årlige havesæson er åben (marts–november, genåbner ca. `22/2`).
2. Slår ejendommen (`Vigerslevvej 148`) op på NemAffald og inspicerer tømningsrute og eksisterende åbne ordrer for at undgå dobbeltbestilling.
3. Tilføjer haveaffald (`240 l Havebeholder`, `DKK 0,00`) til kurven og udfylder bestyrelsens kontaktprofil fra runtime-konfigurationen.
4. Validerer hele bestillingsruten sikkert i testtilstand – eller godkender ordren endeligt, hvis begge sikkerhedslåse er aktiveret.

---

## Mappestruktur

| Undermappe / Fil | Formål og indhold |
|---|---|
| [`src/`](src/README.md) | **Playwright-kildekode (8 moduler):** `weekly-order.js`, `draft-order.js`, `approve-order.js`, `setup-contact.js`, `inspect-form.js`, `inspect-orders.js`, `inspect-route.js`, `browser.js`. |
| [`scripts/`](scripts/README.md) | **Drifts- og opsætningsscripts:** `prepare-github-config.js`, `install-weekly-task.ps1`, `remove-weekly-task.ps1`. |
| [`config/`](config/README.md) | **Konfigurationsfiler:** `settings.example.json` (lokal skabelon) og `settings.github.json` (GitHub Actions-produktion). |
| `package.json` & `package-lock.json` | Afhængigheder (`playwright`) samt npm-scripts (`weekly:test`, `weekly`, `draft`, `approve`, `inspect`, `inspect-route`, `inspect-orders`, `setup-contact`). |
| `.gitignore` | Sikrer, at `node_modules/`, runtime-filer (`settings.json`, `contact.json`) samt log-/fejlartefakter ikke committes. |
| `NemAffald-Windows-v0.7.4-da.zip` & `NemAffald-GitHub-Actions-v0.8.1-da.zip` | Pakkede distributionsudgaver til lokal Windows-drift og GitHub Actions. |

---

## Sikkerhedsmodel og beskyttelse mod fejlbestillinger

1. **Testtilstand (Standard / Dry-run):**
   - `npm run weekly:test` (`node src/weekly-order.js --test`) gennemløber hele portal-flowet, kontrollerer rute/kurv og skriver en readiness-rapport uden at trykke `GODKEND`.
2. **Produktionstilstand (`npm run weekly` / GitHub Actions):**
   - En reel bindende ordre afsendes **kun**, hvis miljøvariablen/repository-variablen `NEMAFFALD_ENABLE_SUBMISSION` er sat eksplicit til `"true"`.
3. **Havesæson og vinterpause (marts–november):**
   - Workflowet `.github/workflows/nemaffald-weekly.yml` kører hver fredag kl. `04:00` (`Europe/Copenhagen`) og kontrollerer sæsonvinduet i `config/settings.github.json`.
   - Under vinterpause afsluttes kørslen straks og sikkert uden fejl. Tvungen kørsel i pausen kan aktiveres med `--force-season` lokalt eller `force_season: true` i GitHub Actions.

---

## Tilgængelige npm-scripts (`package.json`)

| Kommando | Script | Formål |
|---|---|---|
| `npm run weekly:test` | `node src/weekly-order.js --test` | Fuld ugentlig testkørsel uden bindende afsendelse. |
| `npm run weekly` | `node src/weekly-order.js --scheduled` | Planlagt kørsel (kræver `NEMAFFALD_ENABLE_SUBMISSION="true"` for godkendelse). |
| `npm run inspect` | `node src/inspect-form.js` | Inspicerer portalens formularfelter. |
| `npm run inspect-route` | `node src/inspect-route.js` | Kontrollerer kommunens tømningsrute og datoer for ejendommen. |
| `npm run inspect-orders` | `node src/inspect-orders.js` | Kontrollerer eksisterende aktive bestillinger. |
| `npm run draft` / `prepare-order` | `node src/draft-order.js` | Opretter bestillingskladde på portalen. |
| `npm run approve` | `node src/approve-order.js` | Udfører afsluttende godkendelse (hvis aktiveret). |
| `npm run setup-contact` | `node src/setup-contact.js` | Hjælper til lokal opsætning af kontaktprofil. |

---

## Lokal installation og test

```bash
cd .github/nemaffald
npm ci
npx playwright install --with-deps chromium
npm run weekly:test
```

[Tilbage til GitHub-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
