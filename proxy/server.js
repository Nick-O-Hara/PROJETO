const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const { pipeline } = require('stream');
const app = express();
const PORT = process.env.PORT || 8001;

app.use(cors());

// Simple proxy that forwards requests to https://archive.org/download/<path>
// Usage: http://localhost:8001/archive/<item>/<file>
app.get('/archive/*', async (req, res) => {
  try {
    const path = req.params[0]; // the tail after /archive/
    if (!path) return res.status(400).send('Missing path');
    const remote = `https://archive.org/download/${path}`;

    const upstream = await fetch(remote);
    if (!upstream.ok) return res.status(upstream.status).send('Upstream error: ' + upstream.status);

    // copy a few useful headers
    const contentType = upstream.headers.get('content-type') || 'application/octet-stream';
    res.set('Content-Type', contentType);
    res.set('Cache-Control', 'public, max-age=3600');

    // pipe the upstream body to the response
    pipeline(upstream.body, res, (err) => {
      if (err) {
        console.error('Stream error:', err);
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Proxy error');
  }
});

app.listen(PORT, () => {
  console.log(`Archive.org CORS proxy running at http://localhost:${PORT}/archive/...`);
});
