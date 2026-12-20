# Udlejning (`/udlejning/`)

Denne mappe indeholder `index.html`, den officielle vejlednings- og regelside om udlejning, fremleje, korttidsudlejning (Airbnb) samt download af ejerforeningens udlejningsblanket for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Sidens emner og regelsæt

### 1. Advarsel og begrænsninger for korttidsudlejning (§ 30)
I henhold til ejerforeningens tinglyste vedtægter (§ 30) gælder strenge rammer for korttidsudlejning og erhverv:
- **Airbnb og ferieudlejning:** Korttidsudlejning er maksimalt tilladt med op til **4 separate udlejninger** og højst **30 dage sammenlagt pr. kalenderår**. Al yderligere korttidsudlejning er ulovlig.
- **Obligatorisk forudgående varsling:** Ejeren skal før hver eneste korttidsudlejning skriftligt informere bestyrelsen om lejerens fulde navn, kontaktoplysninger og den eksakte lejeperiode.
- **Forbud mod hoteldrift og erhverv:** Lejligheder og kælderrum må ikke benyttes til erhvervsvirksomhed, hoteldrift eller fast ferieudlejning.
- **Ingen særskilt fremleje:** Lejede parkeringspladser og ekstra kælderrum må ikke særskilt udlejes eller overlades til andre.
- **Sanktioner:** Tilsidesættelse af reglerne eller manglende anmeldelse anses som grov pligtforsømmelse og kan medføre pålæg om bod eller eksklusion fra ejerforeningen.

### 2. Procedure ved udlejning (4 trin)
1. **Udfyld udlejningsblanketten:** Hent og udfyld den officielle blanket (`udlejningsblanket.pdf` eller `udlejningsblanket.docx`) med ejers og lejers oplysninger samt lejeperiode.
2. **Send til bestyrelsen:** Den udfyldte og underskrevne blanket samt kopi af lejekontrakten sendes til `bestyrelsen@skyttegaardvej.dk` før indflytning.
3. **Autoriseret navneskilt på postkassen (`price-004` / `price-005`):** Navneskilte på postkasser bestilles og monteres udelukkende via foreningen mod gældende gebyr (`price-004`, indlæst dynamisk fra prisbladet). På dørtelefonen vises kun lejlighedsadressen. Uautoriserede klistermærker fjernes og afrenses på ejerens regning (`price-005`).
4. **Instruktion af lejer:** Ejer skal udlevere og gennemgå foreningens gældende husorden, vedtægter og affalds-/storskraldsregler med lejeren inden indflytning.

### 3. Betingelser og ejerens fortsatte ansvar (§ 24)
- **Lejers forpligtelser:** Lejeren skal overholde foreningens gældende vedtægter og husorden på lige fod med ejere.
- **Kommunikationsvej:** Al formel dialog med DEAS A/S og bestyrelsen foregår udelukkende gennem lejlighedens ejer – aldrig direkte med lejeren.
- **Værelsesfremleje:** Udlejning af enkelte værelser er tilladt, så længe ejeren fortsat selv bebor mindst et værelse, og det samlede antal beboere (inkl. børn) ikke overstiger antallet af værelser i lejligheden.
- **Ejerens hæftelse (§ 24):** Ejeren hæfter for lejers adfærd og eventuelle skader eller gebyrer. Ved gentagne husordensovertrædelser eller retsstridig adfærd kan foreningen efter 3 måneders frist overtage ejerens udlejerbeføjelser til at opsige eller ophæve lejemålet.

---

## Foreningens udlejningsblanket (`#blanket`)

Nederst på siden findes download-links til den officielle udlejningsblanket i to formater:
- **PDF-udgave:** `/dokumenter/udlejning/udlejningsblanket.pdf` (printklar / digital signering)
- **Word-udgave (`.docx`):** `/dokumenter/udlejning/udlejningsblanket.docx` (digital udfyldelse)
- Direkte e-mail-knap til `bestyrelsen@skyttegaardvej.dk`.

---

## Tilhørende filer

- `index.html`: Sidens HTML-struktur, advarselsboks (`.rental-alert-box`), 4-trins vejledning og blanketboks (`.rental-blanket-box`).
- `../assets/css/contact-form.css`: Styling for 2-kolonne layout, advarselsboks og blanketsektion.
- `../assets/css/main.css`: Overordnet stylesheet.
- `../assets/js/cellar-pricing.js` & `../assets/js/public-price-bindings.js`: Indlæser gebyrsatserne `price-004` og `price-005` dynamisk.
- `../assets/js/load-sidebar.js`: Fælles sidebar-navigation og chatbot.
- `../dokumenter/udlejning/`: Arkivmappe med selve blanketfilerne.

[Dokumentarkiv: udlejning](../dokumenter/udlejning/README.md) · [Tilbage til repositoryoversigten](../README.md)
