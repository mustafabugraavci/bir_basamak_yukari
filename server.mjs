import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { loadEnv } from './server/env.mjs';
import { createAuth } from './server/auth.mjs';
import { createBenchmarkRouter } from './server/benchmark.mjs';

loadEnv();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  throw new Error('Missing dist/index.html. Run "npm run build" before starting the production server.');
}

const app = express();
app.disable('x-powered-by');
if (process.env.TRUST_PROXY === '1') {
  app.set('trust proxy', 1);
}

app.use(createAuth());
app.use(createBenchmarkRouter());
app.use(
  express.static(distDir, {
    etag: false,
    lastModified: false,
    cacheControl: false,
  })
);

app.use((req, res) => {
  res.sendFile(indexPath);
});

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '127.0.0.1';

const server = app.listen(port, host, () => {
  console.log(`Presentation server listening on http://${host}:${port}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
