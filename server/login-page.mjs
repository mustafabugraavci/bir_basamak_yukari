export const loginStyles = `:root {
  color-scheme: dark;
  --surface: #13171e;
  --raised: #1c222c;
  --raised-2: #252d3a;
  --text: #f1f3f6;
  --muted: #a8b2c1;
  --accent: #eba84d;
  --accent-ink: #15120c;
  --danger: #f08074;
  --danger-wash: #2b1c1b;
  --border: #313a48;
  --r: 12px;
  --control-r: 8px;
}

@media (prefers-color-scheme: light) {
  :root {
    color-scheme: light;
    --surface: #f7f6f2;
    --raised: #eeece5;
    --raised-2: #e3e0d6;
    --text: #171c24;
    --muted: #4d5665;
    --accent: #a65a0b;
    --accent-ink: #fffdf9;
    --danger: #a83328;
    --danger-wash: #f6e8e6;
    --border: #d4d0c5;
  }
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  min-height: 100%;
  background: var(--surface);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}

main {
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.card {
  width: 100%;
  max-width: 400px;
  background: var(--raised);
  border: 1px solid var(--border);
  border-radius: var(--r);
  padding: 32px;
}

.eyebrow {
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}

h1 {
  margin: 0 0 8px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 30px;
  line-height: 1.15;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.subtitle {
  margin: 0 0 24px;
  font-size: 14.5px;
  line-height: 1.5;
  color: var(--muted);
}

.alert {
  margin: 0 0 20px;
  padding: 12px 14px;
  border-radius: var(--control-r);
  border: 1px solid var(--danger);
  background: var(--danger-wash);
  color: var(--danger);
  font-size: 14px;
  line-height: 1.45;
}

.field {
  margin-bottom: 16px;
}

label {
  display: block;
  margin-bottom: 6px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text);
}

input {
  width: 100%;
  height: 48px;
  padding: 0 14px;
  border-radius: var(--control-r);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-size: 16px;
  outline: none;
}

input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent);
}

button {
  width: 100%;
  height: 48px;
  margin-top: 8px;
  border: 0;
  border-radius: var(--control-r);
  background: var(--accent);
  color: var(--accent-ink);
  font-size: 15.5px;
  font-weight: 700;
  cursor: pointer;
}

button:hover {
  opacity: 0.92;
}

button:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 2px;
}
`;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function loginPage(csrfToken, error = '') {
  const errorBlock = error
    ? `<p class="alert" role="alert">${escapeHtml(error)}</p>`
    : '';

  return `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta name="theme-color" content="#13171e">
  <title>Giriş · Bir Basamak Yukarı</title>
  <link rel="stylesheet" href="/login.css">
</head>
<body>
  <main>
    <section class="card" aria-labelledby="login-title">
      <p class="eyebrow">Google Developer Group</p>
      <h1 id="login-title">Bir Basamak Yukarı</h1>
      <p class="subtitle">Sunumu görüntülemek için kimlik bilgilerinizi girin.</p>
      ${errorBlock}
      <form method="post" action="/login" autocomplete="on">
        <input type="hidden" name="_csrf" value="${escapeHtml(csrfToken)}">
        <div class="field">
          <label for="username">Kullanıcı adı</label>
          <input id="username" name="username" type="text" autocomplete="username" maxlength="1024" required autofocus>
        </div>
        <div class="field">
          <label for="password">Şifre</label>
          <input id="password" name="password" type="password" autocomplete="current-password" maxlength="1024" required>
        </div>
        <button type="submit">Giriş yap</button>
      </form>
    </section>
  </main>
</body>
</html>`;
}
