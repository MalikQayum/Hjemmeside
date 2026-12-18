# Affald og storskrald (`/affald-storskrald/`)

Denne mappe indeholder `index.html`, den komplette vejledningsside om affaldssortering, placering af skralderum, brug af miljøskab, storskraldsrum samt rengøring og trappevask for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Sidens emner og faciliteter

### 1. Placering af affaldsfaciliteter
- **Almindelige skralderum:** Placeret på gavlen af **Vigerslevvej 148** samt i skraldeburet mellem **Skyttegårdvej 5 og 7**. Begge skralderum åbnes med den samme elektroniske nøglebrik, som benyttes til opgangsdørene.
- **Miljøskab til farligt affald:** Placeret inde i skraldeburet mellem Skyttegårdvej 5 og 7. Her afleveres farligt affald som malingrester, kemikalier, batterier, lyskilder og småt elektronik.
- **Storskraldsrum:** Placeret ved kældernedgangen fra haveanlægget ved **Skyttegårdvej 5**. Placeringen er tydeligt indrammet på sidens oversigtsbillede (`images/Storskraldrum.png`).

### 2. Regler for affaldshåndtering og gebyr
- **Kommunesortering:** Foreningen følger Københavns Kommunes sorteringsordning for restaffald, madaffald/bioaffald, plast, pap, papir, metal og glas.
- **Byggeaffald og større mængder:** Byggeaffald, sanitet, jord og større mængder inventar må ikke henstilles i skralderum eller storskraldsrum, men skal bortskaffes af beboeren selv på kommunens genbrugsstation.
- **Forebyggelse af skadedyr:** Låg på affaldscontainere skal altid lukkes helt efter brug for at undgå rotter, fugle og lugtgener.
- **Oprydningsgebyr (`price-006`):** Det er strengt forbudt at efterlade affald på gulvet, uden for containerne eller i opgangene. Overtrædelse medfører et dynamisk opkrævet oprydningsgebyr via DEAS (satsen hentes live fra prisbladet via `data-price-id="price-006"`).

### 3. Ejendomsservice og rengøring
- Ejerforeningen har ingen fastansat vicevært.
- Renholdelse, trappevask, fejning, græsslåning og lettere udendørs vedligehold varetages ugentligt af **Hebsoe Rengøring**.
- Hebsoe Rengøring tager udelukkende imod instrukser fra bestyrelsen. Bemærkninger eller ønsker rettes til bestyrelsen via `/kontakt/#bestyrelsen`.

---

## Multimedie og teknisk opsætning

- **Layout (`.waste-layout`):** Responsivt 40/60-grid defineret i `assets/css/home.css` mellem vejledningstekst og medievisninger.
- **Oversigtsbillede:** `images/Storskraldrum.png` viser adgangsvejen fra haven til storskraldsrummet under Skyttegårdvej 5.
- **Adgangsvideoer (HTML5 MP4, `muted`, `playsinline`, `loop`):**
  - `assets/video/vigerslevvej.mp4`: Adgangsvej til skralderummet ved Vigerslevvej 148.
  - `assets/video/skyttegaardvej.mp4`: Adgangsvej til skraldeburet og miljøskabet mellem Skyttegårdvej 5 og 7.
- **Dynamisk priskobling:** `assets/js/cellar-pricing.js` og `assets/js/public-price-bindings.js` indsætter automatisk det gældende oprydningsgebyr (`price-006`) fra `Vigerslev-Skyttegard/bestyrelsen/generalforsamling/prisblad.json`.
- **Chatbot-indeksering:** Siden er optaget i `chatbot/config/knowledge-config.json` som autoritativ kilde til spørgsmål om affald, storskrald, haveaffald og miljøskab.

---

## Tilhørende filer

- `index.html`: Sidens HTML-indhold, regler og medieelementer.
- `../assets/css/main.css` & `../assets/css/home.css`: Sidens grundlayout og `.waste-layout`-styling.
- `../assets/js/load-sidebar.js`: Indlæser fælles navigation og chatbot.
- `../assets/js/cellar-pricing.js` & `../assets/js/public-price-bindings.js`: Henter og formaterer gebyret `price-006`.
- `../images/Storskraldrum.png`: Oversigtsbillede af storskraldsrummet.
- `../assets/video/vigerslevvej.mp4` & `../assets/video/skyttegaardvej.mp4`: Adgangsvideoer.

*(Driftsautomatisering af ugentlig haveaffaldsbestilling på Københavns Kommunes portal er dokumenteret særskilt under [`.github/nemaffald/README.md`](../.github/nemaffald/README.md).)*

[Tilbage til repositoryoversigten](../README.md)
