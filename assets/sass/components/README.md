# Sass - Components (Genanvendelige UI-komponenter, `/assets/sass/components/`)

Denne mappe indeholder de 16 genanvendelige UI-komponentmoduler til grunddesignet på **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**. Efter ændringer skal `../main.scss` genkompileres til `../../css/main.css`.

---

## Komplet moduloversigt (16 filer)

| Modul | Primære klasser / selektorer | Formål og funktion |
|---|---|---|
| `_actions.scss` | `.actions`, `.stacked`, `.fit` | Vandret eller stablet gruppering af knaprækker (fx formularhandlinger og PDF-knapper). |
| `_box.scss` | `.box`, `.alt` | Indrammede bokse med blød kantlinje (`rgba(210,215,217,0.75)`) og polstring. |
| `_button.scss` | `.button`, `.primary`, `.large`, `.small`, `.fit`, `.disabled` | Knapper i `Roboto Slab` med accentfarve `#f56a6a`, hover-tilstande og ikonafstande. |
| `_contact.scss` | `.contact` | Ikonbaseret kontaktliste med adskillelseslinjer (bruges bl.a. til telefon/e-mail-lister). |
| `_features.scss` | `.features` | Tokolonne-funktionsblokke med roterede diamant-ikoner. |
| `_form.scss` | `form`, `input`, `select`, `textarea`, `.field` | Grundlæggende formularstyling, fokusrammer (`#f56a6a`), radioknapper og afkrydsningsfelter. |
| `_icon.scss` | `.icon`, `.solid`, `.regular`, `.brands` | Binder Font Awesome 5-ikoner på pseudo-elementet `::before`. |
| `_icons.scss` | `.icons` | Vandrette ikonrækker til sociale eller eksterne genveje. |
| `_image.scss` | `.image`, `.fit`, `.main`, `.left`, `.right` | Billedcontainere med afrundede hjørner (`0.375em`) og flydende/fuldbreddeplacering. |
| `_list.scss` | `ul`, `ol`, `dl`, `.alt`, `.divided` | Standard-, punkt-, nummer- og definitionslister. |
| `_mini-posts.scss` | `.mini-posts` | Kompakt liste af fremhævede indlæg/dokumenter (historisk Editorial-komponent). |
| `_pagination.scss` | `.pagination`, `.page` | Sidenavigationsbjælke for lister. |
| `_posts.scss` | `.posts` | Flerspaltet artikelliste med skillelinjer. |
| `_row.scss` | `.row`, `.gtr-*`, `.col-*` | Responsivt 12-kolonners flexgrid inkl. `.gtr-150` brugt på forsiden og `.gtr-uniform`. |
| `_section.scss` | `section`, `header.major`, `header.main` | Sektionsafstand og den karakteristiske `#f56a6a`-understregning under `header.major h2`. |
| `_table.scss` | `table`, `.table-wrapper`, `.alt` | Responsiv tabelstyling med zebra-striber og horisontal scrollwrapper på smalle skærme. |

---

## Samspil med sidespecifikke stylesheets

Avancerede og dynamiske sider supplerer disse grundkomponenter med isolerede CSS-filer i `../../css/`:
- `kontakt.css` (3×3 kontaktgitter og `:target`-markering)
- `contact-form.css` (2-kolonnekort, prisbokse, vedligeholdelses- og udlejningsbokse)
- `parking-overview.css`, `kaelderrum-live.css`, `kaelderrumsliste.css`
- `home.css`, `pdf-viewer.css`, `chatbot.css`, `bestyrelsen.css`

---

## Kompilering

```bash
sass assets/sass/main.scss assets/css/main.css
```

[Tilbage til Sass-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../../README.md)
