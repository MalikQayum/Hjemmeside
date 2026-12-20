# NemAffald Scripts - Drifts- og installationsværktøjer (`/.github/nemaffald/scripts/`)

Denne mappe indeholder Node.js- og PowerShell-scripts til konfiguration af GitHub Actions-miljøet samt lokal Windows Task Scheduler-opsætning for NemAffald-automatiseringen.

---

## Filer i mappen

| Script | Sprog / Miljø | Formål og brug |
|---|---|---|
| `prepare-github-config.js` | Node.js (GitHub Actions) | Indlæser `settings.github.json` samt GitHub Secret `NEMAFFALD_CONTACT_JSON` og variablen `NEMAFFALD_ENABLE_SUBMISSION`, validerer alle obligatoriske felter og genererer midlertidige runtime-filer (`settings.json` og `contact.json`) uden at lække personoplysninger til loggen. |
| `install-weekly-task.ps1` | PowerShell (Windows) | Registrerer en ugentlig baggrundsopgave (`NemAffald Weekly Order`) i Windows Opgavestyring (Task Scheduler), så bestilling kan afvikles lokalt fra en Windows-pc. |
| `remove-weekly-task.ps1` | PowerShell (Windows) | Stopper og sletter den registrerede opgave i Windows Opgavestyring uden at fjerne selve projektfilerne. |

---

## Detaljeret gennemgang

### 1. `prepare-github-config.js`
- Kaldes automatisk af `.github/workflows/nemaffald-weekly.yml` før bestillingsscriptet startes.
- Validerer at `NEMAFFALD_CONTACT_JSON` er gyldig JSON med udfyldte kontaktfelter, kombinerer dem med `config/settings.github.json` og skriver de `.gitignore`-beskyttede runtime-filer `settings.json` og `contact.json`.
- Logger kun ikke-følsomme statusmeddelelser.

### 2. `install-weekly-task.ps1` (kun lokal Windows-drift)
- Forudsætter, at `npm ci` og mindst en succesfuld testkørsel (`npm run weekly:test`) allerede er gennemført, så en gyldig readiness-tilstand er verificeret.
- Køres i PowerShell fra `.github/nemaffald/`:
  ```powershell
  .\scripts\install-weekly-task.ps1
  ```

### 3. `remove-weekly-task.ps1`
- Afinstallerer den planlagte opgave fra Windows Task Scheduler ved overgang til ren GitHub Actions-drift:
  ```powershell
  .\scripts\remove-weekly-task.ps1
  ```

---

[Tilbage til NemAffald-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../../README.md)
