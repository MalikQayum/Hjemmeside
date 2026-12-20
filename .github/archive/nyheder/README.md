# Arkiv: Nyheder og Nyhedsbrev (`/.github/archive/nyheder/`)

Denne mappe indeholder en komplet sikkerhedskopi af hjemmesidens tidligere løsning til **Nyheder og nyhedsbreve** (`nyhed/index.html`, `Nyhedsbrev.docx`, DOCX-viser samt automatisk synkronisering fra Microsoft OneDrive).

Løsningen er arkiveret under `.github/archive/nyheder/`, så den hverken udstilles på den offentlige hjemmeside eller køres automatisk af GitHub Actions efter overgangen til en ekstern nyhedsservice – men kan genetableres fuldt ud på få minutter ved behov.

---

## Arkiverede filer og oprindelige placeringer

| Fil i arkivet | Oprindelig sti i roden | Funktion |
|---|---|---|
| `nyhed/index.html` | `/nyhed/index.html` | Nyhedsside med indlejret DOCX-viser (`#docx-container`). |
| `nyhed/README.md` | `/nyhed/README.md` | Dokumentation for nyhedssiden og DOCX-visningen. |
| `Nyhedsbrev.docx` | `/Nyhedsbrev.docx` | Senest synkroniserede nyhedsbrev i Word-format. |
| `assets/js/docx-viewer.js` | `/assets/js/docx-viewer.js` | Browser-script der udpakker og renderer DOCX via `JSZip` + `docx-preview`. |
| `assets/css/docx-viewer.css` | `/assets/css/docx-viewer.css` | Styling til dokumentsiden i DOCX-viseren. |
| `.github/workflows/sync-onedrive-to-github.yml` | `/.github/workflows/sync-onedrive-to-github.yml` | Dagligt GitHub Actions-workflow til synkronisering fra OneDrive. |
| `.github/scripts/sync-onedrive-to-github.mjs` | `/.github/scripts/sync-onedrive-to-github.mjs` | Node.js/Playwright-script til hentning af `Nyhedsbrev.docx` fra OneDrive. |

---

## Komplet vejledning til genetablering

### 1. Flyt filer tilbage til roden
- `.github/archive/nyheder/nyhed/` → `/nyhed/`
- `.github/archive/nyheder/Nyhedsbrev.docx` → `/Nyhedsbrev.docx`
- `.github/archive/nyheder/assets/js/docx-viewer.js` → `/assets/js/docx-viewer.js`
- `.github/archive/nyheder/assets/css/docx-viewer.css` → `/assets/css/docx-viewer.css`
- `.github/archive/nyheder/.github/workflows/sync-onedrive-to-github.yml` → `/.github/workflows/sync-onedrive-to-github.yml`
- `.github/archive/nyheder/.github/scripts/sync-onedrive-to-github.mjs` → `/.github/scripts/sync-onedrive-to-github.mjs`

*(Kontroller target-stien i `sync-onedrive-to-github.mjs`, så den peger på `/Nyhedsbrev.docx`.)*

### 2. Gendan navigation, 404 og sitemap
1. **`sidebar.html`:** Tilføj `<li><a href="/nyhed/">Nyheder</a></li>` under navigationsgruppen `Overblik`.
2. **`404.html`:** Tilføj evt. genvejsknappen `<li><a href="/nyhed/" class="button icon solid fa-newspaper">Nyheder</a></li>`.
3. **`sitemap.xml`:** Tilføj `<url><loc>https://skyttegaardvej.dk/nyhed/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`.

### 3. Kontroller GitHub Secrets til OneDrive
Kontroller under **Settings → Secrets and variables → Actions**, at `ONEDRIVE_EMAIL` og `ONEDRIVE_PASSWORD` fortsat er gyldige.

### 4. Genaktiver nyheder i chatbotten (valgfrit)
1. **`chatbot/config/knowledge-config.json`:** Tilføj `"nyhed/index.html"` og `"Nyhedsbrev.docx"` under `"include"`.
2. **`.github/workflows/update-chatbot-knowledge.yml`:** Tilføj `- "nyhed/**"` og `- "Nyhedsbrev.docx"` under `on.push.paths`.
3. **`scripts/chatbot/build-knowledge.py` & `assets/js/chatbot.js`:** Genindfør kategorien `nyheder` og emneknappen i `TOPICS`.
4. **`scripts/chatbot/test-chatbot.js`:** Tilføj emne- og søgetest, og kør derefter `build-knowledge.py`, `validate-knowledge.py` og `test-chatbot.js`.

---

[Tilbage til GitHub-oversigten](../../README.md) · [Tilbage til repositoryoversigten](../../../README.md)
