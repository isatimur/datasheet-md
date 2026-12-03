// Silicon: the semiconductor datasheet. Navy and signal red, condensed
// headings, monospaced values, ruled tables with a navy header row.
// All sizes scale with --k (page width / 210 mm), so one layout fits A4 and Letter.

const mm = (n) => `calc(var(--k)*${n}mm)`;
const NAVY = '#0a2a5e';
const RED = '#d6001c';
const LINE = '#c9d2df';
const COND = '"IBM Plex Sans Condensed","IBM Plex Sans","Arial Narrow",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif';

export default {
  id: 'silicon',
  label: 'Silicon classic',
  mood: 'Semiconductor datasheet: navy rules, condensed headings, monospaced values, numbered sections.',
  fonts: ['IBM+Plex+Sans:wght@400;500;600', 'IBM+Plex+Sans+Condensed:wght@500;600;700', 'IBM+Plex+Mono:wght@400;500'],
  css: `
.theme-silicon{--ink:#14213d;--paper:#ffffff;--accent:${RED};--muted:#667389;--fill:#eef3fa;--line:${LINE};
  --sans:"IBM Plex Sans","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;--mono:"IBM Plex Mono",ui-monospace,Menlo,monospace}
.theme-silicon .sheet{background:#fff;color:var(--ink);font-family:var(--sans)}
.theme-silicon .run-head{display:flex;align-items:center;gap:${mm(5)};margin:${mm(8)} ${mm(14)} 0;padding:0 0 ${mm(2.2)};border-bottom:${mm(.5)} solid ${NAVY};font-size:.84em}
.theme-silicon .rh-co{font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${NAVY};display:flex;align-items:center;gap:.6em}
.theme-silicon .rh-co::before{content:"";width:.8em;height:.8em;background:${RED}}
.theme-silicon .rh-prod{flex:1;text-align:center;font-family:${COND};font-weight:600;color:${NAVY}}
.theme-silicon .rh-pn{color:var(--muted);font-size:.95em}
.theme-silicon .rh-rev{font-weight:500;white-space:nowrap}
.theme-silicon .sheet-body{padding:${mm(6.5)} ${mm(14)} ${mm(3)}}
.theme-silicon .hero-co{font-weight:600;font-size:.88em;letter-spacing:.2em;text-transform:uppercase;color:${RED}}
.theme-silicon .hero-cat{color:var(--muted);margin-top:.15em}
.theme-silicon .hero-title{font-family:${COND};font-weight:700;font-size:3.35em;line-height:1;letter-spacing:-.012em;color:${NAVY};margin:.22em 0 .12em}
.theme-silicon .hero-sub{font-size:1.28em;line-height:1.3;max-width:88%;color:#2a3956}
.theme-silicon .hero-meta{display:flex;margin-top:${mm(5.5)};border-top:${mm(.8)} solid ${NAVY};border-bottom:${mm(.25)} solid ${LINE}}
.theme-silicon .hero-meta>div{flex:1 1 0;padding:.6em .9em .65em}
.theme-silicon .hero-meta>div+div{border-inline-start:${mm(.25)} solid ${LINE}}
.theme-silicon .hero-meta dt{font-size:.7em;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.theme-silicon .hero-meta dd{font-family:var(--mono);font-weight:500;font-size:1.04em;color:${NAVY};margin-top:.1em}
.theme-silicon .m-status{flex:0 0 auto!important;display:flex;align-items:center}
.theme-silicon .m-status dd{font-family:${COND};font-size:.82em;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${RED};border:${mm(.4)} solid ${RED};padding:.3em .7em}
.theme-silicon .sec-h{font-family:${COND};font-size:1.5em;font-weight:600;color:${NAVY};border-bottom:${mm(.3)} solid ${NAVY};padding-bottom:.22em;margin-bottom:.75em;line-height:1.1}
.theme-silicon .sec-n{font-family:var(--mono);font-weight:500;font-size:.62em;color:${RED};min-width:1.4em}
.theme-silicon .desc{font-size:1.06em;line-height:1.5;max-width:96%}
.theme-silicon .features{display:grid;grid-template-columns:1fr 1fr;column-gap:${mm(8)};row-gap:.5em}
.theme-silicon .features li::before{content:"";position:absolute;inset-inline-start:.1em;top:.5em;width:.55em;height:.55em;background:${NAVY}}
.theme-silicon .tbl th,.theme-silicon .tbl td{padding:.34em .6em;border-bottom:${mm(.18)} solid ${LINE};line-height:1.3}
.theme-silicon .tbl thead th{background:${NAVY};color:#fff;font-family:${COND};font-weight:600;font-size:.82em;letter-spacing:.1em;text-transform:uppercase;border-bottom:0;padding:.5em .6em}
.theme-silicon .tbl tbody tr:nth-child(even){background:#f5f8fc}
.theme-silicon .specs .c-p{font-weight:500}
.theme-silicon .specs .num,.theme-silicon .mono{font-family:var(--mono);font-size:.94em}
.theme-silicon .specs .c-u{font-family:var(--mono);font-size:.9em;color:#34466a}
.theme-silicon .specs .c-c{color:var(--muted);font-size:.92em}
.theme-silicon .tbl .grp th{background:#dce6f4;color:${NAVY};font-family:${COND};font-weight:600;font-size:.95em;letter-spacing:.04em;padding:.4em .6em;border-bottom:${mm(.3)} solid ${NAVY}}
.theme-silicon .tbl tbody tr.grp{background:none}
.theme-silicon .order .c-pn,.theme-silicon .revs .c-r,.theme-silicon .revs .c-dt{font-size:.94em;color:${NAVY};font-weight:500}
.theme-silicon .dims-fig{border:${mm(.25)} solid ${LINE};padding:${mm(3)} ${mm(4)} 0;background:#fff}
.theme-silicon .dim-list{margin:${mm(1)} ${mm(-4)} 0;border-top:${mm(.25)} solid ${LINE};background:#f5f8fc}
.theme-silicon .dim-list>div{flex:1 1 0;padding:.5em .9em}
.theme-silicon .dim-list>div+div{border-inline-start:${mm(.25)} solid ${LINE}}
.theme-silicon .dim-list dt{font-size:.7em;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.theme-silicon .dim-list dd{font-family:var(--mono);font-weight:500;color:${NAVY}}
.theme-silicon .dim-note{padding:.5em 0 .7em;color:var(--muted);font-size:.9em}
.theme-silicon .notice{font-size:.84em;line-height:1.45;color:var(--muted);border-top:${mm(.25)} solid ${LINE};padding-top:.8em}
.theme-silicon .run-foot{display:flex;align-items:center;justify-content:space-between;gap:${mm(5)};margin:0 ${mm(14)} ${mm(8)};padding:${mm(2.6)} 0 0;font-size:.78em;color:var(--muted);border-top:${mm(.25)} solid ${LINE}}
.theme-silicon .rf-doc{color:${NAVY};font-weight:500}
.theme-silicon .rf-page b{font-family:var(--mono);color:${NAVY};font-weight:500}
`,
};
