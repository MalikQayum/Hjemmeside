# Sass - Layout (Strukturelle rammer, `/assets/sass/layout/`)

Denne mappe indeholder de 7 layoutmoduler, der udgør den overordnede sidestruktur på **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**. Efter ændringer skal `../main.scss` genkompileres til `../../css/main.css`.

---

## Komplet moduloversigt (7 filer)

| Modul | Primære ID'er / Klasser | Rolle i sidestrukturen |
|---|---|---|
| `_wrapper.scss` | `#wrapper` | Ydre flexcontainer, der placerer `#main` og `#sidebar` side om side på desktop (`min-height: 100vh`). |
| `_main.scss` | `#main`, `.inner` | Hovedindholdets fleksible container med horisontal margin og maksimale indholdsafstande. |
| `_header.scss` | `#header`, `.logo` | Øverste sidetop med foreningens navn/logo og `5px` bundstreg i accentfarven `#f56a6a`. |
| `_banner.scss` | `#banner`, `.content` | Hero-/velkomstsektion med opdeling af tekst og fremhævet indhold øverst på sider. |
| `_sidebar.scss` | `#sidebar`, `.toggle`, `.inactive` | Venstrestillet navigation (`26em` / `24em` bredde, baggrund `#f5f6f7`). Fyldes dynamisk fra `/sidebar.html` via `assets/js/load-sidebar.js`. |
| `_menu.scss` | `#menu`, `.opener`, `.menu-group` | Navigationsmenuens grupper, punkter, undermenuer og hover-/aktivmarkering. |
| `_footer.scss` | `#footer`, `.copyright` | Nederste blok i `#sidebar` med ejerforeningens navn, CVR-nr. (`78234512`) og build-tidsstempel. |

---

## Responsiv opførsel

- **Desktop (`> 1280px`):** Sidebaren vises permanent til venstre (`26em` på brede skærme / `24em` på `xlarge`).
- **Tablet & mobil (`<= 1280px`):** `assets/js/main.js` skjuler sidebaren med klassen `.inactive` og viser en fast hamburgermenu-knap (`.toggle`) øverst til venstre. Klik på menuen glider `#sidebar` ind som en overliggende skuffe.

---

## Kompilering

```bash
sass assets/sass/main.scss assets/css/main.css
```

[Tilbage til Sass-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../../README.md)
