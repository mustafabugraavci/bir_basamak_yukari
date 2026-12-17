import fs from 'node:fs';
import { parseEnv } from 'node:util';

// The operating system already defines USERNAME (Linux desktops, Windows), and
// Node's own loader never overrides existing variables, so the login silently
// expected the OS account name instead of the .env value. For the credential
// keys, the value written in .env always wins.
const FILE_WINS = new Set(['USERNAME', 'PASS']);

export function loadEnv(file = '.env') {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch (error) {
    if (error && error.code === 'ENOENT') return;
    throw error;
  }
  for (const [key, value] of Object.entries(parseEnv(text))) {
    if (FILE_WINS.has(key) || process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}
