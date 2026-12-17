const target = process.argv[2];

if (!target) {
  console.error('Usage: npm run check:auth -- https://<your-domain-or-local-url>');
  process.exit(1);
}

const base = target.replace(/\/+$/, '');
const paths = [
  '/',
  '/#slide-2',
  '/index.html',
  '/assets/deck.json',
  '/api/benchmark/meta',
  '/slides/slide-01.jpg',
  '/slides/slide-15.jpg',
  '/Bir%20Basamak%20Yukari.pptx',
];

let failed = false;

for (const p of paths) {
  const res = await fetch(`${base}${p}`, { redirect: 'manual' });
  const loc = res.headers.get('location') || '';
  const ok = [302, 303, 307, 308].includes(res.status) && loc.endsWith('/login');
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${res.status}  ${p}  -> ${loc}`);
  if (!ok) failed = true;
}

process.exit(failed ? 1 : 0);
