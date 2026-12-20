# Kontakt (`/kontakt/`)

Denne mappe indeholder `index.html`, den centrale kontaktside for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

Siden samler alle opdaterede kontaktoplysninger til bestyrelsen og ejendommens faste samarbejdspartnere samt direkte genveje til foreningens digitale portaler og administrationssystemer.

---

## Sidens struktur

Siden er opbygget i to hovedsektioner med et ensartet responsivt kortgitter (`.contact-grid`):

### 1. Faste samarbejdspartnere (9 kort)

| Anker-ID | Aktør | Rolle & ansvar | Primære kontakthandlinger |
|---|---|---|---|
| `#bestyrelsen` | **Bestyrelsen** | Overordnet drift, husorden, vedtægter, generalforsamling, kælderrum og parkering | E-mail (`bestyrelsen@skyttegaardvej.dk`) |
| `#deas` | **DEAS A/S** | Ejendomsadministration, fællesudgifter, regnskab, ejerskifte og forsikringssager | E-mail (`Kundeteam1@deas.dk` / `SANW@deas.dk`), tlf. `70 30 20 20`, DEAS Selvbetjening (anmeld skade) |
| `#protector` | **Protector Forsikring** | Ejendommens bygningsforsikring | Vejledning til skadeanmeldelse, hjemmeside |
| `#ista` | **ISTA Danmark A/S** | Vand- og varmemålere samt forbrugsregnskaber | E-mail (`ista@ista.dk`), tlf. `77 32 33 34`, **Vejledning til login** (`/ista-login/`) |
| `#hofor` | **HOFOR** | Fjernvarme og vandforsyning i København | E-mail (`kundeservice@hofor.dk`), tlf. `33 95 33 95`, **Vejledning til login** (`/hofor-login/`) |
| `#fld` | **Finn L. & Davidsen A/S** | Autoriseret VVS, el-arbejde, stigerørslukning og døgnvagt | E-mail (`salg@fld.dk`), tlf. `70 12 20 20` |
| `#fiva` | **Andelsvaskeriforeningen FIVA** | Selvstændig andelsvaskeriforening i kælderen under Skyttegårdvej 9 | E-mail (`vaskeri@skyttegaardvej.dk`), download af vedtægter (`dokumenter/forening/fiva-vedtaegter-2012.doc`) |
| `#hebsoe` | **Hebsoe Rengøring** | Trappevask, renholdelse af fællesarealer og have-/gårdarbejde (kontakt sker kun via bestyrelsen) | Informationskort |
| `#dinparkering` | **DinParkering** | Parkeringskontrol og håndtering af uretmæssig parkering på foreningens pladser | Døgnvagt tlf. `70 20 89 70` |

### 2. Digitale platforme (`#platforme`, 9 kort)

| Anker-ID | Platform | Målgruppe & formål |
|---|---|---|
| `#phm-digital` | **PHM Digital** | Digital ejendomsportal fra PHM Group / DEAS med dokumenter, meddelelser og opkrævninger |
| `#deas-onlineadgang` | **DEAS Onlineadgang** | Beboerlogin hos DEAS til ejendomsdokumenter, forbrugsdata og opkrævninger |
| `#dandomain` | **DanDomain** | Samlet genvej til Kundecenter og Webmail for `skyttegaardvej.dk` |
| `#github` | **GitHub** | Login og direkte link til foreningens organisation [github.com/Vigerslev-Skyttegard](https://github.com/Vigerslev-Skyttegard) |
| `#bestyrelsen-login` | **Bestyrelsens administration** | Direkte link til den interne administrationsportal på `/bestyrelsen/` |
| `#dinparkering-login` | **DinParkering** | Administrationsportal til digitale parkeringstilladelser og parkeringskontrol |
| `#onedrive-login` | **Microsoft OneDrive** | Adgang til foreningens delte dokumenter og bestyrelsesarkiv |
| `#ttlock-login` | **TTLock Webportal** | Administration af ejendommens elektroniske adgangssystem, nøglebrikker og nøglekort (`lock2.ttlock.com`) |
| `#tapo-login` | **TP-Link Tapo** | Vejledning og adgang til foreningens overvågningskameraer i udvalgte fællesrum |

---

## Responsivt layout og CSS-arkitektur (`assets/css/kontakt.css`)

- **3×3-kortgitter (`.contact-grid`):**
  - **Desktop (> 980px):** 3 kolonner (`repeat(3, minmax(0, 1fr))`), som giver to symmetriske 3×3-gitre.
  - **Tablet (641px–980px):** 2 kolonner (`repeat(2, minmax(0, 1fr))`).
  - **Mobil (≤ 640px):** 1 kolonne (`1fr`) med tilpasset indre afstand (`1.25em`).
- **Overløbsbeskyttelse:** Kort og indhold (`.contact-card`) benytter `min-width: 0`, `max-width: 100%` og `overflow-wrap: anywhere` for e-mails og lange URL'er, så layoutet aldrig brydes på smalle telefoner.
- **Ankermarkering (`:target`):** Når en besøgende følger et direkte ankerlink som `/kontakt/#fld` eller `/kontakt/#deas`, fremhæves det valgte kort automatisk med animationen `cardTargetPulse`.

---

## Retningslinjer ved opdatering

1. **Bevar eksisterende anker-ID'er:** Både `/vedligeholdelse/`, `/affald-storskrald/`, `/generalforsamling/`, `/parkering/` og chatbottens `knowledge.json` linker direkte til `#id`-ankre her på siden.
2. **Verificer eksterne links:** Kontroller altid telefonnumre, e-mailadresser og portal-URL'er ved leverandørskifte.
3. **Chatbot-opdatering:** Ændringer på `kontakt/index.html` udløser automatisk opdatering af chatbottens vidensdatabase via `.github/workflows/update-chatbot-knowledge.yml`.

---

## Tilhørende filer

- `index.html`: Sidens HTML-struktur og alle 18 kontakt-/platformskort.
- `../assets/css/kontakt.css`: Specialstyling for gitteret, kortene og `:target`-animation.
- `../assets/css/main.css`: Overordnet stylesheet og knapstilarter.
- `../assets/js/load-sidebar.js`: Fælles navigation og chatbot.
- `../dokumenter/forening/fiva-vedtaegter-2012.doc`: FIVA-vedtægter linket fra `#fiva`.

[Tilbage til repositoryoversigten](../README.md)
