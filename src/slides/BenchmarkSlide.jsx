import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle,
  Code,
  Play,
  TerminalWindow,
  Timer,
  WarningCircle,
} from '@phosphor-icons/react';

const NUMBER_FMT = new Intl.NumberFormat('tr-TR');
const MS_FMT = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const RATIO_FMT = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function formatBytes(bytes) {
  if (!bytes) return '';
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

export function BenchmarkSlide({ isPrint = false }) {
  const [meta, setMeta] = useState(null);
  const [selectedSize, setSelectedSize] = useState('medium');
  const [activeLang, setActiveLang] = useState('asm');
  const [running, setRunning] = useState(false);
  const [runData, setRunData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isPrint) return undefined;
    const controller = new AbortController();
    fetch('/api/benchmark/meta', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setMeta(data))
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError('Benchmark kaynak bilgileri yüklenemedi.');
      });
    return () => controller.abort();
  }, [isPrint]);

  const runBenchmark = useCallback(
    async (sizeOverride) => {
      const targetSize = sizeOverride || selectedSize;
      setRunning(true);
      setError('');
      try {
        const res = await fetch('/api/benchmark', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ size: targetSize }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || `HTTP ${res.status}`);
        }
        setRunData(data);
      } catch (err) {
        setError(err.message || 'Canlı ölçüm çalıştırılamadı.');
      } finally {
        setRunning(false);
      }
    },
    [selectedSize]
  );

  const languages = meta?.languages || [
    { id: 'asm', label: 'Assembly', detail: 'x86-64 Linux · doğrudan syscall', filename: 'wc_asm.s', codeLines: 75, code: '' },
    { id: 'c', label: 'C (gcc -O2)', detail: 'ISO C · 64 KB fread tamponu', filename: 'wc_c.c', codeLines: 25, code: '' },
    { id: 'python', label: 'Python 3', detail: 'CPython · yüksek seviye soyutlama', filename: 'wc_py.py', codeLines: 3, code: '' },
  ];

  const datasets = meta?.datasets || [
    { id: 'small', label: '1 MB' },
    { id: 'medium', label: '10 MB' },
    { id: 'large', label: '25 MB' },
  ];

  const currentLang = languages.find((l) => l.id === activeLang) || languages[0];
  const resultsById = new Map((runData?.results || []).map((r) => [r.id, r]));
  const maxMs = runData ? Math.max(...runData.results.map((r) => r.ms), 0.01) : 0;
  const minMs = runData ? Math.min(...runData.results.map((r) => r.ms)) : 0;

  return (
    <article className="slide slide-benchmark">
      <header className="slide-heading">
        <div className="slide-heading-row">
          <div>
            <p className="eyebrow">CANLI KARŞILAŞTIRMA · GERÇEK ÇALIŞTIRMA</p>
            <h2>Bir dosyadaki kelimeleri saymak: Assembly, C ve Python</h2>
          </div>

          <div className="bench-toolbar">
            <div className="bench-sizes" role="group" aria-label="Test dosyası boyutu">
              {datasets.map((ds) => (
                <button
                  type="button"
                  key={ds.id}
                  className={`bench-size-btn ${selectedSize === ds.id ? 'is-active' : ''}`}
                  onClick={() => setSelectedSize(ds.id)}
                  disabled={running}
                >
                  {ds.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn-primary bench-run-btn"
              onClick={() => runBenchmark()}
              disabled={running}
            >
              <Play size={16} weight="fill" aria-hidden="true" />
              <span>{running ? 'Ölçülüyor…' : 'Canlı Çalıştır'}</span>
            </button>
          </div>
        </div>
      </header>

      {error ? (
        <div className="bench-alert" role="alert">
          <WarningCircle size={18} weight="regular" className="danger-icon" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="bench-layout">
        <section className="bench-results-panel" aria-label="Canlı çalışma süresi karşılaştırması">
          <div className="bench-panel-head">
            <div className="bench-panel-title">
              <Timer size={18} weight="regular" className="accent-icon" aria-hidden="true" />
              <h3>Süre ve kod satırı karşılaştırması</h3>
            </div>
            {runData ? (
              <span className="bench-arch tabular">
                {formatBytes(runData.fileBytes)} · {runData.arch}
              </span>
            ) : meta ? (
              <span className="bench-arch tabular">{meta.arch}</span>
            ) : null}
          </div>

          <div className="bench-rows">
            {languages.map((lang) => {
              const res = resultsById.get(lang.id);
              const pct = res && maxMs > 0 ? Math.max(6, Math.round((res.ms / maxMs) * 100)) : 0;
              const isFastest = Boolean(res && res.ms === minMs);
              const ratio = res && minMs > 0 ? res.ms / minMs : null;

              return (
                <button
                  type="button"
                  key={lang.id}
                  className={`bench-row ${activeLang === lang.id ? 'is-selected' : ''} ${isFastest ? 'is-fastest' : ''}`}
                  onClick={() => setActiveLang(lang.id)}
                >
                  <div className="bench-row-top">
                    <div className="bench-lang-meta">
                      <span className="bench-lang-name">{lang.label}</span>
                      <span className="bench-line-pill tabular">{lang.codeLines} satır</span>
                    </div>
                    <div className="bench-time-group tabular">
                      {res ? (
                        <>
                          <span className="bench-ms">{MS_FMT.format(res.ms)} ms</span>
                          <span className="bench-ratio">
                            {isFastest ? 'en hızlı' : `${RATIO_FMT.format(ratio)}×`}
                          </span>
                        </>
                      ) : (
                        <span className="bench-pending">—</span>
                      )}
                    </div>
                  </div>

                  <div className="bench-bar-track" aria-hidden="true">
                    <div
                      className={`bench-bar-fill ${isFastest ? 'is-accent' : ''}`}
                      style={{ width: res ? `${pct}%` : '0%' }}
                    />
                  </div>

                  <p className="bench-lang-detail">{lang.detail}</p>
                </button>
              );
            })}
          </div>

          <div className={`bench-verdict ${runData ? 'has-result' : ''}`} aria-live="polite">
            {runData ? (
              <>
                <CheckCircle size={20} weight="fill" className="accent-icon" aria-hidden="true" />
                <p>
                  <strong>{NUMBER_FMT.format(runData.wordCount)} kelime</strong> —{' '}
                  {runData.allMatch
                    ? 'üç gerçek program da aynı dosyada birebir aynı sonucu verdi.'
                    : 'sonuçlar farklılaştı.'}
                </p>
              </>
            ) : (
              <>
                <TerminalWindow size={20} weight="regular" className="accent-icon" aria-hidden="true" />
                <p>
                  Sunucuda derlenmiş <strong>wc_asm</strong>, <strong>wc_c</strong> ve{' '}
                  <strong>wc_py.py</strong> gerçek dosya üzerinde canlı çalıştırılır.
                </p>
              </>
            )}
          </div>
        </section>

        <section className="bench-code-panel" aria-label="Kaynak kod inceleyici">
          <div className="bench-code-head">
            <div className="bench-tabs" role="tablist" aria-label="Programlama dili kaynak kodu">
              {languages.map((lang) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeLang === lang.id}
                  key={lang.id}
                  className={`bench-tab ${activeLang === lang.id ? 'is-active' : ''}`}
                  onClick={() => setActiveLang(lang.id)}
                >
                  <Code size={15} weight="regular" aria-hidden="true" />
                  <span>{lang.label}</span>
                  <span className="bench-tab-count tabular">{lang.codeLines}</span>
                </button>
              ))}
            </div>
            <span className="bench-filename">{currentLang.filename}</span>
          </div>

          <pre className="bench-code-body" tabIndex={0}>
            <code>{currentLang.code || '// Kaynak kod yükleniyor...'}</code>
          </pre>
        </section>
      </div>
    </article>
  );
}
