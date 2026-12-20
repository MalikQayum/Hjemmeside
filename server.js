import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const filnavn = fileURLToPath(import.meta.url);
const mappeSti = path.dirname(filnavn);

const app = express();
const PORT = process.env.PORT || 3000;
const VAERT = '0.0.0.0';

// Registrer særlige MIME-typer (fx GeoJSON til områdekortet)
express.static.mime.define({
  'application/geo+json': ['geojson']
});

// Deaktiver browser-cache under visning, så opdateringer altid slår igennem med det samme
app.use((req, res, next) => {
  res.set({
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
    'Pragma': 'no-cache',
    'Expires': '0',
    'Surrogate-Control': 'no-store'
  });
  const accept = req.headers.accept || '';
  if (req.method === 'GET' && accept.includes('text/html')) {
    res.set('Clear-Site-Data', '"cache"');
  }
  next();
});

// Levering af statiske filer og HTML-sider
app.use(express.static(mappeSti, {
  extensions: ['html', 'htm'],
  index: 'index.html',
  maxAge: 0,
  etag: false,
  lastModified: false
}));

// Rutehåndtering og fallback til den officielle 404-side
app.get('*', (req, res) => {
  const fejlside404 = path.join(mappeSti, '404.html');
  res.status(404).sendFile(fejlside404);
});

// Start webserveren
app.listen(PORT, VAERT, () => {
  console.log(`Webserveren kører på http://${VAERT}:${PORT}`);
});
