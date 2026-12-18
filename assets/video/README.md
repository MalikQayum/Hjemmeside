# Video - Visuelle drone- og ejendomsoptagelser (`/assets/video/`)

Denne mappe indeholder hjemmesidens weboptimerede HTML5-videofiler for **Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148**.

---

## Aktive videofiler

| Fil | Format | Anvendelsessted | Indhold og funktion |
|---|---|---|---|
| `ejerforeningen-3d.mp4` | MP4 (H.264) | Forsiden (`/`) – hero/øverste sektion | Roterende 3D-luftvisning af hele ejendommen (Skyttegårdvej 1–11 og Vigerslevvej 144–148) samt gårdrummet. Indlæses med `?v=4` for cache-styring. |
| `skyttegaardvej.mp4` | MP4 (H.264) | `/affald-storskrald/` | Visuel adgangsguide til skraldeburet og miljøskabet mellem Skyttegårdvej 5 og 7. |
| `vigerslevvej.mp4` | MP4 (H.264) | `/affald-storskrald/` | Visuel adgangsguide til skralderummet ved gavlen af Vigerslevvej 148. |

---

## Tekniske retningslinjer og browserkompatibilitet

1. **Codec og lydspor:**
   - Brug altid **MP4 med H.264** uden aktivt lydspor (`-an` i `ffmpeg`), så alle browsere (inkl. iOS Safari og Chrome på Android) tillader problemfri autoplay uden brugerinteraktion.
2. **Obligatoriske HTML5-attributter:**
   ```html
   <video autoplay loop muted playsinline preload="auto">
     <source src="/assets/video/ejerforeningen-3d.mp4" type="video/mp4" />
     Din browser understøtter ikke videoafspilning.
   </video>
   ```
   - `muted` og `playsinline` er nødvendige for automatisk inline-afspilning på mobile enheder.
3. **Layout og responsiv skalering (`assets/css/home.css`):**
   - Videoerne ligger i containere med `overflow: hidden` og `object-fit: cover` / `width: 100%`, så de tilpasser sig alle skærmbredder uden layoutforskydning.
4. **Komprimering og privatliv (GDPR):**
   - Komprimér altid nye optagelser (f.eks. via `ffmpeg -i input.mp4 -vcodec libx264 -crf 24 -an output.mp4`) og kontrollér, at genkendelige ansigter og nummerplader ikke fremgår utilsigtede steder.

---

[Tilbage til assets-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
