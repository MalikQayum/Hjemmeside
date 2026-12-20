# Generel vedligeholdelse (`/vedligeholdelse/`)

Denne mappe indeholder `index.html`, den officielle vejledningsside om ansvarsfordelingen mellem ejer og ejerforening, procedure ved vandlukning samt bygningsforsikring og skadeanmeldelse i **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Sidens opbygning og emner

### 1. Ansvarsfordeling: Indvendig vs. Udvendig vedligeholdelse (2-kolonne layout)

Siden opstiller ejerens indvendige ansvar (`.maint-owner-pill`) over for foreningens fælles ansvar (`.maint-board-pill`) i henhold til foreningens vedtægter:

#### Venstre kolonne: Indvendig vedligeholdelse (Ejerens ansvar)
Ejeren har den fulde vedligeholdelses-, reparations- og fornyelsespligt inde i ejerlejligheden:
- **Vinduer & døre (indvendigt):** Indvendig maling, gerigter, dørgreb, låsekasser og indvendige vinduesrammer/beslag.
- **Overflader:** Gulve, fliser/klinker, puds, maling, tapet og lofter.
- **Elinstallationer:** Lejlighedens egne ledninger, stikkontakter, afbrydere og gruppetavle (henviser til autoriseret el-partner hos Finn L. & Davidsen via `/kontakt/#fld`).
- **Indvendige rør og forgreninger:** Alle vand-, varme- og afløbsrør inde i lejligheden regnet fra og med den individuelle forgrening efter ejendommens fælles lodrette hovedrør.
- **Sanitet & radiatorer:** Blandingsbatterier, haner, toiletter, cisterner, radiatorer og varmefordelingsmålere (henviser til FLD og målerservice hos ISTA via `/kontakt/#ista`).
- **Kælderrum (egen hængelås, tyveri og selvforskyldte skader):** Egne hængelåse, tyveri af opbevarede ejendele (indboforsikring) samt selvforskyldte skader som boring eller anden beskadigelse af vægge i både almindelige depotrum og ekstra lejede kælderrum (*Ejerens/lejerens eget ansvar*).

#### Højre kolonne: Udvendig og fælles vedligeholdelse (Foreningens ansvar)
Ejerforeningen vedligeholder og fornyer bygningens klimaskærm og fælles hovedinstallationer:
- **Klimaskærm:** Tag, tagrender, nedløbsrør, facader, ydermure, gesimser og sokkel.
- **Fælles hovedforsyningslinjer (§ 26, stk. 1):** Ejendommens fælles lodrette hovedstigstrenge (vand og varme) samt fælles lodrette faldstammer frem til den enkelte lejligheds individuelle forgrening.
- **Udvendige døre & vinduer:** Hoved-/opgangsdøre, kælder-/bagdøre og udvendig vedligeholdelse/maling af vinduer.
- **Fællesarealer:** Trappeopgange, kældre, cykelrum og grønne gårdområder (ugentlig renholdelse af Hebsoe Rengøring).
- **Kælderrum (vægge og integrerede låse):** Vægge i både almindelige depotrum og ekstra lejede kælderrum samt eventuelle integrerede dørlåse (låsekasse, hvor nøglen følger rummet), også ved indbrud.
- **Adgangskontrol & dørtelefoner:** Hoveddørlåse, elektroniske dørtelefoner og nøglebrik-læsere (link til `/noegler/` og `/kontakt/#bestyrelsen`).

---

### 2. Procedure for lukning af vand

Tydelig tjekliste til ejere og håndværkere ved VVS-arbejde på stigstrenge:
1. **Autoriseret VVS:** Arbejde på hovedrør eller afspærring af stigstrenge skal koordineres med autoriseret VVS (foreningens faste samarbejdspartner er **Finn L. & Davidsen A/S**, tlf. `70 12 20 20`).
2. **Varsling i opgangen:** Der skal ophænges tydelige sedler i de berørte opgange **mindst 3–5 dage før lukningen** med angivelse af dato, klokkeslæt, berørte lejligheder og kontaktoplysninger til håndværker/beboer.
3. **Akutte brud og rørskader:** Luk straks afspærringshaner og kontakt FLD Døgnvagt på `70 12 20 20` samt bestyrelsen. Ved dækket selvforskyldt skade under bygningsforsikringen gælder foreningens selvrisiko (`price-007`).

---

### 3. Forsikring og skadeanmeldelse (`#forsikring`)

- **Ejendommens bygningsforsikring:** Tegnet hos **Protector Forsikring**. Dækker selve bygningen, faste bygningsdele og fælles installationer efter forsikringspolicens gældende vilkår. Konkret dækning afgøres altid af forsikringsselskabet ud fra skadens årsag, placering og policevilkår (almindeligt slid eller manglende vedligeholdelse af ejerens egne forgreninger/sanitet er typisk ikke dækket).
- **Egen indboforsikring:** Hver beboer skal selv have en privat indboforsikring til dækning af løsøre, inventar og ejendele i lejlighed og kælderrum (herunder ved tyveri og beskadigelse af egen hængelås).
- **Skadeanmeldelse og selvrisiko (`price-007`):**
  - Direkte link til **DEAS Selvbetjening** (`anmeld-forsikringsskade`) og **Protector Forsikring**s skadesvejledning.
  - Den gældende selvrisiko ved dækket selvforskyldt skade indlæses dynamisk fra `Vigerslev-Skyttegard/bestyrelsen/generalforsamling/prisblad.json` (`price-007`).

---

## Tilhørende filer

- `index.html`: Sidens HTML-indhold, ansvarsfordeling, vandlukning og forsikringssektion.
- `../assets/css/contact-form.css`: Styling af 2-kolonnekort, `.maint-owner-pill`, `.maint-board-pill` og `.maint-callout-box`.
- `../assets/css/main.css`: Overordnet stylesheet.
- `../assets/js/cellar-pricing.js` & `../assets/js/public-price-bindings.js`: Indlæser og formaterer selvrisikoen (`price-007`) og nøglebrikpriser (`price-001`) fra `generalforsamling/prisblad.json`.
- `../assets/js/load-sidebar.js`: Fælles sidebar-navigation og chatbot.

[Tilbage til repositoryoversigten](../README.md)
