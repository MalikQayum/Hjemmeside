# Arkiv: Nyheder og Nyhedsbrev (`nyhed/`)

Denne mappe indeholder en komplet sikkerhedskopi af hjemmesidens tidligere løsning til **Nyheder og nyhedsbreve** (`nyhed/index.html`, `Nyhedsbrev.docx`, DOCX-viseren samt automatisk synkronisering fra OneDrive).

Løsningen er midlertidigt fjernet fra den aktive hjemmeside, da ejerforeningen er overgået til en ekstern service til udsendelse og visning af nyheder. Koden og workflows er arkiveret her under `.github/archive/nyheder/`, så de hverken udstilles på GitHub Pages eller køres af GitHub Actions, men nemt kan genetableres, hvis samarbejdet med den eksterne service ophører.

---

## Arkiverede filer og oprindelige placeringer

| Fil i arkivet | Oprindelig sti (i repositoryets rod) | Funktion |
|---|---|---|
| `nyhed/index.html` | `nyhed/index.html` | Nyhedssiden med indlejret DOCX-viser |
| `nyhed/README.md` | `nyhed/README.md` | Dokumentation for nyhedssiden |
| `Nyhedsbrev.docx` | `Nyhedsbrev.docx` | Seneste synkroniserede nyhedsbrev i Word-format |
| `assets/js/docx-viewer.js` | `assets/js/docx-viewer.js` | Browser-script der renderer DOCX via `JSZip` og `docx-preview` |
| `assets/css/docx-viewer.css` | `assets/css/docx-viewer.css` | Styling til den indlejrede DOCX-viser |
| `.github/workflows/sync-onedrive-to-github.yml` | `.github/workflows/sync-onedrive-to-github.yml` | Dagligt GitHub Actions-workflow til synkronisering fra OneDrive |
| `.github/scripts/sync-onedrive-to-github.mjs` | `.github/scripts/sync-onedrive-to-github.mjs` | Node.js-script der henter nyeste `Nyhedsbrev.docx` fra OneDrive |

---

## Sådan genetablerer du nyhedsløsningen

Hvis den eksterne nyhedsservice ophører, kan løsningen genetableres med følgende trin:

### 1. Flyt de arkiverede filer tilbage
Flyt filerne fra `.github/archive/nyheder/` tilbage til deres oprindelige stier i repositoryets rod:
- `.github/archive/nyheder/nyhed/` → `nyhed/`
- `.github/archive/nyheder/Nyhedsbrev.docx` → `Nyhedsbrev.docx`
- `.github/archive/nyheder/assets/js/docx-viewer.js` → `assets/js/docx-viewer.js`
- `.github/archive/nyheder/assets/css/docx-viewer.css` → `assets/css/docx-viewer.css`
- `.github/archive/nyheder/.github/workflows/sync-onedrive-to-github.yml` → `.github/workflows/sync-onedrive-to-github.yml`
- `.github/archive/nyheder/.github/scripts/sync-onedrive-to-github.mjs` → `.github/scripts/sync-onedrive-to-github.mjs`

*(Bemærk: Kontroller også stien i `sync-onedrive-to-github.mjs`, hvis target-stien var `Nyhedsbrev.docx` i roden.)*

### 2. Gendan navigation og sitemap
1. **`sidebar.html`**: Tilføj `<li><a href="/nyhed/">Nyheder</a></li>` under gruppen `Overblik &amp; nyt`.
2. **`404.html`**: Tilføj evt. genvejsknappen `<li><a href="/nyhed/" class="button icon solid fa-newspaper">Nyheder</a></li>` under `.actions`.
3. **`sitemap.xml`**: Tilføj `<url><loc>https://skyttegaardvej.dk/nyhed/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`.

### 3. Kontrollér GitHub Secrets til OneDrive-synkronisering
Kontrollér under **Settings → Secrets and variables → Actions**, at følgende secrets stadig er aktive:
- `ONEDRIVE_EMAIL`
- `ONEDRIVE_PASSWORD`

### 4. Genaktiver nyheder i chatbotten (valgfrit)
Hvis chatbotten også skal søge i nyheder og `Nyhedsbrev.docx` igen:
1. **`chatbot/config/knowledge-config.json`**: Tilføj `"nyhed/index.html"` og `"Nyhedsbrev.docx"` under `"include"`.
2. **`.github/workflows/update-chatbot-knowledge.yml`**: Tilføj `- "nyhed/**"` og `- "Nyhedsbrev.docx"` under `on.push.paths`.
3. **`scripts/chatbot/build-knowledge.py`**: Tilføj `(("nyhed",), "nyheder"),` i `category_for`.
4. **`assets/js/chatbot.js`**: Tilføj emnet `nyheder` i `TOPICS`, `PREDEFINED_ANSWERS` og `intents`.
5. **`scripts/chatbot/test-chatbot.js`**: Opdater `expectedTopics` og tilføj søgetesten for `nyheder`.
6. Kør derefter:
   ```bash
   python scripts/chatbot/build-knowledge.py
   python scripts/chatbot/validate-knowledge.py
   node scripts/chatbot/test-chatbot.js
   ```

*Arkiveret: 2026-11-30*
