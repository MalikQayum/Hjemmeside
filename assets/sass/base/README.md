# Sass - Base (Fundament og grundregler, `/assets/sass/base/`)

Denne mappe indeholder fundamentet for hjemmesidens visuelle stil for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**. Ændringer her påvirker samtlige sider på websitet og kræver genkompilering af `../main.scss` til `../../css/main.css`.

---

## Moduler i mappen

### 1. `_reset.scss`
- **Formål:** Nulstiller browsernes indbyggede standardmarginer, padding og listemarkeringer for ensartet rendering på tværs af Chrome, Safari, Firefox og Edge.
- **Vigtigste regler:**
  - Sætter `box-sizing: border-box` på alle elementer og pseudo-elementer.
  - Sikrer HTML5-blokvisning for semantiske tags (`main`, `aside`, `header`, `footer`, `section`, `article`, `nav`).

### 2. `_page.scss`
- **Formål:** Overordnede sideregler for `html` og `body`.
- **Vigtigste regler:**
  - Anvender baggrundsfarven `#ffffff` (`_palette(bg)`) og undertrykker overgangsanimationer under første sideindlæsning via `.is-preload`.
  - Indstiller basisskriftstørrelse responsivt pr. breakpoint.

### 3. `_typography.scss`
- **Formål:** Styrer skrifttyper, overskrifter (`h1`–`h6`), brødtekst, links, citater og kodeblokke.
- **Vigtigste regler:**
  - **Brødtekst (`body`):** `'Open Sans', sans-serif` (vægt 400/600, farve `#7f888f`).
  - **Overskrifter (`h1`–`h6`):** `'Roboto Slab', serif` (vægt 700, farve `#3d4449`).
  - **Fast bredde (`code`, `pre`):** `'Courier New', monospace`.
  - **Links (`a`):** Accentfarven `#f56a6a` med stiplet understregning og glidende hover-overgang (`0.2s`).

---

## Kompilering efter ændringer

```bash
sass assets/sass/main.scss assets/css/main.css
```

[Tilbage til Sass-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../../README.md)
