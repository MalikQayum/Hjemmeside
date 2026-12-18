# Data - Kort- og geografiske filer for lokalområdet (`/assets/data/`)

Denne mappe indeholder de geografiske datasæt, der driver det interaktive cirkulære områdekort på forsiden (`index.html`) inden for en radius af **1,5 km** omkring **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148** (`lat: 55.6617458`, `lon: 12.4828321`).

---

## Filer i mappen

| Fil | Format | Formål og vedligeholdelse |
|---|---|---|
| `ejerforeningen-omraadekort.geojson` | GeoJSON (`FeatureCollection`) | **Aktiv produktionsfil.** Hentes asynkront af `assets/js/home-map.js`. Indeholder både manuelle punkter og automatisk hentede OpenStreetMap-faciliteter samt radius-information. Genereres af `scripts/update-geojson.py`. |
| `ejerforeningen-omraadekort-manual.geojson` | GeoJSON (`FeatureCollection`) | **Manuel kildedata.** Her vedligeholdes håndkuraterede punkter (bl.a. nærmeste busstoppesteder, nøglefaciliteter og parkeringsområder). Manuelle punkter har altid førsteprioritet over OpenStreetMap-resultater. |
| `ejerforeningen-omraadekort.kml` | KML | Keyhole Markup Language-eksport til visning eller import i Google Earth, Google My Maps og eksterne GIS-programmer. |
| `preview-map.svg` | SVG | Statisk vektorforhåndsvisning / kortillustration. |

---

## Koordinatstandard og kategorier i `home-map.js`

1. **Koordinatorden (RFC 7946):**
   - Alle koordinater i GeoJSON skrives som `[længdegrad, breddegrad]` (longitude først, latitude derefter), f.eks. `[12.4828321, 55.6617458]`.
2. **Feature-struktur i `ejerforeningen-omraadekort-manual.geojson`:**
   ```json
   {
     "type": "Feature",
     "properties": {
       "name": "Danshøj Station",
       "description": "S-togsstation (linje B, Bx, C og H)",
       "category": "train"
     },
     "geometry": {
       "type": "Point",
       "coordinates": [12.492500, 55.661200]
     }
   }
   ```
3. **Præcise kategorinøgler genkendt af `assets/js/home-map.js`:**

| Nøgle (`properties.category`) | Dansk lagnavn i kortet | Markør-farve | Kilde |
|---|---|---|---|
| `grocery` | Dagligvarebutikker | `#238b57` | Manuel + OpenStreetMap (Overpass) |
| `school` | Skoler | `#8054a6` | Manuel + OpenStreetMap (Overpass) |
| `bus` | Busstoppesteder | `#d77b22` | Kurateres manuelt i `-manual.geojson` for at undgå kortstøj |
| `train` | Togstationer | `#2879b8` | Manuel + OpenStreetMap (Overpass) |
| `parkingFree` | Offentlig gadeparkering | `#248c88` | Manuel (`-manual.geojson`) |
| `parkingPrivate` | Privat parkering | `#68717a` | Manuel (`-manual.geojson`) |

*(Eventuelle linjer i `properties.description`, der starter med `Kilde:` eller er rene OpenStreetMap-URL'er, filtreres automatisk væk i popup-visningen af `formatPublicDescription()` i `home-map.js`.)*

---

## Sådan opdateres kortdata

1. **Redigér ikke `ejerforeningen-omraadekort.geojson` manuelt**, da filen overskrives ved næste kørsel af genereringsscriptet.
2. **Tilføj eller ret faste punkter** i `assets/data/ejerforeningen-omraadekort-manual.geojson`.
3. **Kør opdateringsscriptet lokalt** (kræver internetadgang til Overpass API):
   ```bash
   python3 scripts/update-geojson.py
   ```
   Scriptet fletter manuelle og automatiske punkter, anvender sortlisten (`EXCLUDED_NAMES`) og fjerner dubletter tæt på manuelle punkter (`DEDUP_METERS`: `grocery: 65m`, `school: 60m`, `train: 180m`).
4. **Automatisk månedlig opdatering:** GitHub Actions-workflowet `.github/workflows/update-geojson.yml` kører den 1. i hver måned kl. 06:15 UTC (samt manuelt via `workflow_dispatch`).

---

[Tilbage til assets-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
