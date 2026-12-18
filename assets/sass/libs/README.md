# Sass - Libs (Variabler, funktioner og mixins, `/assets/sass/libs/`)

Denne mappe indeholder de 6 grundlæggende Sass-hjælpebiblioteker for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**. Modulerne udsender ikke CSS direkte, men leverer variabler, funktioner og mixins til `base/`, `components/` og `layout/`.

---

## Komplet moduloversigt (6 filer)

| Modul | Formål | Nøjagtigt indhold |
|---|---|---|
| `_vars.scss` | **Globale designtokens** | `$misc` (`z-index-base: 10000`), `$duration` (`nav: 0.5s`, `transition: 0.2s`), `$size` (`border-radius: 0.375em`, `element-height: 2.75em`, `sidebar-width: 26em`, `gutter: 3em`), `$font` (`Open Sans`, `Roboto Slab`, `Courier New`) og `$palette` (`bg: #ffffff`, `bg-alt: #f5f6f7`, `fg: #7f888f`, `fg-bold: #3d4449`, `fg-light: #9fa3a6`, `border: rgba(210,215,217,0.75)`, `accent: #f56a6a`). |
| `_breakpoints.scss` | **Responsive medieforespørgsler** | Definerer `@mixin breakpoints(...)` og `@mixin breakpoint(...)` baseret på skærmstørrelserne erklæret i `../main.scss` (`xlarge`, `large`, `medium`, `small`, `xsmall`, `xxsmall`). |
| `_functions.scss` | **Opslags- og hjælpefunktioner** | Hjælpefunktionerne `_palette()`, `_font()`, `_size()`, `_duration()`, `_misc()` samt `val()` og streng-/SVG-opslag. |
| `_mixins.scss` | **Genanvendelige mixins** | Mixins for flexbox-justering, ikondeklaration (`@mixin icon`), absolut placering og knap-/inputhjælpere. |
| `_html-grid.scss` | **12-kolonners flexgrid** | Mixin `@mixin html-grid(...)` som genererer `.row`, `.col-1`–`.col-12`, responsive suffikser (`-medium`, `-small`, osv.) og gutter-varianter (`.gtr-150`, `.gtr-200`, `.gtr-0`). |
| `_vendor.scss` | **Browser-præfikser** | Leverer `@mixin vendor($property, $value)` og `@mixin keyframes($name)` for kompatibilitet på tværs af ældre browsere. |

---

## Kompilering efter ændringer

```bash
sass assets/sass/main.scss assets/css/main.css
```

[Tilbage til Sass-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../../README.md)
