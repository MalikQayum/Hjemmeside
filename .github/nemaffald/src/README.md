# NemAffald Kildekode - Browserautomatisering med Playwright (`/.github/nemaffald/src/`)

Denne mappe indeholder de 8 modulære Node.js-filer (ES-moduler), der styrer Playwright-automatiseringen mod Københavns Kommunes affaldsportal (`https://nemaffaldsservice.kk.dk/`) for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Komplet moduloversigt (8 filer)

| Fil | Rolle | Ansvarsområde |
|---|---|---|
| `weekly-order.js` | **Hovedcontroller (`--test` / `--scheduled` / `--force-season`)** | Styrer hele ugeforløbet: sæsonkontrol (marts–november), indlæsning af konfiguration, rute-/ordretjek, kladdeoprettelse, readiness-validering og valgfri endelig godkendelse. |
| `browser.js` | **Playwright-browserstyring** | Starter headless Chromium med dansk sprogopsætning (`da-DK`), standard viewport og netværkstimeouts. |
| `inspect-route.js` | **Rute- og datovalg** | Slår ejendommen (`Vigerslevvej 148`) op på NemAffald og finder tilgængelige afhentningsdage og rutedata. |
| `inspect-orders.js` | **Dubletkontrol** | Kontrollerer om der allerede ligger en aktiv eller bestilt haveaffaldsordre for den kommende dato, så dobbeltbestillinger undgås. |
| `inspect-form.js` | **DOM- & formularinspektion** | Analyserer portalens formularfelter, knapper og tekster og muliggør hurtig fejlsøgning ved ændringer i kommunens portal. |
| `draft-order.js` | **Ordrekladde & kontroltjek** | Vælger *Haveaffald - Tømning af materiel*, verificerer beholder (`240 l Havebeholder`), totalpris (`DKK 0,00`) og kurvindhold (`expectedBasketItemCount: 1`), før der må gås videre. |
| `setup-contact.js` | **Kontaktprofil** | Udfylder kontaktpersonens oplysninger fra runtime-filen `contact.json` og sætter nødvendige afkrydsninger. |
| `approve-order.js` | **Endelig godkendelse** | Trykker på `GODKEND` og verificerer kommunens kvitteringssætning (*"Din henvendelse er nu registreret hos Københavns Kommune."*). **Spærret som standard**, medmindre `NEMAFFALD_ENABLE_SUBMISSION === "true"` og `--test` ikke er aktiv. |

---

## Eksekveringsflow fra start til slut

1. **`weekly-order.js`** tjekker sæsonkalenderen (`seasonStartMonth: 3`, `seasonEndMonth: 11`, `reopenMonth: 2`, `reopenDay: 22`). Under vinterpause afsluttes straks uden fejl (`skipped_season_closed`).
2. **`browser.js`** åbner NemAffald i headless Chromium.
3. **`inspect-route.js`** og **`inspect-orders.js`** kontrollerer tømningskalenderen og eventuelle eksisterende ordrer.
4. **`draft-order.js`** + **`setup-contact.js`** bygger ordren og validerer samtlige kontrolpunkter (`expectedEquipment`, `expectedTotal`).
5. **Afslutning:**
   - Ved **`npm run weekly:test`** (eller når `NEMAFFALD_ENABLE_SUBMISSION` ikke er `"true"`): Gemmes test-readiness-state, og browseren lukkes **uden** afsendelse.
   - Ved **`npm run weekly`** med `NEMAFFALD_ENABLE_SUBMISSION="true"`: Kalder **`approve-order.js`** og gemmer kvittering og state i `artifacts/`.

---

## Fejlfinding og test

- Ved fejl gemmer modulerne diagnostiske skærmbilleder og tilstandsrapporter i `.github/nemaffald/artifacts/` (som i GitHub Actions uploades som workflow-artifact).
- Kør altid en tørkørsel lokalt efter kodeændringer:
  ```bash
  cd .github/nemaffald
  npm run weekly:test
  ```

[Tilbage til NemAffald-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../../README.md)
