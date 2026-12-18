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

// Levering af statiske filer og HTML-sider
app.use(express.static(mappeSti, {
  extensions: ['html', 'htm'],
  index: 'index.html',
  maxAge: '1h'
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
