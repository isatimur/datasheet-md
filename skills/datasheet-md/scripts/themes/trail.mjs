// Trail: outdoor gear, rugged. Khaki map paper, forest green, safety orange.
// Tall condensed capitals, a slab-serif body, stitched boxes and contour lines.

const mm = (n) => `calc(var(--k)*${n}mm)`;
const PAPER = '#e8e5d4';
const FOREST = '#233420';
const OLIVE = '#566437';
const ORANGE = '#ec5f12';
const BIG = '"Big Shoulders Display","Arial Narrow",Impact,"Noto Sans Arabic","Noto Sans JP",sans-serif';

export default {
  id: 'trail',
  label: 'Trail rugged',
  mood: 'Outdoor gear: khaki map paper, forest green, safety orange, stitched boxes and contour lines.',
  fonts: ['Big+Shoulders+Display:wght@600;800;900', 'Bitter:wght@400;500;700', 'Roboto+Mono:wght@400;500'],
  css: `
.theme-trail{--ink:#1b2418;--paper:${PAPER};--accent:${ORANGE};--muted:#5b6350;--fill:#d9dcbf;--line:${FOREST};
  --sans:"Bitter",Georgia,"Noto Serif",serif;--mono:"Roboto Mono",ui-monospace,Menlo,monospace}
.theme-trail .sheet{background:${PAPER};color:#1b2418;font-family:var(--sans)}
.theme-trail .run-head{display:flex;align-items:center;gap:${mm(5)};background:${FOREST};color:#f1efe0;padding:${mm(5)} ${mm(14)} ${mm(4.4)};font-size:.88em;border-inline-start:${mm(4)} solid ${ORANGE}}
.theme-trail .rh-co{font-family:${BIG};font-weight:800;font-size:1.12em;letter-spacing:.2em;text-transform:uppercase;color:${ORANGE}}
.theme-trail .rh-prod{flex:1;text-align:center;font-family:${BIG};font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.theme-trail .rh-pn{font-size:.9em;border:${mm(.4)} dashed #f1efe0;padding:.1em .6em}
.theme-trail .rh-rev{font-family:var(--mono);font-size:.88em;white-space:nowrap;opacity:.85}
.theme-trail .sheet-body{padding:${mm(7)} ${mm(14)} ${mm(3)}}
.theme-trail .hero{position:relative;padding:${mm(1)} 0 ${mm(1)};background-image:repeating-radial-gradient(circle at 92% 18%,transparent 0,transparent ${mm(5)},rgba(35,52,32,.10) ${mm(5)},rgba(35,52,32,.10) ${mm(5.4)})}
.theme-trail .hero-co{font-family:${BIG};font-weight:800;font-size:1.15em;letter-spacing:.24em;text-transform:uppercase;color:${ORANGE}}
.theme-trail .hero-cat{font-family:var(--mono);font-size:.82em;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-top:.15em}
.theme-trail .hero-title{font-family:${BIG};font-weight:900;font-size:5em;line-height:.88;letter-spacing:-.005em;text-transform:uppercase;color:${FOREST};margin:.12em 0 .1em}
.theme-trail .hero-sub{font-size:1.2em;font-weight:500;line-height:1.35;max-width:88%;padding-top:.5em;border-top:${mm(1.1)} solid ${ORANGE};display:inline-block}
.theme-trail .hero-meta{display:flex;flex-wrap:wrap;gap:${mm(3)};margin-top:${mm(6)}}
.theme-trail .hero-meta>div{flex:1 1 0;border:${mm(.5)} dashed ${FOREST};padding:.5em .8em .55em;background:rgba(255,255,255,.35);outline:${mm(.5)} solid rgba(35,52,32,0);outline-offset:${mm(.6)}}
.theme-trail .hero-meta dt{font-family:${BIG};font-weight:800;font-size:.9em;letter-spacing:.18em;text-transform:uppercase;color:${OLIVE}}
.theme-trail .hero-meta dd{font-family:var(--mono);font-weight:500;font-size:1em}
.theme-trail .m-status{flex:0 0 auto!important;background:${ORANGE}!important;border-color:${ORANGE}!important;transform:rotate(-2deg);display:flex;align-items:center}
.theme-trail .m-status dd{font-family:${BIG};font-weight:900;font-size:1.15em;letter-spacing:.16em;text-transform:uppercase;color:#fff}
.theme-trail .sec-h{display:inline-flex;align-items:center;gap:.5em;background:${FOREST};color:#f1efe0;font-family:${BIG};font-weight:800;font-size:1.5em;letter-spacing:.14em;text-transform:uppercase;line-height:1;padding:.26em 1.1em .22em .55em;clip-path:polygon(0 0,100% 0,calc(100% - .5em) 100%,0 100%);margin-bottom:.8em;min-width:38%}
.theme-trail .sec-n{color:${ORANGE};font-size:.8em}
.theme-trail .desc{font-size:1.08em;line-height:1.5}
.theme-trail .features{display:grid;grid-template-columns:1fr 1fr;column-gap:${mm(7)};row-gap:.5em}
.theme-trail .features li::before{content:"";position:absolute;inset-inline-start:.05em;top:.42em;width:0;height:0;border-inline:.42em solid transparent;border-bottom:.72em solid ${ORANGE}}
.theme-trail .tbl{border:${mm(.6)} solid ${FOREST};background:rgba(255,255,255,.4)}
.theme-trail .tbl th,.theme-trail .tbl td{padding:.34em .6em;border-bottom:${mm(.22)} dashed rgba(35,52,32,.55);line-height:1.3}
.theme-trail .tbl thead th{background:${FOREST};color:#f1efe0;font-family:${BIG};font-weight:800;font-size:1em;letter-spacing:.16em;text-transform:uppercase;border-bottom:0;padding:.38em .6em}
.theme-trail .tbl .grp th{background:#cfd3b0;color:${FOREST};font-family:${BIG};font-weight:800;font-size:1.04em;letter-spacing:.16em;text-transform:uppercase;border-bottom:${mm(.45)} solid ${FOREST};padding:.3em .6em}
.theme-trail .specs .c-p{font-weight:700}
.theme-trail .specs .num,.theme-trail .mono{font-family:var(--mono);font-size:.88em;font-weight:500}
.theme-trail .specs .c-u{font-family:var(--mono);font-size:.84em;color:${OLIVE}}
.theme-trail .specs .c-c{color:var(--muted);font-size:.9em;font-style:italic}
.theme-trail .order .c-pn,.theme-trail .revs .c-r{font-weight:700;color:${FOREST}}
.theme-trail .dims-fig{border:${mm(.5)} dashed ${FOREST};background:rgba(255,255,255,.45);padding:${mm(3)} ${mm(4)} ${mm(2)}}
.theme-trail .dim-list{margin-top:${mm(1)};gap:${mm(2)}}
.theme-trail .dim-list>div{flex:1 1 0;background:${FOREST};color:#f1efe0;padding:.4em .9em .45em}
.theme-trail .dim-list dt{font-family:${BIG};font-weight:800;font-size:.9em;letter-spacing:.18em;text-transform:uppercase;color:${ORANGE}}
.theme-trail .dim-list dd{font-family:var(--mono);font-weight:500}
.theme-trail .dim-note{margin-top:.6em;font-size:.9em;color:var(--muted);font-style:italic}
.theme-trail .notice{font-size:.84em;line-height:1.45;padding:.7em .9em;border:${mm(.5)} dashed ${FOREST}}
.theme-trail .run-foot{display:flex;align-items:center;justify-content:space-between;gap:${mm(5)};background:${FOREST};color:#d8d8c4;padding:${mm(3.4)} ${mm(14)} ${mm(4.4)};font-size:.8em;border-inline-start:${mm(4)} solid ${ORANGE}}
.theme-trail .rf-doc{color:#f1efe0;font-weight:500}
.theme-trail .rf-co{font-family:${BIG};font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:${ORANGE}}
.theme-trail .rf-page{font-family:${BIG};font-weight:800;letter-spacing:.16em;text-transform:uppercase}
.theme-trail .rf-page b{font-family:var(--mono);color:${ORANGE};font-weight:500}
`,
};
