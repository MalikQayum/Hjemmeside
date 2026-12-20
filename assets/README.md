# Assets - Statiske ressourcer og frontend-aktiver (`/assets/`)

Denne mappe indeholder samtlige klient-ressourcer, som hjemmesiden for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148** indlæser i browseren: stylesheets, JavaScript-moduler, GeoJSON-kortdata, Sass-kildekode, videooptagelser, webfonts og designaktiver.

Alle filer leveres som statiske ressourcer direkte fra GitHub Pages og caches af browseren. Bevar eksisterende filnavne og stier, da samtlige HTML-sider på websitet refererer direkte til `/assets/...`.

---

## Mappestruktur

| Undermappe | Formål og indhold | Vigtigste filer |
|---|---|---|
| [`css/`](css/README.md) | Færdige, kompilerede og sidespecifikke stylesheets til browseren (13 CSS-filer). | `main.css`, `bestyrelsen.css`, `chatbot.css`, `contact-form.css`, `docx-viewer.css`, `fontawesome-all.min.css`, `home.css`, `kaelderrum-live.css`, `kaelderrumsliste.css`, `kontakt.css`, `login-guide.css`, `parking-overview.css`, `pdf-viewer.css`. |
| [`js/`](js/README.md) | Browserbaserede JavaScript-moduler til navigation, formularer, kort, PDF, DOCX, chatbot, priser og bestyrelsespanel (20 JS-filer). | `load-sidebar.js`, `main.js`, `cellar-pricing.js`, `public-price-bindings.js`, `general-price-list.js`, `parking-overview.js`, `kaelderrum-live.js`, `kaelderrum-waitlist.js`, `kaelderrumsliste.js`, `contact-form.js`, `parking-contact-form.js`, `home-map.js`, `pdf-viewer.js`, `docx-viewer.js`, `chatbot.js`, `bestyrelsen.js` m.fl. |
| [`data/`](data/README.md) | Geografiske datasæt til forsidens 1,5 km-områdekort og eksterne GIS-værktøjer. | `ejerforeningen-omraadekort.geojson`, `ejerforeningen-omraadekort-manual.geojson`, `ejerforeningen-omraadekort.kml`, `preview-map.svg`. |
| [`sass/`](sass/README.md) | Kildekode til det globale designsystem opdelt efter 7-1-mønstret. | `main.scss`, `base/`, `components/`, `layout/`, `libs/`. |
| [`video/`](video/README.md) | Web-optimerede H.264 MP4-videoer af ejendommen og affaldsadgange. | `ejerforeningen-3d.mp4`, `skyttegaardvej.mp4`, `vigerslevvej.mp4`. |
| [`webfonts/`](webfonts/README.md) | Font Awesome 5 Free ikonfonte i alle webformater. | `fa-brands-400.*`, `fa-regular-400.*`, `fa-solid-900.*` (`.woff2`, `.woff`, `.ttf`, `.eot`, `.svg`). |
| `aistudio/` | Design-/referencebillede gemt i forbindelse med visuel afprøvning. | `image_3fd51fe2.png` *(bruges ikke af offentlige HTML-sider).* |

---

## Retningslinjer for vedligeholdelse og caching

1. **Stier og cache-busting:**
   - Når der foretages ændringer i dynamiske scripts eller stylesheets (f.eks. `bestyrelsen.css`, `bestyrelsen.js`, `cellar-pricing.js`, `kaelderrum-live.js`, `kaelderrum-waitlist.js`), kan versionsparameteret i HTML-filernes `<link>`/`<script>`-tags opdateres (f.eks. `?v=20261216-pct-2`), så browsere med lang cache-levetid straks henter den nye version.
2. **Global Sass vs. modulær CSS:**
   - Det globale designsystem genereres fra `sass/main.scss` til `css/main.css`.
   - Sidespecifikke funktioner styles i dedikerede CSS-filer i `css/` (fx `kontakt.css`, `kaelderrum-live.css`, `kaelderrumsliste.css`, `bestyrelsen.css`) for at holde bundstørrelsen nede på øvrige sider.
3. **Performance:**
   - Videoer og billeder skal altid komprimeres før upload, og webfonts leveres med `.woff2` som første prioritet.

---

[Tilbage til repositoryoversigten](../README.md)
