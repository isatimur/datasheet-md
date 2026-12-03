// Hazard: industrial yellow and black. Heavy condensed capitals, hazard-stripe
// rules, black section bars and a yellow table header. Built for the shop floor.

const mm = (n) => `calc(var(--k)*${n}mm)`;
const Y = '#ffd100';
const BLK = '#121212';
const COND = '"Barlow Condensed","Arial Narrow",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif';
const STRIPE = `repeating-linear-gradient(-45deg,${Y} 0,${Y} ${mm(2.4)},${BLK} ${mm(2.4)},${BLK} ${mm(4.8)})`;

export default {
  id: 'hazard',
  label: 'Hazard industrial',
  mood: 'Industrial yellow and black: stripe rules, shouting capitals, black bars. Made for the shop floor.',
  fonts: ['Barlow+Condensed:wght@600;700;800', 'Barlow:wght@400;500;600', 'JetBrains+Mono:wght@400;500;700'],
  css: `
.theme-hazard{--ink:${BLK};--paper:#fbfbf8;--accent:#c47d00;--muted:#5d5d57;--fill:#fff3b0;--line:#1b1b1b;
  --sans:"Barlow","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;--mono:"JetBrains Mono",ui-monospace,Menlo,monospace}
.theme-hazard .sheet{background:#fbfbf8;color:${BLK};font-family:var(--sans)}
.theme-hazard .run-head{display:flex;align-items:center;gap:${mm(5)};background:${BLK};color:#fff;padding:${mm(5.2)} ${mm(14)} ${mm(4.4)};font-size:.88em;border-bottom:${mm(2.6)} solid ${Y}}
.theme-hazard .rh-co{font-family:${COND};font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${Y}}
.theme-hazard .rh-prod{flex:1;font-family:${COND};font-weight:600;text-transform:uppercase;letter-spacing:.08em;text-align:center}
.theme-hazard .rh-pn{background:${Y};color:${BLK};font-weight:700;padding:.15em .6em;font-size:.92em}
.theme-hazard .rh-rev{font-family:var(--mono);font-size:.9em;white-space:nowrap;color:#d7d7d0}
.theme-hazard .sheet-body{padding:${mm(7)} ${mm(14)} ${mm(3)}}
.theme-hazard .hero{position:relative;padding-top:${mm(1)}}
.theme-hazard .hero-co{display:inline-block;background:${BLK};color:${Y};font-family:${COND};font-weight:700;font-size:1em;letter-spacing:.2em;text-transform:uppercase;padding:.25em .8em .2em}
.theme-hazard .hero-cat{display:inline-block;margin-inline-start:.8em;font-family:${COND};font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.theme-hazard .hero-title{font-family:${COND};font-weight:800;font-size:4.5em;line-height:.9;letter-spacing:-.005em;text-transform:uppercase;margin:.14em 0 .12em}
.theme-hazard .hero-sub{font-size:1.28em;font-weight:500;line-height:1.28;max-width:90%;padding-inline-start:.8em;border-inline-start:${mm(2.2)} solid ${Y}}
.theme-hazard .hero-meta{display:flex;flex-wrap:wrap;gap:0;margin-top:${mm(6)};border:${mm(.6)} solid ${BLK};background:#fff}
.theme-hazard .hero-meta>div{flex:1 1 0;padding:.5em .9em .55em}
.theme-hazard .hero-meta>div+div{border-inline-start:${mm(.6)} solid ${BLK}}
.theme-hazard .hero-meta dt{font-family:${COND};font-size:.82em;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.theme-hazard .hero-meta dd{font-family:var(--mono);font-weight:700;font-size:1.05em}
.theme-hazard .m-status{flex:0 0 auto!important;background:${Y};display:flex;align-items:center}
.theme-hazard .m-status dd{font-family:${COND};font-weight:800;font-size:1.05em;letter-spacing:.14em;text-transform:uppercase}
.theme-hazard .hero::after{content:"";display:block;height:${mm(3.2)};margin-top:${mm(5)};background:${STRIPE}}
.theme-hazard .sec-h{background:${BLK};color:#fff;font-family:${COND};font-weight:700;font-size:1.34em;letter-spacing:.1em;text-transform:uppercase;align-items:center;padding:.28em .7em .24em;border-inline-start:${mm(3.2)} solid ${Y};margin-bottom:.8em;line-height:1.1}
.theme-hazard .sec-n{color:${Y}}
.theme-hazard .desc{font-size:1.08em;line-height:1.48;font-weight:500}
.theme-hazard .features{display:grid;grid-template-columns:1fr 1fr;column-gap:${mm(7)};row-gap:.5em;font-weight:500}
.theme-hazard .features li::before{content:"";position:absolute;inset-inline-start:0;top:.34em;width:.7em;height:.7em;background:${Y};border:${mm(.45)} solid ${BLK};transform:rotate(45deg)}
.theme-hazard .tbl{border:${mm(.6)} solid ${BLK}}
.theme-hazard .tbl th,.theme-hazard .tbl td{padding:.34em .6em;border-bottom:${mm(.22)} solid ${BLK};line-height:1.3}
.theme-hazard .tbl thead th{background:${Y};color:${BLK};font-family:${COND};font-weight:800;font-size:.95em;letter-spacing:.12em;text-transform:uppercase;border-bottom:${mm(.6)} solid ${BLK};padding:.4em .6em}
.theme-hazard .tbl tbody tr:nth-child(even){background:#efefe9}
.theme-hazard .tbl tbody tr.grp{background:none}
.theme-hazard .tbl .grp th{background:${BLK};color:${Y};font-family:${COND};font-weight:700;font-size:.98em;letter-spacing:.14em;text-transform:uppercase;padding:.28em .6em;border-bottom:0}
.theme-hazard .specs .c-p{font-weight:600}
.theme-hazard .specs .num,.theme-hazard .mono{font-family:var(--mono);font-size:.9em;font-weight:500}
.theme-hazard .specs .c-u{font-family:var(--mono);font-size:.86em;color:var(--muted)}
.theme-hazard .specs .c-c{color:var(--muted);font-size:.92em}
.theme-hazard .order .c-pn,.theme-hazard .revs .c-r{font-weight:700}
.theme-hazard .dims-fig{border:${mm(.6)} solid ${BLK};background:#fff;padding:${mm(3)} ${mm(4)} 0}
.theme-hazard .dim-list{margin:${mm(1)} ${mm(-4)} 0;border-top:${mm(.6)} solid ${BLK};background:${Y}}
.theme-hazard .dim-list>div{flex:1 1 0;padding:.45em .9em}
.theme-hazard .dim-list>div+div{border-inline-start:${mm(.6)} solid ${BLK}}
.theme-hazard .dim-list dt{font-family:${COND};font-weight:700;font-size:.82em;letter-spacing:.16em;text-transform:uppercase}
.theme-hazard .dim-list dd{font-family:var(--mono);font-weight:700}
.theme-hazard .dim-note{padding:.5em 0 .7em;font-size:.9em;color:var(--muted)}
.theme-hazard .notice{font-size:.84em;line-height:1.45;padding:.7em .9em;border:${mm(.4)} dashed ${BLK};background:#fffbe0}
.theme-hazard .run-foot{display:flex;align-items:center;justify-content:space-between;gap:${mm(5)};background:${BLK};color:#d7d7d0;padding:${mm(3.4)} ${mm(14)} ${mm(4.2)};font-size:.8em;border-top:${mm(2.6)} solid ${Y}}
.theme-hazard .rf-doc{color:${Y};font-weight:700}
.theme-hazard .rf-co{font-family:${COND};font-weight:600;letter-spacing:.16em;text-transform:uppercase}
.theme-hazard .rf-page{font-family:${COND};font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff}
.theme-hazard .rf-page b{color:${Y};font-family:var(--mono)}
`,
};
