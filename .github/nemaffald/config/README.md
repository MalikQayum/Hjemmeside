# NemAffald - Konfiguration og indstillinger (`/.github/nemaffald/config/`)

Denne mappe indeholder skabeloner og driftsparametre for NemAffald-automatiseringen i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Filer i mappen

| Fil | Formål og brug |
|---|---|
| `settings.example.json` | **Lokal skabelon.** Indeholder den komplette konfigurationsstruktur inkl. `submission`-blokken (`"enabled": false`, `"buttonText": "GODKEND"`). Kopiéres til lokal `settings.json` ved drift på Windows-pc. |
| `settings.github.json` | **GitHub Actions-konfiguration.** Indeholder de versionsstyrede, ikke-følsomme produktionsindstillinger, som bruges af `.github/workflows/nemaffald-weekly.yml` og `scripts/prepare-github-config.js`. |

---

## Faktisk konfigurationsskema (`settings.example.json` / `settings.github.json`)

```json
{
  "portalUrl": "https://nemaffaldsservice.kk.dk/",
  "property": {
    "lookupType": "address",
    "lookupValue": "Vigerslevvej 148"
  },
  "order": {
    "expectedHeading": "Haveaffald - Tømning af materiel",
    "expectedSite": "VIGERSLEVVEJ 148",
    "expectedBasketText": "Haveaffald",
    "expectedServiceDescription": "Tømning af materiel",
    "expectedEquipment": "240 l Havebeholder",
    "expectedTotal": "DKK 0,00",
    "message": ""
  },
  "submission": {
    "enabled": false,
    "buttonText": "GODKEND",
    "confirmationPhrase": "Din henvendelse er nu registreret hos Københavns Kommune."
  },
  "weekly": {
    "timezone": "Europe/Copenhagen",
    "scheduleDay": "Friday",
    "scheduleTime": "04:00",
    "dateOffsetDays": 7,
    "message": "",
    "expectedBasketItemCount": 1,
    "skipRequestedDates": [],
    "season": {
      "seasonStartMonth": 3,
      "seasonEndMonth": 11,
      "reopenMonth": 2,
      "reopenDay": 22,
      "notice": "Haveaffald - Bestilling: Det er ikke længere muligt at bestille tømning af haveaffald (etageejendomme). Havesæsonen løber fra marts til november hvert år og åbner normalt igen omkring 22/2."
    }
  }
}
```

### Nøglefelter
- **`portalUrl` & `property`:** Københavns Kommunes portal-URL og opslagsadresse (`Vigerslevvej 148`).
- **`order`:** Strenge forventede tekster på siden (`240 l Havebeholder`, `DKK 0,00`), så scriptet aldrig godkender en utilsigtet betalingsydelse eller forkert beholder.
- **`submission`:** Sikrer standard `enabled: false` lokalt og verificerer bekræftelsesteksten efter klik på `GODKEND`.
- **`weekly.season`:** Kalendervindue (`seasonStartMonth: 3` til `seasonEndMonth: 11`, genåbning `22/2`), som bruges af både GitHub Actions' præ-tjek og `weekly-order.js`.
- **`weekly.skipRequestedDates`:** Liste over eventuelle datoer, hvor ugentlig bestilling skal springes over (fx helligdage).

---

## Håndtering af persondata og runtime-filer

1. **Ingen kontaktoplysninger i Git:** Navn, telefonnummer og e-mailadresse på foreningens affaldsansvarlige må **aldrig** committes i `config/`.
2. **Dynamisk dannelse via `prepare-github-config.js`:** I GitHub Actions injiceres kontaktdata fra GitHub Secret `NEMAFFALD_CONTACT_JSON`, hvorefter runtime-filerne `settings.json` og `contact.json` genereres midlertidigt i `.github/nemaffald/` (ignoreret af `.gitignore`).
3. **Sikkerhedsvariabel:** Live-indsendelse styres af repository-variablen `NEMAFFALD_ENABLE_SUBMISSION` (`"true"`).

[Tilbage til NemAffald-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../../README.md)
