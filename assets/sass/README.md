# Sass - Stylesheets i kildeform og arkitektur (`/assets/sass/`)

Denne mappe indeholder den modulære Sass/SCSS-kildekode til det grundlæggende designsystem (baseret på HTML5 UP Editorial) for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

Kildekoden er opdelt i biblioteker, fundament, UI-komponenter og layoutmoduler, som samles gennem `main.scss`.

---

## Mappestruktur

| Mappe / Fil | Formål | Beskrivelse |
|---|---|---|
| [`main.scss`](main.scss) | **Hovedindgang** | Importerer `libs/`, Font Awesome, Google Fonts (`Open Sans` og `Roboto Slab`), definerer alle responsive breakpoints og importerer `base/`, `components/` samt `layout/`. Danner `../css/main.css`. |
| [`base/`](base/README.md) | **Grundopsætning** | CSS-reset, grundlæggende sideopsætning og typografihierarki (`_reset.scss`, `_page.scss`, `_typography.scss`). |
| [`components/`](components/README.md) | **UI-komponenter** | 16 genanvendelige moduler for knapper, formularer, tabeller, bokse, ikoner, billeder, lister, rækker og sektioner. |
| [`layout/`](layout/README.md) | **Strukturelle rammer** | Wrapper, header, sidebar-skuffe, menu, hovedindhold, hero-banner og sidefod (`_wrapper.scss`, `_header.scss`, `_sidebar.scss`, `_menu.scss`, `_main.scss`, `_banner.scss`, `_footer.scss`). |
| [`libs/`](libs/README.md) | **Værktøjer & variabler** | Globale SCSS-variabler (`_vars.scss`), farver/fonte, Sass-funktioner, mixins, breakpoints, 12-kolonners HTML-grid og vendor-prefixes. |

---

## Forholdet mellem Sass og færdig CSS

GitHub Pages kører uden server-side build-trin og leverer udelukkende den kompilerede CSS fra `assets/css/`:

1. **Global grundstil (`assets/css/main.css`):**
   - Når en `.scss`-fil ændres, **skal** `main.scss` kompileres på ny lokalt, før ændringen committes:
     ```bash
     sass assets/sass/main.scss assets/css/main.css
     ```
     *(Eller med komprimering: `sass assets/sass/main.scss assets/css/main.css --style compressed`)*
2. **Sidespecifikke stylesheets (`assets/css/*.css`):**
   - Modulerne `home.css`, `kontakt.css`, `contact-form.css`, `parking-overview.css`, `kaelderrum-live.css`, `kaelderrumsliste.css`, `pdf-viewer.css`, `chatbot.css`, `bestyrelsen.css` og `excel-viewer.css` vedligeholdes direkte som ren CSS i `assets/css/` uden om `main.scss`.

---

## Eksakte responsive breakpoints (`main.scss`)

| Navn | Skærmbredde | Layouteffekt |
|---|---|---|
| `xlarge` | `1281px – 1680px` | Fuld desktop med fast sidebar. |
| `large` | `981px – 1280px` | Sidebar skjules i skuffe og åbnes via menu-toggle. |
| `medium` | `737px – 980px` | Tablet-tilstand (`col-*-medium` skifter til fuld bredde). |
| `small` | `481px – 736px` | Lille tablet / stor mobil. |
| `xsmall` | `361px – 480px` | Mobiltelefon. |
| `xxsmall` | `op til 360px` | Kompakt mobiltelefon. |

---

[Tilbage til assets-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
