# GitHub Actions Scripts (`/.github/scripts/`)

Denne mappe er reserveret til hjælpescripts, som køres direkte af foreningens GitHub Actions-workflows under `/.github/workflows/`.

---

## Status og arkiverede scripts

- Mappen indeholder pt. ingen aktive produktionsscripts ud over denne dokumentation.
- **Arkiveret script:** Det tidligere script `sync-onedrive-to-github.mjs` (som hentede `Nyhedsbrev.docx` fra Microsoft OneDrive via Playwright til automatisk publicering på `/nyhed/`) er sammen med sit workflow flyttet til [`.github/archive/nyheder/`](../archive/nyheder/README.md), fordi ejerforeningen er overgået til en ekstern nyhedsservice.
- Scripts til vedligeholdelse af kortdata, PDF-opslag og chatbot ligger i rodens [`/scripts/`](../../scripts/README.md)-mappe, mens Playwright-kildekoden til affaldsbestilling ligger i [`/.github/nemaffald/src/`](../nemaffald/src/README.md).

---

[Tilbage til GitHub-oversigten](../README.md) · [Tilbage til repositoryoversigten](../../README.md)
