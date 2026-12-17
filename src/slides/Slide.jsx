import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpenText,
  Briefcase,
  Compass,
  Cpu,
  GithubLogo,
  Lightbulb,
  Play,
  Question,
  Scales,
  Sparkle,
  Stairs,
  WarningCircle,
  X,
} from '@phosphor-icons/react';
import { BenchmarkSlide } from './BenchmarkSlide.jsx';

function SplitLines({ text, blockId, className, firstClass, restClass, as = 'div' }) {
  const parts = String(text ?? '').split('\n');
  const first = parts[0] ?? '';
  const rest = parts.slice(1).join('\n');
  const Tag = as;
  return (
    <Tag className={className} data-source-block={blockId}>
      <span className={firstClass}>{first}</span>
      {rest ? (
        <>
          {'\n'}
          <span className={restClass}>{rest}</span>
        </>
      ) : null}
    </Tag>
  );
}

function SlideHeader({ slide, titleIndex = 0, folioIndex = null, subtitleIndex = null }) {
  const b = slide.blocks;
  const srcNum = slide.deckNumber ?? slide.number;
  return (
    <header className="slide-heading">
      <div className="slide-heading-row">
        <h2 data-source-block={`${srcNum}:${titleIndex}`}>{b[titleIndex]}</h2>
        {folioIndex !== null && b[folioIndex] !== undefined ? (
          <span className="slide-folio" data-source-block={`${srcNum}:${folioIndex}`} aria-hidden="true">
            {b[folioIndex]}
          </span>
        ) : null}
      </div>
      {subtitleIndex !== null && b[subtitleIndex] !== undefined ? (
        <p className="slide-subtitle" data-source-block={`${srcNum}:${subtitleIndex}`}>
          {b[subtitleIndex]}
        </p>
      ) : null}
    </header>
  );
}

/* Slide 1: Editorial Architectural Cover */
function CoverSlide({ slide }) {
  const b = slide.blocks;
  return (
    <article className="slide slide-cover">
      <div className="cover-stairs" aria-hidden="true">
        <span className="cover-step cover-step-1" />
        <span className="cover-step cover-step-2" />
        <span className="cover-step cover-step-3" />
        <span className="cover-step cover-step-4" />
        <span className="cover-step cover-step-5" />
      </div>
      <div className="cover-badge" aria-hidden="true">
        <Stairs size={24} weight="light" />
      </div>
      <div className="cover-copy">
        <p className="eyebrow" data-source-block="1:0">{b[0]}</p>
        <h1 className="cover-title" data-source-block="1:1">{b[1]}</h1>
        <p className="cover-subtitle" data-source-block="1:2">{b[2]}</p>
      </div>
      <footer className="cover-meta">
        <div className="cover-speaker">
          <p className="cover-speaker-name" data-source-block="1:3">{b[3]}</p>
          <p className="cover-speaker-bio" data-source-block="1:4">{b[4]}</p>
        </div>
        <span className="cover-rule" aria-hidden="true" />
      </footer>
    </article>
  );
}

/* Slides 2 & 3: Phonetic Monolith */
function MonolithSlide({ slide }) {
  const b = slide.blocks;
  const isNoun = slide.number === 3;
  return (
    <article className={`slide slide-monolith ${isNoun ? 'is-accented' : ''}`}>
      <div className="monolith-frame">
        <div className="monolith-index" aria-hidden="true">
          <span className="monolith-dot" />
          <span className="monolith-line" />
          <span className={`monolith-dot ${isNoun ? 'is-active' : ''}`} />
        </div>
        <h2 className="monolith-word" data-source-block={`${slide.number}:0`}>
          {b[0]}
        </h2>
        <span className="monolith-rule" aria-hidden="true" />
        <p className="monolith-phonetic" data-source-block={`${slide.number}:1`}>
          {b[1]}
        </p>
      </div>
    </article>
  );
}

/* Slide 4: Archival 1940s Job Notice + Salary Ladder */
function JobNoticeSlide({ slide }) {
  const b = slide.blocks;
  const rows = [
    [4, 5],
    [6, 7],
    [8, 9],
    [10, 11],
  ];
  const salaries = [
    { value: 12, label: 13, tone: 'standard' },
    { value: 14, label: 15, tone: 'accent' },
  ];

  return (
    <article className="slide slide-job">
      <SlideHeader slide={slide} titleIndex={0} folioIndex={17} />
      <div className="job-grid">
        <section className="job-card" aria-label="1940'lar iş ilanı">
          <div className="job-card-head">
            <span className="eyebrow" data-source-block="4:1">{b[1]}</span>
            <Briefcase size={20} weight="light" className="accent-icon" aria-hidden="true" />
          </div>
          <h3 className="job-role" data-source-block="4:2">{b[2]}</h3>
          <p className="job-org" data-source-block="4:3">{b[3]}</p>
          <dl className="job-details">
            {rows.map(([termIdx, descIdx]) => (
              <div className="job-detail-row" key={termIdx}>
                <dt data-source-block={`4:${termIdx}`}>{b[termIdx]}</dt>
                <dd data-source-block={`4:${descIdx}`}>{b[descIdx]}</dd>
              </div>
            ))}
          </dl>
        </section>

        <aside className="salary-stack" aria-label="Yıllık maaş karşılaştırması">
          {salaries.map((item) => (
            <div className={`salary-card tone-${item.tone}`} key={item.value}>
              <p className="salary-value tabular" data-source-block={`4:${item.value}`}>
                {b[item.value]}
              </p>
              <p className="salary-label" data-source-block={`4:${item.label}`}>
                {b[item.label]}
              </p>
            </div>
          ))}
        </aside>
      </div>
      <p className="source-footnote" data-source-block="4:16">{b[16]}</p>
    </article>
  );
}

/* Slide 5, venture 1: exoskeleton demo video (silent loop, presenter talks over it) */
const EXO_VIDEO_SRC = '/media/exoskeleton.mp4';
const EXO_POSTER_SRC = '/media/exoskeleton-poster.jpg';

function ExoskeletonVideo({ title }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="venture-video-thumb"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`${title} videosunu oynat`}
      >
        <video
          className="venture-video-preview"
          src={EXO_VIDEO_SRC}
          poster={EXO_POSTER_SRC}
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
        <span className="venture-video-play" aria-hidden="true">
          <Play size={16} weight="fill" />
          <span>Video</span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="modal modal-video"
        closedby="any"
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
        aria-label={`${title} videosu`}
      >
        <div className="modal-video-frame">
          {open ? (
            <video
              className="modal-video-player"
              src={EXO_VIDEO_SRC}
              poster={EXO_POSTER_SRC}
              muted
              loop
              autoPlay
              playsInline
              controls
            />
          ) : null}
          <button
            type="button"
            className="icon-btn modal-video-close"
            onClick={() => setOpen(false)}
            aria-label="Videoyu kapat"
          >
            <X size={18} />
          </button>
        </div>
      </dialog>
    </>
  );
}

/* Slide 5: 5-Venture Progression + Common Denominator Banner */
function VenturesSlide({ slide }) {
  const b = slide.blocks;
  const ventures = [
    { num: 2, title: 3, desc: 4, tag: 5, tone: 'standard' },
    { num: 6, title: 7, desc: 8, tag: 9, tone: 'danger', logo: '/logos/eurasan.png' },
    { num: 10, title: 11, desc: 12, tag: 13, tone: 'accent', logo: '/logos/kilavuz.png' },
    { num: 14, title: 15, desc: 16, tag: 17, tone: 'standard', logo: '/logos/optozon.png' },
    { num: 18, title: 19, desc: 20, tag: 21, tone: 'muted' },
  ];

  return (
    <article className="slide slide-ventures">
      <SlideHeader slide={slide} titleIndex={0} subtitleIndex={1} folioIndex={23} />
      <ol className="venture-grid">
        {ventures.map((v) => (
          <li className={`venture-card tone-${v.tone}`} key={v.num}>
            <div className="venture-head">
              <span className="venture-badge tabular" data-source-block={`5:${v.num}`}>
                {b[v.num]}
              </span>
              {v.logo ? (
                <span className="venture-logo">
                  <img src={v.logo} alt={`${b[v.title]} logosu`} width="40" height="40" decoding="async" />
                </span>
              ) : null}
            </div>
            <h3 className="venture-title" data-source-block={`5:${v.title}`}>
              {b[v.title]}
            </h3>
            <SplitLines
              text={b[v.desc]}
              blockId={`5:${v.desc}`}
              className="venture-desc"
              firstClass="line-primary"
              restClass="line-domain"
              as="p"
            />
            {v.num === 2 ? <ExoskeletonVideo title={b[v.title]} /> : null}
            <span className="venture-tag" data-source-block={`5:${v.tag}`}>
              {b[v.tag]}
            </span>
          </li>
        ))}
      </ol>
      <div className="note note-accent">
        <Compass size={22} weight="light" className="note-icon" aria-hidden="true" />
        <p data-source-block="5:22">{b[22]}</p>
      </div>
    </article>
  );
}

/* Slide 6: 4-Stop Horizontal Historical Timeline */
function TimelineSlide({ slide }) {
  const b = slide.blocks;
  const stops = [
    { year: 1, title: 2, body: 3, featured: false },
    { year: 4, title: 5, body: 6, featured: false },
    { year: 7, title: 8, body: 9, featured: false },
    { year: 10, title: 11, body: 12, featured: true },
  ];

  return (
    <article className="slide slide-timeline">
      <SlideHeader slide={slide} titleIndex={0} folioIndex={14} />
      <ol className="timeline-track">
        {stops.map((stop, idx) => (
          <li className={`timeline-stop ${stop.featured ? 'is-featured' : ''}`} key={stop.year}>
            <div className="timeline-rail" aria-hidden="true">
              <span className={`timeline-node ${stop.featured ? 'is-filled' : ''}`}>{idx + 1}</span>
            </div>
            <div className="timeline-content">
              <p className="timeline-year tabular" data-source-block={`6:${stop.year}`}>
                {b[stop.year]}
              </p>
              <h3 className="timeline-title" data-source-block={`6:${stop.title}`}>
                {b[stop.title]}
              </h3>
              <p className="timeline-body" data-source-block={`6:${stop.body}`}>
                {b[stop.body]}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="note note-accent">
        <ArrowUpRight size={22} weight="light" className="note-icon" aria-hidden="true" />
        <p data-source-block="6:13">{b[13]}</p>
      </div>
    </article>
  );
}

/* Slide 7: 7-Rung Ascending Abstraction Staircase */
function StaircaseSlide({ slide }) {
  const b = slide.blocks;
  const rungs = [
    { label: 1, delegated: 2, level: 1, featured: false },
    { label: 3, delegated: 4, level: 2, featured: false },
    { label: 5, delegated: 6, level: 3, featured: false },
    { label: 7, delegated: 8, level: 4, featured: false },
    { label: 9, delegated: 10, level: 5, featured: false },
    { label: 11, delegated: 12, level: 6, featured: true },
  ];

  return (
    <article className="slide slide-staircase">
      <SlideHeader slide={slide} titleIndex={0} folioIndex={14} />
      <ol className="staircase-grid">
        {rungs.map((rung) => (
          <li
            className={`stair-col stair-level-${rung.level} ${rung.featured ? 'is-featured' : ''}`}
            key={rung.label}
          >
            <SplitLines
              text={b[rung.delegated]}
              blockId={`7:${rung.delegated}`}
              className="stair-delegated"
              firstClass="stair-kicker"
              restClass="stair-detail"
            />
            <div className="stair-riser">
              <SplitLines
                text={b[rung.label]}
                blockId={`7:${rung.label}`}
                className="stair-label"
                firstClass="stair-name"
                restClass="stair-decade tabular"
              />
            </div>
          </li>
        ))}
        <li className="stair-col stair-level-7 is-future">
          <div className="stair-riser stair-riser-future">
            <span className="stair-question" data-source-block="7:13">{b[13]}</span>
          </div>
        </li>
      </ol>
    </article>
  );
}

/* Slide 8 (app 9): the 1954 compiler objection, and today's answer */
function GrowthSlide({ slide }) {
  const b = slide.blocks;
  return (
    <article className="slide slide-growth">
      <SlideHeader slide={slide} titleIndex={0} folioIndex={5} />
      <section className="growth-panel" aria-label="1954'te derleyiciye gelen itiraz">
        <p className="eyebrow" data-source-block="8:1">{b[1]}</p>
        <blockquote className="growth-quote" data-source-block="8:2">{b[2]}</blockquote>
        <div className="growth-answer">
          <ArrowUpRight size={26} weight="light" className="accent-icon" aria-hidden="true" />
          <p className="growth-commentary" data-source-block="8:3">{b[3]}</p>
        </div>
      </section>
      <p className="source-footnote" data-source-block="8:4">{b[4]}</p>
    </article>
  );
}

/* Slide 9: Three Thinkers Triptych */
function ThinkersSlide({ slide }) {
  const b = slide.blocks;
  const thinkers = [
    { year: 1, name: 2, concept: 3, desc: 4, featured: false },
    { year: 5, name: 6, concept: 7, desc: 8, featured: true },
    { year: 9, name: 10, concept: 11, desc: 12, featured: false },
  ];

  return (
    <article className="slide slide-thinkers">
      <SlideHeader slide={slide} titleIndex={0} folioIndex={13} />
      <div className="thinkers-grid">
        {thinkers.map((item) => (
          <section className={`thinker-card ${item.featured ? 'is-featured' : ''}`} key={item.year}>
            <p className="thinker-year tabular" data-source-block={`9:${item.year}`}>
              {b[item.year]}
            </p>
            <p className="thinker-name" data-source-block={`9:${item.name}`}>
              {b[item.name]}
            </p>
            <h3 className="thinker-concept" data-source-block={`9:${item.concept}`}>
              {b[item.concept]}
            </h3>
            <p className="thinker-desc" data-source-block={`9:${item.desc}`}>
              {b[item.desc]}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}

/* Slide 10: Two-Column Epistemology Split + Provocation Banner */
function EpistemologySlide({ slide }) {
  const b = slide.blocks;
  return (
    <article className="slide slide-epistemology">
      <SlideHeader slide={slide} titleIndex={0} folioIndex={8} />
      <div className="epistemology-grid">
        <section className="epistemology-card">
          <div className="epistemology-top">
            <p className="epistemology-marker tabular" data-source-block="10:1">{b[1]}</p>
            <Cpu size={24} weight="light" className="accent-icon" aria-hidden="true" />
          </div>
          <h3 data-source-block="10:2">{b[2]}</h3>
          <p data-source-block="10:3">{b[3]}</p>
        </section>

        <section className="epistemology-card is-featured">
          <div className="epistemology-top">
            <p className="epistemology-marker" data-source-block="10:4">{b[4]}</p>
            <BookOpenText size={24} weight="light" className="accent-icon" aria-hidden="true" />
          </div>
          <h3 data-source-block="10:5">{b[5]}</h3>
          <p data-source-block="10:6">{b[6]}</p>
        </section>
      </div>
      <div className="note note-accent note-provocation">
        <Question size={24} weight="light" className="note-icon" aria-hidden="true" />
        <p data-source-block="10:7">{b[7]}</p>
      </div>
    </article>
  );
}

/* Slide 11: 3-Column Semantic Comparison Matrix */
function ComparisonSlide({ slide }) {
  const table = slide.tables?.[0] || [];
  const [headerRow = [], ...bodyRows] = table;

  return (
    <article className="slide slide-comparison">
      <SlideHeader slide={slide} titleIndex={0} folioIndex={1} />
      <div
        className="table-scroll"
        role="region"
        aria-label="Önceki araçlar ve yapay zekâ karşılaştırması"
        tabIndex={0}
      >
        <table className="compare-table">
          <thead>
            <tr>
              {headerRow.map((cell, cIdx) => (
                <th
                  scope="col"
                  key={cIdx}
                  className={cIdx === 2 ? 'col-highlight' : cIdx === 0 ? 'col-dim' : 'col-prev'}
                  data-source-table={`11:0:0:${cIdx}`}
                >
                  <span className="th-inner">
                    {cIdx === 2 ? <Sparkle size={16} weight="fill" aria-hidden="true" /> : null}
                    {cell}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bodyRows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) =>
                  cIdx === 0 ? (
                    <th
                      scope="row"
                      key={cIdx}
                      className="col-dim"
                      data-source-table={`11:0:${rIdx + 1}:${cIdx}`}
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={cIdx}
                      className={cIdx === 2 ? 'col-highlight' : 'col-prev'}
                      data-source-table={`11:0:${rIdx + 1}:${cIdx}`}
                    >
                      {cell}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

/* Slide 12: 3-KPI Evidence Strip + Honest Counter-Data Callout */
function EvidenceSlide({ slide }) {
  const b = slide.blocks;
  const kpis = [
    { stat: 1, desc: 2, cite: 3 },
    { stat: 4, desc: 5, cite: 6 },
    { stat: 7, desc: 8, cite: 9 },
  ];

  return (
    <article className="slide slide-evidence">
      <SlideHeader slide={slide} titleIndex={0} folioIndex={12} />
      <div className="kpi-grid">
        {kpis.map((item) => (
          <section className="kpi-card" key={item.stat}>
            <p className="kpi-stat tabular" data-source-block={`12:${item.stat}`}>
              {b[item.stat]}
            </p>
            <p className="kpi-desc" data-source-block={`12:${item.desc}`}>
              {b[item.desc]}
            </p>
            <p className="kpi-cite" data-source-block={`12:${item.cite}`}>
              {b[item.cite]}
            </p>
          </section>
        ))}
      </div>

      <section className="counter-panel" aria-label="Dürüst karşı veri">
        <div className="counter-head">
          <WarningCircle size={20} weight="regular" className="danger-icon" aria-hidden="true" />
          <h3 data-source-block="12:10">{b[10]}</h3>
        </div>
        <SplitLines
          text={b[11]}
          blockId="12:11"
          className="counter-lines"
          firstClass="counter-line"
          restClass="counter-line"
        />
      </section>
    </article>
  );
}

/* Slide 13: 2x2 Numbered Future Scenarios + Open Question */
function ScenariosSlide({ slide }) {
  const b = slide.blocks;
  const scenarios = [
    { num: 1, title: 2, body: 3, tone: 'accent' },
    { num: 4, title: 5, body: 6, tone: 'accent' },
    { num: 7, title: 8, body: 9, tone: 'danger' },
    { num: 10, title: 11, body: 12, tone: 'standard' },
  ];

  return (
    <article className="slide slide-scenarios">
      <SlideHeader slide={slide} titleIndex={0} folioIndex={14} />
      <ol className="scenarios-grid">
        {scenarios.map((sc) => (
          <li className={`scenario-card tone-${sc.tone}`} key={sc.num}>
            <span className="scenario-num tabular" data-source-block={`13:${sc.num}`}>
              {b[sc.num]}
            </span>
            <div className="scenario-body">
              <h3 data-source-block={`13:${sc.title}`}>{b[sc.title]}</h3>
              <p data-source-block={`13:${sc.body}`}>{b[sc.body]}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="note note-accent">
        <Scales size={22} weight="light" className="note-icon" aria-hidden="true" />
        <p data-source-block="13:13">{b[13]}</p>
      </div>
    </article>
  );
}

/* Slide 14: Editorial Manifesto + Weekly Action Challenge */
function ManifestoSlide({ slide }) {
  const b = slide.blocks;
  return (
    <article className="slide slide-manifesto">
      <div className="manifesto-content">
        <h2 className="manifesto-title" data-source-block="14:0">{b[0]}</h2>
        <p className="manifesto-lead" data-source-block="14:1">{b[1]}</p>
        <section className="action-box" aria-label="Bu hafta çağrısı">
          <div className="action-head">
            <Lightbulb size={20} weight="regular" className="accent-icon" aria-hidden="true" />
            <p className="eyebrow" data-source-block="14:2">{b[2]}</p>
          </div>
          <p className="action-text" data-source-block="14:3">{b[3]}</p>
        </section>
      </div>
    </article>
  );
}

/* Slide 15: Editorial Closing & Q&A */
function ClosingSlide({ slide }) {
  const b = slide.blocks;
  return (
    <article className="slide slide-closing">
      <div className="cover-stairs is-closing" aria-hidden="true">
        <span className="cover-step cover-step-1" />
        <span className="cover-step cover-step-2" />
        <span className="cover-step cover-step-3" />
        <span className="cover-step cover-step-4" />
        <span className="cover-step cover-step-5" />
      </div>
      <div className="closing-copy">
        <h2 className="closing-title" data-source-block="15:0">{b[0]}</h2>
        <p className="closing-prompt" data-source-block="15:1">{b[1]}</p>
        {b[4] ? (
          <a
            className="closing-link"
            href={`https://${b[4]}`}
            target="_blank"
            rel="noopener noreferrer"
            data-source-block="15:4"
          >
            <GithubLogo size={26} weight="regular" aria-hidden="true" />
            <span>{b[4]}</span>
          </a>
        ) : null}
      </div>
      {b[4] ? (
        <a
          className="closing-qr"
          href={`https://${b[4]}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub deposuna giden QR kod"
        >
          <img src="/assets/qr-repo.svg" alt={`QR kod: ${b[4]}`} width="200" height="200" />
          <span>Kodu tara</span>
        </a>
      ) : null}
      <footer className="cover-meta">
        <div className="cover-speaker">
          <p className="cover-speaker-name" data-source-block="15:2">{b[2]}</p>
          <p className="cover-speaker-bio" data-source-block="15:3">{b[3]}</p>
        </div>
        <span className="cover-rule" aria-hidden="true" />
      </footer>
    </article>
  );
}

const SLIDE_COMPONENTS = {
  1: CoverSlide,
  2: MonolithSlide,
  3: MonolithSlide,
  4: JobNoticeSlide,
  5: VenturesSlide,
  6: TimelineSlide,
  7: StaircaseSlide,
  8: GrowthSlide,
  9: ThinkersSlide,
  10: EpistemologySlide,
  11: ComparisonSlide,
  12: EvidenceSlide,
  13: ScenariosSlide,
  14: ManifestoSlide,
  15: ClosingSlide,
};

export function Slide({ slide, isPrint = false }) {
  if (slide.kind === 'benchmark') {
    return <BenchmarkSlide isPrint={isPrint} />;
  }
  const sourceNum = slide.deckNumber ?? slide.number;
  const Component = SLIDE_COMPONENTS[sourceNum];
  if (!Component) {
    return (
      <article className="slide">
        {slide.blocks.map((text, idx) => (
          <p key={idx} data-source-block={`${sourceNum}:${idx}`}>
            {text}
          </p>
        ))}
      </article>
    );
  }
  return <Component slide={slide} />;
}
