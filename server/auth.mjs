import crypto from 'node:crypto';
import express from 'express';
import cookieSession from 'cookie-session';
import { loginPage, loginStyles } from './login-page.mjs';

const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const LOGIN_CSP = "default-src 'none'; style-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'";

function sha256(value) {
  return crypto.createHash('sha256').update(String(value), 'utf8').digest();
}

function safeEqual(a, b) {
  return crypto.timingSafeEqual(sha256(a), sha256(b));
}

function getExpectedOrigin(req) {
  const host = req.get('host');
  if (!host) return null;
  const proto = req.protocol || 'http';
  return `${proto}://${host}`;
}

function isSameOrigin(req) {
  const origin = req.get('origin');
  const expected = getExpectedOrigin(req);
  return Boolean(origin && expected && origin === expected);
}

export function createAuth(options = {}) {
  const username = options.username ?? process.env.USERNAME;
  const password = options.password ?? process.env.PASS;
  const trustProxy = options.trustProxy ?? process.env.TRUST_PROXY === '1';

  if (!username || !password) {
    throw new Error('Authentication requires USERNAME and PASS environment variables.');
  }

  const secretKey = crypto.randomBytes(32).toString('hex');
  const activeSessions = new Map();
  const failedAttempts = new Map();

  const app = express();
  app.disable('x-powered-by');
  if (trustProxy) {
    app.set('trust proxy', 1);
  }

  app.use((req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  app.use(
    cookieSession({
      name: 'gdg_presentation_session',
      keys: [secretKey],
      maxAge: SESSION_TTL_MS,
      httpOnly: true,
      sameSite: 'strict',
    })
  );

  app.use((req, res, next) => {
    if (req.secure) {
      req.sessionOptions.secure = true;
    }
    next();
  });

  function getValidSession(req) {
    const sid = req.session?.id;
    if (!sid || typeof sid !== 'string') return null;
    const expiresAt = activeSessions.get(sid);
    if (!expiresAt || expiresAt <= Date.now()) {
      activeSessions.delete(sid);
      return null;
    }
    return sid;
  }

  function ensureCsrf(req) {
    if (!req.session.csrf || typeof req.session.csrf !== 'string') {
      req.session.csrf = crypto.randomBytes(32).toString('hex');
    }
    return req.session.csrf;
  }

  function getRateState(ip) {
    const now = Date.now();
    const record = failedAttempts.get(ip);
    if (!record) return null;
    if (record.blockedUntil && record.blockedUntil > now) {
      return { blocked: true, retryAfter: Math.max(1, Math.ceil((record.blockedUntil - now) / 1000)) };
    }
    if (record.windowStart + RATE_WINDOW_MS <= now) {
      failedAttempts.delete(ip);
      return null;
    }
    return { blocked: false, record };
  }

  function recordFailure(ip) {
    const now = Date.now();
    const current = failedAttempts.get(ip);
    if (!current || current.windowStart + RATE_WINDOW_MS <= now) {
      failedAttempts.set(ip, { count: 1, windowStart: now, blockedUntil: 0 });
      return;
    }
    current.count += 1;
    if (current.count >= MAX_ATTEMPTS) {
      current.blockedUntil = now + RATE_WINDOW_MS;
    }
  }

  app.get('/login.css', (req, res) => {
    res.setHeader('Content-Security-Policy', LOGIN_CSP);
    res.type('text/css; charset=utf-8').send(loginStyles);
  });

  app.get('/login', (req, res) => {
    if (getValidSession(req)) {
      return res.redirect(303, '/');
    }
    const csrf = ensureCsrf(req);
    res.setHeader('Content-Security-Policy', LOGIN_CSP);
    res.type('text/html; charset=utf-8').send(loginPage(csrf));
  });

  app.post('/login', express.urlencoded({ extended: false, limit: '4kb' }), (req, res) => {
    res.setHeader('Content-Security-Policy', LOGIN_CSP);

    if (!isSameOrigin(req)) {
      return res.status(403).type('text/plain; charset=utf-8').send('Forbidden');
    }

    const ip = req.ip || 'unknown';
    const rate = getRateState(ip);
    if (rate?.blocked) {
      res.setHeader('Retry-After', String(rate.retryAfter));
      const csrf = ensureCsrf(req);
      return res
        .status(429)
        .type('text/html; charset=utf-8')
        .send(loginPage(csrf, 'Çok fazla hatalı deneme yapıldı. Lütfen daha sonra tekrar deneyin.'));
    }

    const submittedCsrf = typeof req.body?._csrf === 'string' ? req.body._csrf : '';
    const expectedCsrf = typeof req.session?.csrf === 'string' ? req.session.csrf : '';
    if (!submittedCsrf || !expectedCsrf || !safeEqual(submittedCsrf, expectedCsrf)) {
      return res.status(403).type('text/plain; charset=utf-8').send('Invalid CSRF token');
    }

    const submittedUser = typeof req.body?.username === 'string' ? req.body.username : '';
    const submittedPass = typeof req.body?.password === 'string' ? req.body.password : '';
    const userOk = safeEqual(submittedUser, username);
    const passOk = safeEqual(submittedPass, password);

    if (!userOk || !passOk) {
      recordFailure(ip);
      const updated = getRateState(ip);
      const nextCsrf = crypto.randomBytes(32).toString('hex');
      req.session.csrf = nextCsrf;
      if (updated?.blocked) {
        res.setHeader('Retry-After', String(updated.retryAfter));
        return res
          .status(429)
          .type('text/html; charset=utf-8')
          .send(loginPage(nextCsrf, 'Çok fazla hatalı deneme yapıldı. Lütfen daha sonra tekrar deneyin.'));
      }
      return res
        .status(401)
        .type('text/html; charset=utf-8')
        .send(loginPage(nextCsrf, 'Kullanıcı adı veya şifre hatalı.'));
    }

    failedAttempts.delete(ip);
    const sessionId = crypto.randomBytes(32).toString('hex');
    activeSessions.set(sessionId, Date.now() + SESSION_TTL_MS);
    req.session = { id: sessionId };
    return res.redirect(303, '/');
  });

  app.post('/logout', (req, res) => {
    if (!isSameOrigin(req)) {
      return res.status(403).type('text/plain; charset=utf-8').send('Forbidden');
    }
    const sid = req.session?.id;
    if (sid) {
      activeSessions.delete(sid);
    }
    req.session = null;
    return res.redirect(303, '/login');
  });

  app.use((req, res, next) => {
    if (getValidSession(req)) {
      return next();
    }
    res.status(302).setHeader('Location', '/login');
    return res.end();
  });

  return app;
}
