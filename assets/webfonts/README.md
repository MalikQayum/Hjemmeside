# Webfonts - Ikoner og typografiske skrifttyper (`/assets/webfonts/`)

Denne mappe indeholder de lokale webfont-filer fra **Font Awesome 5 Free**, som leverer alle ikoner til knapper, navigation, kontaktkort, formularer og infobokse på hjemmesiden for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Filoversigt (15 fontfiler i 3 familier)

| Skrifttypefamilie | Vægt / Stil | Filer i mappen | Typisk anvendelse |
|---|---|---|---|
| **Font Awesome Solid (`fa-solid-900`)** | 900 | `.woff2`, `.woff`, `.ttf`, `.eot`, `.svg` | Funktionsikoner (telefon, e-mail, nøgler, parkering, affald, advarsler, PDF/download, burger-menu, pile). |
| **Font Awesome Regular (`fa-regular-400`)** | 400 | `.woff2`, `.woff`, `.ttf`, `.eot`, `.svg` | Konturikoner, kalendere og infomarkører. |
| **Font Awesome Brands (`fa-brands-400`)** | 400 | `.woff2`, `.woff`, `.ttf`, `.eot`, `.svg` | Brand- og varemærkeikoner som GitHub (`fa-github`). |

---

## Teknisk integration

- **Stylesheet-referencer:** Skrifttyperne indlæses af `assets/css/fontawesome-all.min.css` samt via ikondeklarationerne i `assets/css/main.css` (`../webfonts/...`).
- **Formatprioritering:** Moderne browsere henter automatisk `.woff2` først (mindst filstørrelse via Brotli-komprimering), mens `.woff`, `.ttf`, `.eot` og `.svg` fungerer som fallback for ældre enheder.
- **Ved opdatering:** Skift altid samtlige fem filformater samlet fra samme Font Awesome-udgivelse for at undgå forkerte unicode-glyffer, og bevar den relative sti `../webfonts/`.

---

[Tilbage til assets-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
