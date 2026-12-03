// Clinic: medical clean. A calm teal on white, a soft serif for the product
// name, light sans text, pill labels and tinted panels. Lots of air.

const mm = (n) => `calc(var(--k)*${n}mm)`;
const TEAL = '#0b7a75';
const DEEP = '#10333a';
const MINT = '#eaf5f3';
const LINE = '#d3e4e1';
const SERIF = '"Fraunces","Iowan Old Style",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif';

export default {
  id: 'clinic',
  label: 'Clinic clean',
  mood: 'Medical clean: teal on white, a soft serif name, pill labels, tinted panels and plenty of air.',
  fonts: ['Hanken+Grotesk:wght@300;400;500;600;700', 'Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600', 'DM+Mono:wght@400;500'],
  css: `
.theme-clinic{--ink:${DEEP};--paper:#ffffff;--accent:${TEAL};--muted:#5f7a7d;--fill:${MINT};--line:${LINE};
  --sans:"Hanken Grotesk","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;--mono:"DM Mono",ui-monospace,Menlo,monospace}
.theme-clinic .sheet{background:#fff;color:${DEEP};font-family:var(--sans);font-weight:400}
.theme-clinic .run-head{display:flex;align-items:center;gap:${mm(5)};padding:${mm(9)} ${mm(16)} 0;font-size:.82em;color:var(--muted)}
.theme-clinic .rh-co{font-weight:600;color:${TEAL};display:flex;align-items:center;gap:.55em}
.theme-clinic .rh-co::before{content:"";width:.85em;height:.85em;border-radius:50%;background:${TEAL};box-shadow:inset 0 0 0 .22em ${MINT}}
.theme-clinic .rh-prod{flex:1;text-align:center;font-family:${SERIF};font-size:1.05em;color:${DEEP}}
.theme-clinic .rh-pn{font-size:.95em}
.theme-clinic .rh-rev{white-space:nowrap}
.theme-clinic .sheet-body{padding:${mm(9)} ${mm(16)} ${mm(3)}}
.theme-clinic .hero-co{font-weight:600;font-size:.9em;color:${TEAL};letter-spacing:.04em}
.theme-clinic .hero-cat{display:inline-block;margin-top:.5em;background:${MINT};color:${TEAL};font-weight:500;font-size:.82em;padding:.28em .9em;border-radius:99px}
.theme-clinic .hero-title{font-family:${SERIF};font-weight:500;font-size:3.1em;line-height:1.04;letter-spacing:-.015em;margin:.3em 0 .18em}
.theme-clinic .hero-sub{font-size:1.28em;font-weight:300;line-height:1.38;color:#355b60;max-width:90%}
.theme-clinic .hero-meta{display:flex;flex-wrap:wrap;gap:${mm(2.4)};margin-top:${mm(6)}}
.theme-clinic .hero-meta>div{background:${MINT};border-radius:${mm(2.4)};padding:.6em 1.1em .65em;min-width:${mm(26)}}
.theme-clinic .hero-meta dt{font-size:.72em;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:${TEAL}}
.theme-clinic .hero-meta dd{font-family:var(--mono);font-weight:500;font-size:1em;margin-top:.12em}
.theme-clinic .m-status{background:${TEAL}!important;display:flex;align-items:center}
.theme-clinic .m-status dd{color:#fff;font-family:var(--sans);font-weight:600;font-size:.9em;letter-spacing:.04em}
.theme-clinic .sec-h{font-size:1.3em;font-weight:600;color:${DEEP};align-items:center;gap:.65em;margin-bottom:.8em;letter-spacing:-.005em}
.theme-clinic .sec-n{display:inline-flex;align-items:center;justify-content:center;width:1.55em;height:1.55em;border-radius:50%;background:${TEAL};color:#fff;font-size:.68em;font-weight:600}
.theme-clinic .desc{font-size:1.08em;line-height:1.58;font-weight:300;color:#26484d}
.theme-clinic .features{display:grid;grid-template-columns:1fr 1fr;column-gap:${mm(8)};row-gap:.62em}
.theme-clinic .features li{padding-inline-start:1.9em}
.theme-clinic .features li::before{content:"";position:absolute;inset-inline-start:0;top:.12em;width:1.25em;height:1.25em;border-radius:50%;background:${MINT}}
.theme-clinic .features li::after{content:"";position:absolute;inset-inline-start:.46em;top:.3em;width:.28em;height:.55em;border:solid ${TEAL};border-width:0 .14em .14em 0;transform:rotate(40deg)}
.theme-clinic .tbl{border-collapse:separate;border-spacing:0;border:${mm(.25)} solid ${LINE};border-radius:${mm(2.4)};overflow:hidden}
.theme-clinic .tbl th,.theme-clinic .tbl td{padding:.42em .7em;border-bottom:${mm(.2)} solid #e4efed;line-height:1.32}
.theme-clinic .tbl thead th{background:${MINT};color:${TEAL};font-weight:600;font-size:.76em;letter-spacing:.1em;text-transform:uppercase;padding:.62em .7em;border-bottom:${mm(.25)} solid ${LINE}}
.theme-clinic .tbl tbody tr:last-child td,.theme-clinic .tbl tbody tr:last-child th{border-bottom:0}
.theme-clinic .tbl .grp th{background:#f6fbfa;color:${TEAL};font-weight:600;font-size:.92em;padding:.62em .7em .4em;border-bottom:${mm(.25)} solid ${LINE}}
.theme-clinic .specs .c-p{font-weight:500}
.theme-clinic .specs .num,.theme-clinic .mono{font-family:var(--mono);font-size:.92em}
.theme-clinic .specs .c-u{font-family:var(--mono);font-size:.88em;color:var(--muted)}
.theme-clinic .specs .c-c{color:var(--muted);font-size:.93em;font-weight:300}
.theme-clinic .order .c-pn,.theme-clinic .revs .c-r{color:${TEAL};font-weight:500}
.theme-clinic .dims-fig{background:#f6fbfa;border-radius:${mm(3)};padding:${mm(4)} ${mm(5)} ${mm(3)}}
.theme-clinic .dim-list{gap:${mm(2.4)};margin-top:${mm(2)}}
.theme-clinic .dim-list>div{background:#fff;border-radius:${mm(2.2)};padding:.5em 1em .55em;flex:1 1 0}
.theme-clinic .dim-list dt{font-size:.72em;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:${TEAL}}
.theme-clinic .dim-list dd{font-family:var(--mono);font-weight:500}
.theme-clinic .dim-note{margin-top:.7em;color:var(--muted);font-size:.9em}
.theme-clinic .notice{font-size:.84em;line-height:1.5;color:#4a6b6f;background:#f6fbfa;border-radius:${mm(2.4)};padding:.9em 1.2em}
.theme-clinic .run-foot{display:flex;align-items:center;justify-content:space-between;gap:${mm(5)};padding:${mm(3)} ${mm(16)} ${mm(9)};font-size:.78em;color:var(--muted)}
.theme-clinic .rf-doc{color:${DEEP}}
.theme-clinic .rf-co{color:${TEAL};font-weight:500}
.theme-clinic .rf-page{background:${MINT};color:${TEAL};font-weight:500;padding:.25em .9em;border-radius:99px}
.theme-clinic .rf-page b{font-family:var(--mono);font-weight:500}
`,
};
