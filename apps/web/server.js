/**
 * Production entry point.
 *
 * adapter-node's own handler sets long cache headers for /_app/immutable only;
 * everything else in static/ ships with no Cache-Control, so every repeat visit
 * re-validates every file. This wrapper adds sensible caching in front of it.
 *
 * Busting a cached file means publishing it under a new name.
 */
import { createServer } from 'node:http';
import { handler } from './build/handler.js';

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';

/** Content-stable: the font files are named by the foundry's own build hash. */
const IMMUTABLE = /^\/fonts\//;
/** Event media: stable in practice, but replaceable — a month is plenty. */
const LONG = /^\/events\//;
/** Brand marks and icons: change rarely, but should not be pinned for a month. */
const MEDIUM =
  /^\/(logo\.(png|webp)|logo-512\.png|icon-192\.png|apple-touch-icon\.png|favicon(-16|-32)?\.(png|ico))$/;

const server = createServer((req, res) => {
  const path = (req.url || '/').split('?')[0];

  if (IMMUTABLE.test(path)) {
    res.setHeader('cache-control', 'public, max-age=31536000, immutable');
  } else if (LONG.test(path)) {
    res.setHeader('cache-control', 'public, max-age=2592000');
  } else if (MEDIUM.test(path)) {
    res.setHeader('cache-control', 'public, max-age=604800');
  }

  handler(req, res, () => {
    res.statusCode = 404;
    res.end('Not found');
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Listening on http://${HOST}:${PORT}`);
});
