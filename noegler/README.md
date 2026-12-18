# Nøglekort og nøglebrikker (`/noegler/`)

Denne mappe indeholder `index.html`, vejlednings- og bestillingssiden for elektroniske nøglebrikker og nøglekort til ejendommens adgangskontrol i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Sidens emner og funktioner

### 1. Det elektroniske adgangssystem
- Adgang til alle opgangsdøre, cykelkældre, kældergange, vaskeri og skralderum sker med programmerede elektroniske nøglebrikker eller nøglekort (administreret af bestyrelsen via TTLock).
- Hver brik og hvert kort har et unikt serienummer, så tabte enheder kan spærres enkeltvis uden udskiftning af fysiske cylindre.
- På ejendommens dørtelefoner vises af hensyn til beboernes privatliv kun lejlighedens adresse og ikke navne.

### 2. Bestilling, prisberegning og betaling
- **Berettigelse:** Nye eller ekstra nøglebrikker/nøglekort kan bestilles af ejerlejlighedens ejer eller registrerede beboer.
- **Dynamisk enhedspris (`price-001`):** Stykprisen indlæses direkte fra `Vigerslev-Skyttegard/bestyrelsen/generalforsamling/prisblad.json` via `assets/js/public-price-bindings.js` (`data-price-id="price-001"` og `data-price-unit-id="price-001"`).
- **Live prisberegning:** `assets/js/contact-form.js` multiplicerer det valgte antal nøglebrikker (0–10 stk.) + antal nøglekort (0–10 stk.) med enhedsprisen og opdaterer totalbeløbet (`.js-total-price`) og prisopdelingen (`.js-price-breakdown`) øjeblikkeligt.
- **Opkrævning & udlevering:** Beløbet opkræves via DEAS sammen med fællesudgifterne. Bestilling kræver obligatorisk afkrydsning af samtykke (`postkasse_godkendelse`) til, at bestyrelsen må lægge de programmerede brikker/kort i beboerens postkasse.

### 3. Mistede eller defekte nøglebrikker
- **Mistet brik (akut spærring):** Beboeren skal hurtigst muligt indsende henvendelse med brikkens nummer eller beskrivelse, så bestyrelsen kan spærre den i adgangskontrollen.
- **Defekt brik:** Nøglebrikker/kort, der ikke længere registreres ved dørlæserne, kan meldes defekte til bestyrelsen med henblik på fejlfinding eller ombytning.

---

## Formularens dynamiske felter (`assets/js/contact-form.js`)

Formularen tilpasser sig brugerens valg i feltet `type`:
- **`Bestilling`:** Viser `.js-order-fields` (dropdowns til `antal_brikker` og `antal_kort`, live prisboks og samtykkeafkrydsning) og skjuler fritekstfeltet. Validerer at mindst 1 enhed er valgt.
- **`Mistet brik`, `Defekt brik` eller `Spørgsmål`:** Skjuler bestillings- og prisberegningsfelterne og viser i stedet `.js-message-field` (`besked`) til beskrivelse eller serienummer.
- Ved indsendelse dannes en præcist formateret e-mail via `mailto:` til `bestyrelsen@skyttegaardvej.dk` med emnepræfikset `Nøglebrikker`, og beboeren får straks statusfeedback i `.info-contact-status`.

---

## Tilhørende filer

- `index.html`: Sidens HTML-indhold, vejledning og bestillingsformular.
- `../assets/css/contact-form.css`: Styling for 2-kolonnelayout, prisboks (`.info-contact-price-box`) og statusbeskeder.
- `../assets/css/main.css`: Overordnet sidestyling.
- `../assets/js/cellar-pricing.js`: Fælles valuta- og talformatering (`EfoCellarPricing`).
- `../assets/js/public-price-bindings.js`: Binder enhedsprisen (`price-001`) til både tekst og formularens `data-unit-price`-attribut.
- `../assets/js/contact-form.js`: Dynamisk feltstyring, validering, live totalberegning og `mailto:`-afsendelse.
- `../assets/js/load-sidebar.js`: Fælles sidebar-navigation og chatbot.

[Tilbage til repositoryoversigten](../README.md)
