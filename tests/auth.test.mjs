import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { createAuth } from '../server/auth.mjs';
import { loadEnv } from '../server/env.mjs';
import os from 'node:os';
import { createBenchmarkRouter } from '../server/benchmark.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../public');

function listPublicFiles(dir, prefix = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = `${prefix}/${entry.name}`;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listPublicFiles(full, rel));
    } else {
      results.push(rel);
    }
  }
  return results;
}

async function startTestServer(authOptions = {}) {
  const app = express();
  app.disable('x-powered-by');
  if (authOptions.trustProxy) {
    app.set('trust proxy', 1);
  }
  app.use(
    createAuth({
      username: 'presenter',
      password: 'correct-horse-battery-staple',
      ...authOptions,
    })
  );
  app.use(createBenchmarkRouter({ trustProxy: authOptions.trustProxy }));
  app.get('/index.html', (req, res) => res.type('text/html').send('<html><body>PROTECTED_INDEX</body></html>'));
  app.get('/assets/index.js', (req, res) => res.type('application/javascript').send('console.log("PROTECTED_JS");'));
  app.get('/assets/index.css', (req, res) => res.type('text/css').send('body { color: red; }'));
  app.use(express.static(publicDir, { etag: false, lastModified: false, cacheControl: false }));
  app.get('/', (req, res) => res.type('text/html').send('<html><body>PROTECTED_HOME</body></html>'));

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  return {
    baseUrl,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

function mergeCookies(existing, setCookieHeaders) {
  const jar = new Map();
  if (existing) {
    for (const part of existing.split(';')) {
      const idx = part.indexOf('=');
      if (idx > 0) jar.set(part.slice(0, idx).trim(), part.slice(idx + 1).trim());
    }
  }
  for (const raw of setCookieHeaders || []) {
    const first = raw.split(';')[0];
    const idx = first.indexOf('=');
    if (idx > 0) jar.set(first.slice(0, idx).trim(), first.slice(idx + 1).trim());
  }
  return [...jar.entries()].map(([k, v]) => `${k}=${v}`).join('; ');
}

function extractCsrf(html) {
  const match = html.match(/name="_csrf"\s+value="([^"]+)"/);
  assert.ok(match, 'Expected CSRF token in login HTML');
  return match[1];
}

test('fails closed when USERNAME or PASS is missing', () => {
  const prevUser = process.env.USERNAME;
  const prevPass = process.env.PASS;
  delete process.env.USERNAME;
  delete process.env.PASS;
  try {
    assert.throws(() => createAuth({ username: '', password: '' }), /USERNAME and PASS/);
    assert.throws(() => createAuth({ username: 'only-user', password: '' }), /USERNAME and PASS/);
    assert.throws(() => createAuth({ username: '', password: 'only-pass' }), /USERNAME and PASS/);
  } finally {
    if (prevUser !== undefined) process.env.USERNAME = prevUser;
    if (prevPass !== undefined) process.env.PASS = prevPass;
  }
});

test('anonymous requests to routes, bundles, and every file in public/ redirect to /login with no leaked body', async () => {
  const srv = await startTestServer();
  try {
    const publicPaths = listPublicFiles(publicDir).map((p) => encodeURI(p));
    assert.ok(publicPaths.length > 0, 'Expected extracted files in public/');
    const paths = ['/', '/index.html', '/assets/index.js', '/assets/index.css', '/api/benchmark/meta', ...publicPaths];

    for (const targetPath of paths) {
      const res = await fetch(`${srv.baseUrl}${targetPath}`, { redirect: 'manual' });
      const body = await res.text();
      assert.equal(res.status, 302, `Expected 302 for anonymous ${targetPath}, got ${res.status}`);
      assert.equal(res.headers.get('location'), '/login', `Expected Location /login for ${targetPath}`);
      assert.match(res.headers.get('cache-control') || '', /no-store/);
      assert.equal(body, '', `Expected empty body on redirect for ${targetPath}`);
    }
  } finally {
    await srv.close();
  }
});

test('login flow, cookie hygiene, CSRF, origin checks, and logout revocation', async () => {
  const srv = await startTestServer();
  try {
    const loginGet = await fetch(`${srv.baseUrl}/login`, { redirect: 'manual' });
    assert.equal(loginGet.status, 200);
    assert.match(loginGet.headers.get('content-security-policy') || '', /default-src 'none'/);
    const loginHtml = await loginGet.text();
    const csrf = extractCsrf(loginHtml);
    const initialCookies = mergeCookies('', loginGet.headers.getSetCookie());

    // Wrong password -> 401 with generic alert
    const badLogin = await fetch(`${srv.baseUrl}/login`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        origin: srv.baseUrl,
        cookie: initialCookies,
      },
      body: new URLSearchParams({ _csrf: csrf, username: 'presenter', password: 'wrong' }),
    });
    assert.equal(badLogin.status, 401);
    const badHtml = await badLogin.text();
    assert.match(badHtml, /role="alert"/);
    const nextCsrf = extractCsrf(badHtml);
    const updatedCookies = mergeCookies(initialCookies, badLogin.headers.getSetCookie());

    // Missing CSRF -> 403
    const noCsrf = await fetch(`${srv.baseUrl}/login`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        origin: srv.baseUrl,
        cookie: updatedCookies,
      },
      body: new URLSearchParams({ username: 'presenter', password: 'correct-horse-battery-staple' }),
    });
    assert.equal(noCsrf.status, 403);

    // Cross-origin POST -> 403
    const crossOrigin = await fetch(`${srv.baseUrl}/login`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        origin: 'https://evil.example',
        cookie: updatedCookies,
      },
      body: new URLSearchParams({
        _csrf: nextCsrf,
        username: 'presenter',
        password: 'correct-horse-battery-staple',
      }),
    });
    assert.equal(crossOrigin.status, 403);

    // Forged cookie rejected
    const forged = await fetch(`${srv.baseUrl}/`, {
      redirect: 'manual',
      headers: { cookie: 'gdg_presentation_session=eyJpZCI6ImZvcmdlZCJ9; gdg_presentation_session.sig=invalid' },
    });
    assert.equal(forged.status, 302);

    // Valid login -> 303 /
    const goodLogin = await fetch(`${srv.baseUrl}/login`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        origin: srv.baseUrl,
        cookie: updatedCookies,
      },
      body: new URLSearchParams({
        _csrf: nextCsrf,
        username: 'presenter',
        password: 'correct-horse-battery-staple',
      }),
    });
    assert.equal(goodLogin.status, 303);
    assert.equal(goodLogin.headers.get('location'), '/');

    const setCookies = goodLogin.headers.getSetCookie();
    assert.ok(setCookies.length > 0, 'Expected session Set-Cookie headers');
    for (const sc of setCookies) {
      assert.match(sc, /httponly/i);
      assert.match(sc, /samesite=strict/i);
      assert.doesNotMatch(sc, /correct-horse-battery-staple/);
      assert.doesNotMatch(sc, /presenter/);
    }

    const authCookie = mergeCookies(updatedCookies, setCookies);
    const authedHome = await fetch(`${srv.baseUrl}/`, {
      redirect: 'manual',
      headers: { cookie: authCookie },
    });
    assert.equal(authedHome.status, 200);
    assert.match(await authedHome.text(), /PROTECTED_HOME/);

    const authedDeck = await fetch(`${srv.baseUrl}/assets/deck.json`, {
      redirect: 'manual',
      headers: { cookie: authCookie },
    });
    assert.equal(authedDeck.status, 200);

    // Benchmark API: cross-origin rejected, authenticated same-origin returns real matching word counts
    const badBench = await fetch(`${srv.baseUrl}/api/benchmark`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'content-type': 'application/json',
        origin: 'https://evil.example',
        cookie: authCookie,
      },
      body: JSON.stringify({ size: 'small' }),
    });
    assert.equal(badBench.status, 403);

    const goodBench = await fetch(`${srv.baseUrl}/api/benchmark`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'content-type': 'application/json',
        origin: srv.baseUrl,
        cookie: authCookie,
      },
      body: JSON.stringify({ size: 'small' }),
    });
    assert.equal(goodBench.status, 200);
    const benchJson = await goodBench.json();
    assert.equal(benchJson.allMatch, true);
    assert.equal(benchJson.results.length, 3);
    assert.ok(benchJson.wordCount > 100000);
    for (const r of benchJson.results) {
      assert.equal(r.words, benchJson.wordCount);
      assert.ok(typeof r.ms === 'number' && r.ms > 0);
    }

    // Cross-origin logout rejected
    const badLogout = await fetch(`${srv.baseUrl}/logout`, {
      method: 'POST',
      redirect: 'manual',
      headers: { origin: 'https://evil.example', cookie: authCookie },
    });
    assert.equal(badLogout.status, 403);

    // Valid logout revokes server-side session even if old cookie is replayed
    const logout = await fetch(`${srv.baseUrl}/logout`, {
      method: 'POST',
      redirect: 'manual',
      headers: { origin: srv.baseUrl, cookie: authCookie },
    });
    assert.equal(logout.status, 303);
    assert.equal(logout.headers.get('location'), '/login');

    const replay = await fetch(`${srv.baseUrl}/`, {
      redirect: 'manual',
      headers: { cookie: authCookie },
    });
    assert.equal(replay.status, 302);
    assert.equal(replay.headers.get('location'), '/login');
  } finally {
    await srv.close();
  }
});

test('5 consecutive failures trigger 429 with positive Retry-After', async () => {
  const srv = await startTestServer();
  try {
    let loginRes = await fetch(`${srv.baseUrl}/login`, { redirect: 'manual' });
    let csrf = extractCsrf(await loginRes.text());
    let cookies = mergeCookies('', loginRes.headers.getSetCookie());

    for (let attempt = 1; attempt <= 5; attempt += 1) {
      const res = await fetch(`${srv.baseUrl}/login`, {
        method: 'POST',
        redirect: 'manual',
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          origin: srv.baseUrl,
          cookie: cookies,
        },
        body: new URLSearchParams({ _csrf: csrf, username: 'presenter', password: `wrong-${attempt}` }),
      });
      cookies = mergeCookies(cookies, res.headers.getSetCookie());
      const html = await res.text();
      csrf = extractCsrf(html);
      if (attempt < 5) {
        assert.equal(res.status, 401);
      } else {
        assert.equal(res.status, 429);
        const retryAfter = Number(res.headers.get('retry-after'));
        assert.ok(Number.isFinite(retryAfter) && retryAfter > 0, 'Expected positive Retry-After header');
      }
    }
  } finally {
    await srv.close();
  }
});

test('session expiry invalidates active session', async (t) => {
  t.mock.timers.enable({ apis: ['Date'] });
  const srv = await startTestServer();
  try {
    const loginGet = await fetch(`${srv.baseUrl}/login`, { redirect: 'manual' });
    const csrf = extractCsrf(await loginGet.text());
    const initialCookies = mergeCookies('', loginGet.headers.getSetCookie());

    const goodLogin = await fetch(`${srv.baseUrl}/login`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        origin: srv.baseUrl,
        cookie: initialCookies,
      },
      body: new URLSearchParams({
        _csrf: csrf,
        username: 'presenter',
        password: 'correct-horse-battery-staple',
      }),
    });
    const authCookie = mergeCookies(initialCookies, goodLogin.headers.getSetCookie());

    const beforeExpiry = await fetch(`${srv.baseUrl}/`, {
      redirect: 'manual',
      headers: { cookie: authCookie },
    });
    assert.equal(beforeExpiry.status, 200);

    // Advance beyond 8h TTL
    t.mock.timers.tick(8 * 60 * 60 * 1000 + 1000);

    const afterExpiry = await fetch(`${srv.baseUrl}/`, {
      redirect: 'manual',
      headers: { cookie: authCookie },
    });
    assert.equal(afterExpiry.status, 302);
    assert.equal(afterExpiry.headers.get('location'), '/login');
  } finally {
    await srv.close();
  }
});

test('TRUST_PROXY=1 with x-forwarded-proto: https emits Secure cookie', async () => {
  const srv = await startTestServer({ trustProxy: true });
  try {
    const res = await fetch(`${srv.baseUrl}/login`, {
      redirect: 'manual',
      headers: { 'x-forwarded-proto': 'https' },
    });
    assert.equal(res.status, 200);
    const setCookies = res.headers.getSetCookie();
    assert.ok(setCookies.length > 0, 'Expected Set-Cookie headers');
    assert.ok(
      setCookies.some((c) => /;\s*secure\b/i.test(c)),
      `Expected Secure attribute in Set-Cookie, got: ${setCookies.join(', ')}`
    );
  } finally {
    await srv.close();
  }
});

test('.env credentials win over an OS-provided USERNAME', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gdg-env-'));
  const file = path.join(dir, '.env');
  fs.writeFileSync(file, "USERNAME=presenter\nPASS='Secret#2026$'\nPORT=4321\n");
  const prev = { USERNAME: process.env.USERNAME, PASS: process.env.PASS, PORT: process.env.PORT };
  process.env.USERNAME = 'os-login-name';
  process.env.PASS = 'stale';
  process.env.PORT = '1234';
  try {
    loadEnv(file);
    assert.equal(process.env.USERNAME, 'presenter');
    assert.equal(process.env.PASS, 'Secret#2026$');
    assert.equal(process.env.PORT, '1234', 'non-credential keys keep normal precedence');
  } finally {
    for (const [k, v] of Object.entries(prev)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('login works behind a TLS-terminating proxy (https Origin, plain http to Node)', async () => {
  const srv = await startTestServer();
  try {
    const page = await fetch(`${srv.baseUrl}/login`);
    const cookie = mergeCookies('', page.headers.getSetCookie());
    const csrf = extractCsrf(await page.text());
    const res = await fetch(`${srv.baseUrl}/login`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        cookie,
        origin: srv.baseUrl.replace('http://', 'https://'),
      },
      body: new URLSearchParams({ _csrf: csrf, username: 'presenter', password: 'correct-horse-battery-staple' }),
    });
    assert.equal(res.status, 303);
    assert.equal(res.headers.get('location'), '/');
  } finally {
    await srv.close();
  }
});
