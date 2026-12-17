# Design System — Bir Basamak Yukarı: Araçların Tarihinde Yapay Zekâ

## 1. Visual Direction
An **Archival Editorial Keynote** system crafted for Mustafa Buğra Avcı's Google Developer Group talk *"Bir Basamak Yukarı: Araçların Tarihinde Yapay Zekâ"*.

The deck traces a 230-year arc from Prony's human computers and NACA Langley's 1940s job notices through programming abstraction rungs (Machine Code → Assembly → Fortran → C → Python → Natural Language & AI) to Brooks, Jevons, Bainbridge, Plato, and present-day AI evidence. The design honors the source deck's deep-slate and warm-ochre editorial identity while elevating it with museum-grade serif + geometric sans typography, zero synthetic imagery, crisp architectural hairlines, and a signature ascending staircase geometry.

- **Single disciplined primary accent**: Warm Ochre (`--accent`), used for abstraction inflection points (`1945 ENIAC`, `2020'ler AI`, `Kılavuz`, `Yapay zekâ` column, `%123`, `Sorular?`).
- **One restrained semantic contrast tone**: Archival Vermilion (`--danger`), reserved strictly for honest counter-data (`Dürüst karşı veri`), historical wage disparity (`2.600 $`), and candid failure (`Başarısız oldu`).
- **Zero decorative clutter**: No drop-shadow soup, no rainbow palettes, no synthetic illustrations, no raster slide screenshots in slide content. Original PowerPoint slide renders appear **only** inside the labeled "Orijinal Slayt" preview dialog.

---

## 2. Dual-Theme Palette Contract (WCAG AA Verified)

Default theme is **Dark** (matching the keynote stage aesthetic and Slide 1 / 14 / 15), with a full **Light** archival-paper theme persisted in `localStorage` (`theme`) and initialized from `prefers-color-scheme`.

| Token | Dark (Default) | Light (`[data-theme="light"]`) | Role |
| --- | --- | --- | --- |
| `--surface` | `#13171e` | `#f7f6f2` | Primary canvas |
| `--raised` | `#1c222c` | `#eeece5` | Cards, archival panels, callout notes |
| `--raised-2` | `#252d3a` | `#e3e0d6` | Interactive hover surface |
| `--text` | `#f1f3f6` | `#171c24` | Primary headings & body emphasis (`>14:1` contrast) |
| `--muted` | `#a8b2c1` | `#4d5665` | Body copy, metadata, citations (`>6.2:1` contrast) |
| `--accent` | `#eba84d` | `#a65a0b` | Inflection points, KPIs, active controls (`>=4.55:1` contrast) |
| `--accent-wash` | `#2b2317` | `#f4eadb` | Featured card, highlighted table column, key quote banners |
| `--accent-ink` | `#15120c` | `#fffdf9` | Ink placed directly on solid `--accent` badges (`>=5.4:1`) |
| `--danger` | `#f08074` | `#a83328` | Counter-data, wage disparity, honest failure markers (`>=5.5:1`) |
| `--danger-wash` | `#2b1c1b` | `#f6e8e6` | Subtle tint for counter-evidence callouts |
| `--border` | `#313a48` | `#d4d0c5` | Architectural hairlines, table rules, shell dividers |
| `--shadow-color` | `#07090d66` | `#171c2426` | Modal elevation |
| `--backdrop-color` | `#090c11cc` | `#171c2488` | `<dialog>` backdrop |

---

## 3. Typography & Self-Hosted Font Stack

Self-hosted variable fonts (full Turkish `ğ ı İ ş ç ö ü â` coverage, zero external CDN requests):
- **Display / Editorial Serif (`--font-serif`)**: `'Newsreader Variable'` (optical-size axis, roman + italic, so display sizes get the high-contrast cut), Georgia, `'Times New Roman'`, serif — used for slide titles (`h1`, `h2`), phonetic monoliths (`Compute` / `Computer`), historical years, KPI numerals, and pull quotes.
- **UI / Body Sans (`--font-sans`)**: `'Manrope Variable'`, `system-fallback`, `'DejaVu Sans'`, sans-serif — used for labels, body paragraphs, tables, and navigation chrome (with clean IPA fallback for `/kəmˈpjuːt/`).
- **Code Monospace (`--font-mono`)**: `'JetBrains Mono'`, `ui-monospace`, `'Cascadia Code'`, `Menlo`, `Consolas`, monospace — used strictly inside the live Assembly / C / Python benchmark code inspector.
- `font-variant-numeric: tabular-nums` enforced on counters, years, financial figures, and percentages.
- `white-space: nowrap; flex-shrink: 0` enforced on numeric ranges (`1.440 $`, `3.200 $`, `2.600 $`, `60–90`, `25–50`, `3–4`, `%123`, `%34`, `%55`, `+89 milyon`).

---

## 4. Executable `:root` Token Registry

Every `font-size`, `letter-spacing`, `padding`, `margin`, and `gap` in `src/styles.css` consumes these `:root` CSS custom properties — zero stray magic `px` values.

### Layout & Shell Tokens
- `--r: 12px`, `--control-r: 8px`, `--pill-r: 999px`
- `--header: 72px`, `--footer: 76px`
- `--ease: cubic-bezier(.16, 1, .3, 1)`

### Type Scale Tokens
- `--fs-micro: 12px` (footnotes, source citations, compact labels — never below `12px`)
- `--fs-xs: 13px` (eyebrows, uppercase tags, button labels)
- `--fs-sm: 14.5px` (table metadata, captions, secondary tags, attributions)
- `--fs-base: 16px` (standard card copy, table body)
- `--fs-md: 18px` (lead body copy, timeline prose, notes)
- `--fs-lg: 21px` (card `h3`, pull quotes, key takeaways)
- `--fs-xl: 26px` (section lead, phonetic IPA, featured quote)
- `--fs-2xl: clamp(28px, 2.8vw, 42px)` (slide `h2`)
- `--fs-3xl: clamp(36px, 3.6vw, 56px)` (KPI figures, years, salaries)
- `--fs-4xl: clamp(56px, 6.2vw, 96px)` (hero `%123`, closing `Teşekkürler`, cover `h1`)
- `--fs-monolith: clamp(68px, 10vw, 148px)` (Slide 2 `Compute` & Slide 3 `Computer`)

### Tracking Tokens
- `--track-tighter: -0.04em`
- `--track-tight: -0.025em`
- `--track-snug: -0.015em`
- `--track-normal: 0em`
- `--track-wide: 0.08em`
- `--track-wider: 0.14em`

### Spacing Scale Tokens
`--space-0` (`0`), `--space-2` (`2px`), `--space-4` (`4px`), `--space-6` (`6px`), `--space-8` (`8px`), `--space-10` (`10px`), `--space-12` (`12px`), `--space-14` (`14px`), `--space-16` (`16px`), `--space-18` (`18px`), `--space-20` (`20px`), `--space-24` (`24px`), `--space-28` (`28px`), `--space-32` (`32px`), `--space-40` (`40px`), `--space-48` (`48px`), `--space-56` (`56px`), `--space-64` (`64px`), `--space-auto` (`auto`).

---

## 5. Slide-to-Archetype Mapping (15 Slides)

1. **Slide 1 — Editorial Cover**: Asymmetric editorial title canvas with subtle architectural ascending-step hairlines on right, GDG eyebrow, `Bir Basamak Yukarı`, subtitle, and bottom speaker signature bar.
2. **Slide 2 — Phonetic Monolith (`Compute`)**: Centered giant editorial serif word with IPA & Turkish pronunciation beneath a delicate hairline.
3. **Slide 3 — Phonetic Monolith (`Computer`)**: Matching theatrical frame with subtle architectural step indicator highlighting the shift from verb (`Compute`) to human occupation (`Computer`).
4. **Slide 4 — Archival Job Notice + Salary Comparison**: Left dashed-border 1940s NACA Langley posting card (`dl` definition list) paired with right 3-tier annual salary column (`1.440 $`, `3.200 $`, vermilion-accented `2.600 $` disparity) and NASA History citation.
5. **Slide 5 — 5-Venture Progression + Common Denominator Banner**: 5 horizontal cards (`1..5`) with status tags (including candid vermilion `Başarısız oldu` and ochre-highlighted `Kılavuz`) anchored by a full-width thesis banner.
6. **Slide 6 — 4-Stop Connected Historical Timeline**: `1790'lar` → `1881` → `1935` → `1945 ENIAC` (ochre inflection stop) on a connected horizontal rail, anchored by the first-step takeaway callout.
7. **Slide 7 — 7-Rung Ascending Abstraction Staircase**: Signature visual metaphor — 6 progressively rising columns (`Makine kodu` through ochre `Doğal dil ve yapay zekâ`) with `DEVREDİLEN` captions perched above each riser, culminating in a dashed-border `?` future rung.
8. **Slide 8 — Hero Stat (`%123`) + Historical Objection Panel**: Split layout pairing the oversized `%123` EU ICT growth stat with the 1954 compiler skepticism pull-quote card and Eurofound/Backus footnote.
9. **Slide 9 — Three Thinkers Triptych**: Three architectural columns (`1986 Fred Brooks`, `1865 W. S. Jevons` featured, `1983 Lisanne Bainbridge`) led by oversized tabular serif years.
10. **Slide 10 — Two-Column Epistemology Split + Audience Provocation**: `1976 Makine kanıtladı` vs. `Platon: Yazı hafızayı zayıflatır mı?` anchored by a bold ochre-wash provocation banner.
11. **Slide 11 — 3-Column Semantic Comparison Table**: Accessible `<div class="table-scroll">` comparing `Boyut`, `Önceki araçlar`, and ochre-highlighted `Yapay zekâ` across 5 dimensions.
12. **Slide 12 — 3-KPI Evidence Strip + Honest Counter-Data Callout**: `%34`, `%55`, `+89 milyon` evidence cards with citations, balanced below by a vermilion-bordered `Dürüst karşı veri` panel (Stanford + METR).
13. **Slide 13 — 2×2 Numbered Future Scenarios + Open Question**: Four numbered scenario cards (opportunities 1–2, risks 3–4) above the full-width `Açık soru` banner.
14. **Slide 14 — Editorial Manifesto + Weekly Action Card**: Centered/editorial thesis statement paired with a warm ochre-bordered `BU HAFTA` challenge frame.
15. **Slide 15 — Editorial Closing (`Teşekkürler / Sorular?`)**: Mirrors Slide 1's architectural poise with speaker attribution and full talk title.

---

## 6. Responsive, Motion, Print & Security Contracts
- **Presentation Canvas (landscape ≥ 768px)**: Every slide is composed on a fixed `1366×768` 16:9 canvas and scaled with `transform: scale(--k)` to fill the screen, letterboxed on other ratios. A 1080p projector, a 1280×720 laptop and a 4:3 beamer show the identical composition; type tokens are redefined in canvas px on `.is-canvas` (body `17.5px`, titles `46px`, cover `132px`, monolith `210px`), and roomier slides raise their own reading sizes.
- **Canvas atmosphere**: faint blueprint grid (`--grid-line`), SVG film grain (`--grain-opacity`), warm/cool corner light (`--glow-warm`, `--glow-cool`), an outlined italic ghost folio numeral, and a running foot with the **staircase progress** — one rising step per slide, the current step lit in ochre.
- **Presenter chrome**: on mouse/trackpad devices the header and footer float over the stage and step aside after 2.6 s without mouse movement (cursor hides too); keyboard and clicker navigation never wakes them. `→ / PageDown / Space` next, `← / PageUp / Shift+Space` back, `F` fullscreen.
- **Flow fallback**: portrait tablets (`768–1100px`) and phones (`≤ 767px`) keep the scrolling 1-column layout.
- **Motion**: content rises one step on entry (staggered `step-rise`, descending when navigating back); the cover staircase grows in. All disabled under `prefers-reduced-motion: reduce`.
- **Print-to-PDF**: Hidden `.print-deck` renders all 15 slides forced into Light theme on A4 landscape (`297mm × 177mm`) with shell chrome hidden.
- **Fail-Closed Auth (Self-Hosted / Local Node)**: Express + `cookie-session` + in-memory session store (8h) + CSRF + timing-safe SHA-256 + 5-attempt/15m IP rate limit + zero-asset `/login` page with strict CSP. Credentials loaded exclusively from `.env` (`USERNAME`, `PASS`).
