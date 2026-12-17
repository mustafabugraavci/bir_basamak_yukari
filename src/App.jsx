import React, { Component, useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CornersIn,
  CornersOut,
  ClockCounterClockwise,
  Compass,
  DownloadSimple,
  Image as ImageIcon,
  List,
  Moon,
  SignOut,
  Sparkle,
  Stairs,
  Sun,
  X,
} from '@phosphor-icons/react';
import { Slide } from './slides/Slide.jsx';
import { CHAPTERS, SLIDE_TITLES, getChapterForSlide } from './slides/chapters.js';

const THEME_STORAGE_KEY = 'theme';
// Every slide is laid out on a fixed 16:9 canvas and scaled to the screen, so a
// projector, a laptop and a TV all show the same composition at full size.
const CANVAS_W = 1366;
const CANVAS_H = 768;
const CANVAS_QUERY = '(min-width: 768px) and (orientation: landscape)';
const HOVER_QUERY = '(hover: hover) and (pointer: fine)';
const CHROME_IDLE_MS = 2600;

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia?.(query).matches ?? false);
  useEffect(() => {
    const mql = window.matchMedia?.(query);
    if (!mql) return undefined;
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

function StepProgress({ current, total }) {
  return (
    <ol className="step-progress" aria-hidden="true">
      {Array.from({ length: total }, (_, idx) => {
        const num = idx + 1;
        const state = num === current ? 'is-current' : num < current ? 'is-past' : '';
        return <li key={num} className={state} style={{ '--i': idx }} />;
      })}
    </ol>
  );
}
const PPTX_DOWNLOAD_HREF = '/Bir%20Basamak%20Yukari.pptx';

function readInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage read errors
  }
  if (window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

function parseSlideHash(total) {
  const match = window.location.hash.match(/^#slide-(\d+)$/);
  if (!match) return 1;
  const num = Number(match[1]);
  if (!Number.isInteger(num) || num < 1) return 1;
  return total ? Math.min(num, total) : num;
}

function ChapterIcon({ name }) {
  switch (name) {
    case 'clock':
      return <ClockCounterClockwise size={18} weight="regular" aria-hidden="true" />;
    case 'stairs':
      return <Stairs size={18} weight="regular" aria-hidden="true" />;
    case 'sparkle':
      return <Sparkle size={18} weight="regular" aria-hidden="true" />;
    default:
      return <Compass size={18} weight="regular" aria-hidden="true" />;
  }
}

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-shell">
          <div className="error-card">
            <h1>Sunum yüklenirken bir hata oluştu</h1>
            <p>Sayfayı yenileyerek tekrar deneyebilirsiniz.</p>
            <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
              Yenile
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

export function App() {
  const [deck, setDeck] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [reloadCount, setReloadCount] = useState(0);
  const [current, setCurrent] = useState(() => parseSlideHash(16));
  const [theme, setTheme] = useState(readInitialTheme);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [toast, setToast] = useState('');
  const [indexOpen, setIndexOpen] = useState(false);
  const [originalOpen, setOriginalOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [chromeIdle, setChromeIdle] = useState(false);
  const [direction, setDirection] = useState('forward');
  const isCanvas = useMediaQuery(CANVAS_QUERY);
  const canHover = useMediaQuery(HOVER_QUERY);
  const chromeOverlay = isCanvas && canHover;
  const prevSlideRef = useRef(null);

  const stageRef = useRef(null);
  const indexDialogRef = useRef(null);
  const originalDialogRef = useRef(null);

  // Sync theme to DOM + localStorage + theme-color meta
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#f7f6f2' : '#13171e');
    }
  }, [theme]);

  // Fetch deck.json with AbortController and insert live benchmark slide at #8
  useEffect(() => {
    const controller = new AbortController();
    setLoadError('');

    fetch('/assets/deck.json', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const merged = [];
        for (const item of data) {
          if (item.number <= 7) {
            merged.push({ ...item, deckNumber: item.number, number: item.number, originalSlide: item.number });
          } else {
            merged.push({ ...item, deckNumber: item.number, number: item.number + 1, originalSlide: item.number });
          }
          if (item.number === 7) {
            merged.push({ number: 8, kind: 'benchmark', originalSlide: null });
          }
        }
        setDeck(merged);
        setCurrent((prev) => Math.max(1, Math.min(prev, merged.length)));
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setLoadError('Sunum verisi yüklenemedi. Lütfen tekrar deneyin.');
      });

    return () => controller.abort();
  }, [reloadCount]);

  // Sync hash changes
  useEffect(() => {
    const onHashChange = () => {
      if (!deck) return;
      setCurrent(parseSlideHash(deck.length));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [deck]);

  // Sync fullscreen state
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Sync native <dialog> modals
  useEffect(() => {
    const dialog = indexDialogRef.current;
    if (!dialog) return;
    if (indexOpen && !dialog.open) {
      dialog.showModal();
    } else if (!indexOpen && dialog.open) {
      dialog.close();
    }
  }, [indexOpen]);

  useEffect(() => {
    const dialog = originalDialogRef.current;
    if (!dialog) return;
    if (originalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!originalOpen && dialog.open) {
      dialog.close();
    }
  }, [originalOpen]);

  const total = deck?.length || 16;

  // Fit the fixed canvas into the stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !isCanvas) return undefined;
    const fit = () => {
      const { clientWidth: w, clientHeight: h } = stage;
      if (w && h) setScale(Math.min(w / CANVAS_W, h / CANVAS_H));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [isCanvas, chromeOverlay]);

  // Rising or descending entrance, depending on which way the talk moves
  useEffect(() => {
    if (prevSlideRef.current !== null && prevSlideRef.current !== current) {
      setDirection(current > prevSlideRef.current ? 'forward' : 'back');
    }
    prevSlideRef.current = current;
  }, [current]);

  // Presenter mode: controls step aside after a moment without mouse movement.
  // Keyboard and clicker navigation never wakes them.
  useEffect(() => {
    if (!chromeOverlay) {
      setChromeIdle(false);
      return undefined;
    }
    let timer;
    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (document.querySelector('.app-header:hover, .app-footer:hover, dialog[open]')) {
          schedule();
          return;
        }
        setChromeIdle(true);
      }, CHROME_IDLE_MS);
    };
    const wake = () => {
      setChromeIdle(false);
      schedule();
    };
    wake();
    window.addEventListener('mousemove', wake);
    window.addEventListener('pointerdown', wake);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', wake);
      window.removeEventListener('pointerdown', wake);
    };
  }, [chromeOverlay]);

  const goTo = useCallback(
    (nextNumber) => {
      const clamped = Math.max(1, Math.min(total, nextNumber));
      setCurrent(clamped);
      const targetHash = `#slide-${clamped}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
      if (stageRef.current) {
        stageRef.current.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [total]
  );

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (event) => {
      if (indexOpen || originalOpen) return;
      if (document.querySelector('dialog[open]')) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target?.isContentEditable) {
        return;
      }

      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
          event.preventDefault();
          goTo(current + 1);
          break;
        case ' ':
          if (event.target?.closest?.('button, a, summary, [role="button"]')) return;
          event.preventDefault();
          goTo(event.shiftKey ? current - 1 : current + 1);
          break;
        case 'f':
        case 'F':
          event.preventDefault();
          toggleFullscreen();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault();
          goTo(current - 1);
          break;
        case 'Home':
          event.preventDefault();
          goTo(1);
          break;
        case 'End':
          event.preventDefault();
          goTo(total);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [current, total, goTo, indexOpen, originalOpen]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setToast('Tam ekran modu bu tarayıcıda açılamadı.');
    }
  };

  const activeSlide = deck?.find((s) => s.number === current) || null;
  const activeChapter = getChapterForSlide(current);
  const paddedCurrent = String(current).padStart(2, '0');
  const paddedTotal = String(total).padStart(2, '0');
  const originalNum = activeSlide?.originalSlide ?? null;
  const paddedOriginal = originalNum ? String(originalNum).padStart(2, '0') : null;
  const originalSlideSrc = paddedOriginal ? `/slides/slide-${paddedOriginal}.jpg` : null;

  return (
    <>
      <div
        className={[
          'app-shell',
          isCanvas ? 'is-canvas' : '',
          chromeOverlay ? 'chrome-overlay' : '',
          chromeIdle ? 'chrome-idle' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <a className="skip-link" href="#slide-stage">
          Slayta geç
        </a>

        <header className="app-header">
          <div className="header-left">
            <button
              type="button"
              className="brand-btn"
              onClick={() => goTo(1)}
              aria-label="İlk slayta dön: Bir Basamak Yukarı"
            >
              <Stairs size={20} weight="regular" className="accent-icon" aria-hidden="true" />
              <span className="brand-name">Bir Basamak Yukarı</span>
            </button>
          </div>

          <p className="header-center" aria-hidden="true">
            GDG <span>×</span> Mustafa Buğra Avcı
          </p>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
              title={theme === 'dark' ? 'Açık tema' : 'Koyu tema'}
            >
              {theme === 'dark' ? <Sun size={18} weight="regular" /> : <Moon size={18} weight="regular" />}
            </button>

            <button
              type="button"
              className="icon-btn btn-fullscreen"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
              title={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
            >
              {isFullscreen ? <CornersIn size={18} weight="regular" /> : <CornersOut size={18} weight="regular" />}
            </button>

            <button
              type="button"
              className="text-btn"
              onClick={() => setIndexOpen(true)}
              aria-haspopup="dialog"
              aria-label="İçindekiler"
            >
              <List size={18} weight="regular" aria-hidden="true" />
              <span className="btn-label">İçindekiler</span>
            </button>

            <form method="post" action="/logout" className="logout-form">
              <button type="submit" className="icon-btn" aria-label="Çıkış yap" title="Çıkış yap">
                <SignOut size={18} weight="regular" />
              </button>
            </form>
          </div>
        </header>

        <main id="slide-stage" className="stage" ref={stageRef} tabIndex={-1}>
          {loadError ? (
            <div className="error-card">
              <h1>Bağlantı sorunu</h1>
              <p>{loadError}</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setReloadCount((c) => c + 1)}
              >
                Tekrar dene
              </button>
            </div>
          ) : !activeSlide ? (
            <div className="skeleton-wrap" aria-busy="true" aria-label="Sunum yükleniyor">
              <div className="skeleton-bar skeleton-eyebrow" />
              <div className="skeleton-bar skeleton-title" />
              <div className="skeleton-bar skeleton-body" />
            </div>
          ) : (
            <div
              className="deck-canvas"
              style={isCanvas ? { '--k': scale } : undefined}
              data-dir={direction}
              data-slide={activeSlide.number}
            >
              <div className="canvas-atmos" aria-hidden="true" />
              {activeSlide.number !== 1 && activeSlide.number !== total ? (
                <span className="canvas-folio tabular" aria-hidden="true" key={`f${activeSlide.number}`}>
                  {paddedCurrent}
                </span>
              ) : null}
              <div className="slide-wrap" key={activeSlide.number}>
                <Slide slide={activeSlide} />
              </div>
              <div className="canvas-foot" aria-hidden="true">
                <span className="canvas-foot-mark">
                  <Stairs size={15} weight="bold" />
                  Bir Basamak Yukarı
                </span>
                <span className="canvas-foot-chapter">{activeChapter.label}</span>
                <span className="canvas-foot-progress">
                  <StepProgress current={current} total={total} />
                  <span className="canvas-foot-count tabular">
                    {paddedCurrent}
                    <span>/{paddedTotal}</span>
                  </span>
                </span>
              </div>
            </div>
          )}
        </main>

        <footer className="app-footer">
          <div className="footer-chapter">
            <ChapterIcon name={activeChapter.icon} />
            <span>{activeChapter.label}</span>
          </div>

          <nav className="footer-dots" aria-label="Slayt navigasyonu">
            {Array.from({ length: total }, (_, idx) => {
              const num = idx + 1;
              const isActive = num === current;
              const isVisited = num < current;
              return (
                <button
                  type="button"
                  key={num}
                  className={`dot-btn ${isActive ? 'is-active' : ''} ${isVisited ? 'is-visited' : ''}`}
                  onClick={() => goTo(num)}
                  aria-label={`Slayt ${num}: ${SLIDE_TITLES[num] || ''}`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  <span className="dot-pill" />
                </button>
              );
            })}
          </nav>

          <div className="footer-controls">
            <span className="slide-counter tabular" aria-live="polite">
              {paddedCurrent} / {paddedTotal}
            </span>
            <div className="nav-pair">
              <button
                type="button"
                className="nav-btn"
                onClick={() => goTo(current - 1)}
                disabled={current <= 1}
                aria-label="Önceki slayt"
              >
                <ArrowLeft size={18} weight="regular" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="nav-btn"
                onClick={() => goTo(current + 1)}
                disabled={current >= total}
                aria-label="Sonraki slayt"
              >
                <ArrowRight size={18} weight="regular" aria-hidden="true" />
              </button>
            </div>
          </div>
        </footer>

        {toast ? (
          <div className="toast" role="status">
            <span>{toast}</span>
            <button type="button" className="icon-btn" onClick={() => setToast('')} aria-label="Bildirimi kapat">
              <X size={16} />
            </button>
          </div>
        ) : null}

        <dialog
          ref={indexDialogRef}
          className="modal modal-index"
          closedby="any"
          onClose={() => setIndexOpen(false)}
          onCancel={() => setIndexOpen(false)}
          onClick={(e) => {
            if (e.target === indexDialogRef.current) setIndexOpen(false);
          }}
          aria-labelledby="index-modal-title"
        >
          <div className="modal-panel">
            <header className="modal-head">
              <div>
                <p className="eyebrow">Bir Basamak Yukarı</p>
                <h2 id="index-modal-title">İçindekiler</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setIndexOpen(false)}
                aria-label="İçindekileri kapat"
              >
                <X size={18} />
              </button>
            </header>

            <div className="index-chapters">
              {CHAPTERS.map((chapter) => (
                <section className="index-chapter" key={chapter.id}>
                  <h3 className="index-chapter-title">
                    <ChapterIcon name={chapter.icon} />
                    <span>{chapter.label}</span>
                  </h3>
                  <ol className="index-list">
                    {chapter.slides.map((num) => (
                      <li key={num}>
                        <button
                          type="button"
                          className={`index-item ${num === current ? 'is-active' : ''}`}
                          onClick={() => {
                            goTo(num);
                            setIndexOpen(false);
                          }}
                        >
                          <span className="index-num tabular">{String(num).padStart(2, '0')}</span>
                          <span className="index-name">{SLIDE_TITLES[num]}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>

            <footer className="modal-foot">
              {originalSlideSrc ? (
                <button
                  type="button"
                  className="text-btn"
                  onClick={() => {
                    setIndexOpen(false);
                    setOriginalOpen(true);
                  }}
                >
                  <ImageIcon size={18} weight="regular" aria-hidden="true" />
                  <span>Orijinal Slayt ({paddedOriginal})</span>
                </button>
              ) : (
                <span className="slide-counter">Canlı sunucu slaydı</span>
              )}
              <a className="text-btn" href={PPTX_DOWNLOAD_HREF} download="Bir Basamak Yukari.pptx">
                <DownloadSimple size={18} weight="regular" aria-hidden="true" />
                <span>PPTX İndir</span>
              </a>
            </footer>
          </div>
        </dialog>

        <dialog
          ref={originalDialogRef}
          className="modal modal-original"
          closedby="any"
          onClose={() => setOriginalOpen(false)}
          onCancel={() => setOriginalOpen(false)}
          onClick={(e) => {
            if (e.target === originalDialogRef.current) setOriginalOpen(false);
          }}
          aria-labelledby="original-modal-title"
        >
          <div className="modal-panel">
            <header className="modal-head">
              <div>
                <p className="eyebrow">Orijinal PowerPoint Slaydı</p>
                <h2 id="original-modal-title">
                  Slayt {paddedOriginal || paddedCurrent} — {SLIDE_TITLES[current]}
                </h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setOriginalOpen(false)}
                aria-label="Orijinal slayt önizlemesini kapat"
              >
                <X size={18} />
              </button>
            </header>
            <figure className="original-figure">
              {originalOpen && originalSlideSrc ? (
                <img
                  src={originalSlideSrc}
                  alt={`Orijinal PowerPoint slayt ${originalNum} görüntüsü`}
                  width={900}
                  height={506}
                />
              ) : null}
            </figure>
          </div>
        </dialog>
      </div>

      <div className="print-deck" aria-hidden="true">
        {deck?.map((slide) => (
          <Slide slide={slide} isPrint key={slide.number} />
        ))}
      </div>
    </>
  );
}
