import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import express from 'express';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const benchDir = path.resolve(__dirname, '../bench');

const DATASETS = {
  small: { id: 'small', label: '1 MB', file: path.join(benchDir, 'data', 'small.txt') },
  medium: { id: 'medium', label: '10 MB', file: path.join(benchDir, 'data', 'medium.txt') },
  large: { id: 'large', label: '25 MB', file: path.join(benchDir, 'data', 'large.txt') },
};

function isSameOrigin(req) {
  const origin = req.get('origin');
  const host = req.get('host');
  if (!origin || !host) return false;
  const proto = req.protocol || 'http';
  return origin === `${proto}://${host}`;
}

function countNonEmptyLines(code) {
  return code
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0).length;
}

function getAsmSourcePath() {
  return process.arch === 'arm64'
    ? path.join(benchDir, 'wc_asm_aarch64.s')
    : path.join(benchDir, 'wc_asm.s');
}

function readMeta() {
  const asmSrcPath = getAsmSourcePath();
  const cSrcPath = path.join(benchDir, 'wc_c.c');
  const pySrcPath = path.join(benchDir, 'wc_py.py');
  const asmBinPath = path.join(benchDir, 'wc_asm');
  const cBinPath = path.join(benchDir, 'wc_c');

  const asmCode = fs.readFileSync(asmSrcPath, 'utf8');
  const cCode = fs.readFileSync(cSrcPath, 'utf8');
  const pyCode = fs.readFileSync(pySrcPath, 'utf8');

  const languages = [
    {
      id: 'asm',
      label: 'Assembly',
      detail: process.arch === 'arm64' ? 'ARM64 Linux · doğrudan syscall' : 'x86-64 Linux · doğrudan syscall',
      filename: path.basename(asmSrcPath),
      code: asmCode,
      totalLines: asmCode.trimEnd().split('\n').length,
      codeLines: countNonEmptyLines(asmCode),
      binaryBytes: fs.existsSync(asmBinPath) ? fs.statSync(asmBinPath).size : null,
      ready: fs.existsSync(asmBinPath),
    },
    {
      id: 'c',
      label: 'C (gcc -O2)',
      detail: 'ISO C · 64 KB fread tamponu',
      filename: 'wc_c.c',
      code: cCode,
      totalLines: cCode.trimEnd().split('\n').length,
      codeLines: countNonEmptyLines(cCode),
      binaryBytes: fs.existsSync(cBinPath) ? fs.statSync(cBinPath).size : null,
      ready: fs.existsSync(cBinPath),
    },
    {
      id: 'python',
      label: 'Python 3',
      detail: 'CPython · yüksek seviye soyutlama',
      filename: 'wc_py.py',
      code: pyCode,
      totalLines: pyCode.trimEnd().split('\n').length,
      codeLines: countNonEmptyLines(pyCode),
      binaryBytes: fs.statSync(pySrcPath).size,
      ready: true,
    },
  ];

  const datasets = Object.values(DATASETS).map((ds) => ({
    id: ds.id,
    label: ds.label,
    bytes: fs.existsSync(ds.file) ? fs.statSync(ds.file).size : null,
    ready: fs.existsSync(ds.file),
  }));

  return {
    arch: process.arch,
    languages,
    datasets,
  };
}

async function timeCommand(cmd, args) {
  const start = process.hrtime.bigint();
  const { stdout } = await execFileAsync(cmd, args, {
    timeout: 5000,
    maxBuffer: 4096,
    windowsHide: true,
  });
  const end = process.hrtime.bigint();
  const ms = Number(end - start) / 1e6;
  const words = Number.parseInt(stdout.trim(), 10);
  if (!Number.isFinite(words)) {
    throw new Error(`Invalid word count output from ${cmd}: ${stdout}`);
  }
  return { ms: Math.round(ms * 100) / 100, words };
}

export function createBenchmarkRouter(options = {}) {
  const app = express();
  app.disable('x-powered-by');
  if (options.trustProxy ?? process.env.TRUST_PROXY === '1') {
    app.set('trust proxy', 1);
  }
  let running = false;

  app.get('/api/benchmark/meta', (req, res) => {
    try {
      return res.json(readMeta());
    } catch (error) {
      return res.status(500).json({ error: 'Benchmark kaynak dosyaları okunamadı.' });
    }
  });

  app.post('/api/benchmark', express.json({ limit: '1kb' }), async (req, res) => {
    if (!isSameOrigin(req)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    if (running) {
      return res.status(429).json({ error: 'Bir ölçüm zaten çalışıyor, lütfen bekleyin.' });
    }

    const sizeKey = typeof req.body?.size === 'string' && DATASETS[req.body.size] ? req.body.size : 'medium';
    const dataset = DATASETS[sizeKey];
    const asmBin = path.join(benchDir, 'wc_asm');
    const cBin = path.join(benchDir, 'wc_c');
    const pyScript = path.join(benchDir, 'wc_py.py');

    if (!fs.existsSync(dataset.file) || !fs.existsSync(asmBin) || !fs.existsSync(cBin)) {
      return res.status(503).json({ error: 'Benchmark ikilileri hazır değil. "npm run build:bench" çalıştırın.' });
    }

    running = true;
    try {
      // Warm OS page cache once so all three languages read on equal footing
      const fileBytes = fs.statSync(dataset.file).size;
      fs.readFileSync(dataset.file);

      const runners = [
        { id: 'asm', label: 'Assembly', cmd: asmBin, args: [dataset.file] },
        { id: 'c', label: 'C (gcc -O2)', cmd: cBin, args: [dataset.file] },
        { id: 'python', label: 'Python 3', cmd: 'python3', args: [pyScript, dataset.file] },
      ];

      const results = [];
      for (const runner of runners) {
        const timing = await timeCommand(runner.cmd, runner.args);
        results.push({
          id: runner.id,
          label: runner.label,
          ms: timing.ms,
          words: timing.words,
        });
      }

      const wordCount = results[0].words;
      const allMatch = results.every((r) => r.words === wordCount);

      return res.json({
        size: sizeKey,
        sizeLabel: dataset.label,
        fileBytes,
        arch: process.arch,
        executedAt: new Date().toISOString(),
        wordCount,
        allMatch,
        results,
      });
    } catch (error) {
      return res.status(500).json({ error: 'Canlı ölçüm çalıştırılırken bir hata oluştu.' });
    } finally {
      running = false;
    }
  });

  return app;
}
