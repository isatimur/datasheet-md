// Studio: audio hi-fi luxe. Near-black pages, brushed gold hairlines, a light
// Garamond for the name and spaced Jost capitals for the labels. Centred and quiet.

const mm = (n) => `calc(var(--k)*${n}mm)`;
const BG = '#0e0d0c';
const GOLD = '#c9a762';
const SOFT = '#ece4d3';
const DIM = '#9a917f';
const HAIR = 'rgba(201,167,98,.38)';
const SERIF = '"Cormorant Garamond","Iowan Old Style",Garamond,Georgia,"Noto Naskh Arabic","Noto Serif JP",serif';

export default {
  id: 'studio',
  label: 'Studio luxe',
  mood: 'Hi-fi luxe: near-black pages, gold hairlines, light Garamond, spaced capitals, centred calm.',
  fonts: ['Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400', 'Jost:wght@300;400;500'],
  css: `
.theme-studio{--ink:${SOFT};--paper:${BG};--accent:${GOLD};--muted:${DIM};--fill:#171512;--line:${HAIR};
  --sans:"Jost","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;--mono:"Jost","Helvetica Neue",Arial,sans-serif}
.theme-studio .sheet{background:${BG};color:${SOFT};font-family:var(--sans);font-weight:300;font-variant-numeric:tabular-nums}
.theme-studio .run-head{display:flex;align-items:center;justify-content:space-between;gap:${mm(5)};margin:${mm(9)} ${mm(16)} 0;padding:0 0 ${mm(3)};border-bottom:${mm(.25)} solid ${HAIR};font-size:.76em;letter-spacing:.3em;text-transform:uppercase;color:${DIM}}
.theme-studio .rh-co{color:${GOLD};font-weight:500}
.theme-studio .rh-prod{flex:1;text-align:center;font-family:${SERIF};font-size:1.45em;letter-spacing:.08em;font-style:italic;text-transform:none;color:${SOFT}}
.theme-studio .rh-pn{letter-spacing:.2em}
.theme-studio .rh-rev{white-space:nowrap}
.theme-studio .sheet-body{padding:${mm(8)} ${mm(16)} ${mm(3)}}
.theme-studio .hero{text-align:center;padding-top:${mm(3)}}
.theme-studio .hero-co{font-size:.84em;font-weight:500;letter-spacing:.5em;text-transform:uppercase;color:${GOLD}}
.theme-studio .hero-cat{font-size:.74em;letter-spacing:.34em;text-transform:uppercase;color:${DIM};margin-top:.7em}
.theme-studio .hero-title{font-family:${SERIF};font-weight:300;font-size:4.5em;line-height:.98;letter-spacing:-.005em;color:#f6f0e2;margin:.3em 0 .08em;position:relative;padding-bottom:.38em}
.theme-studio .hero-title::after{content:"";display:block;position:absolute;inset-inline:30%;bottom:0;height:${mm(.25)};background:linear-gradient(90deg,transparent,${GOLD},transparent)}
.theme-studio .hero-sub{font-family:${SERIF};font-style:italic;font-weight:400;font-size:1.62em;line-height:1.28;color:#d6ccb6;max-width:82%;margin:.7em auto 0}
.theme-studio .hero-meta{display:flex;justify-content:center;flex-wrap:wrap;margin-top:${mm(7)};border-top:${mm(.25)} solid ${HAIR};border-bottom:${mm(.25)} solid ${HAIR};padding:${mm(3.2)} 0}
.theme-studio .hero-meta>div{padding:0 ${mm(7)}}
.theme-studio .hero-meta>div+div{border-inline-start:${mm(.25)} solid ${HAIR}}
.theme-studio .hero-meta dt{font-size:.66em;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:${DIM}}
.theme-studio .hero-meta dd{font-weight:400;font-size:1.05em;letter-spacing:.08em;margin-top:.25em}
.theme-studio .m-status dd{color:${GOLD};font-size:.78em;letter-spacing:.3em;text-transform:uppercase;font-weight:500;margin-top:.9em}
.theme-studio .sec-h{justify-content:center;align-items:center;gap:1.1em;font-size:.88em;font-weight:500;letter-spacing:.34em;text-transform:uppercase;color:${GOLD};margin-bottom:1.2em}
.theme-studio .sec-h::before,.theme-studio .sec-h::after{content:"";flex:1;height:${mm(.25)};background:${HAIR}}
.theme-studio .sec-h::before{order:0}
.theme-studio .sec-n{order:1;font-family:${SERIF};font-style:italic;font-weight:400;font-size:1.35em;letter-spacing:0;text-transform:none;color:${DIM}}
.theme-studio .sec-t{order:2}
.theme-studio .sec-h::after{order:3}
.theme-studio .desc{font-family:${SERIF};font-size:1.34em;line-height:1.5;font-weight:400;text-align:center;color:#ddd4c0;max-width:92%;margin:0 auto}
.theme-studio .features{display:grid;grid-template-columns:1fr 1fr;column-gap:${mm(9)};row-gap:.65em;font-size:1.02em}
.theme-studio .features li::before{content:"";position:absolute;inset-inline-start:.15em;top:.55em;width:.42em;height:.42em;background:${GOLD};transform:rotate(45deg)}
.theme-studio .tbl th,.theme-studio .tbl td{padding:.42em .7em;border-bottom:${mm(.2)} solid rgba(201,167,98,.22);line-height:1.32;font-weight:300}
.theme-studio .tbl thead th{color:${GOLD};font-size:.7em;font-weight:500;letter-spacing:.26em;text-transform:uppercase;border-bottom:${mm(.3)} solid ${GOLD};padding:.5em .7em .7em}
.theme-studio .tbl .grp th{font-family:${SERIF};font-style:italic;font-weight:500;font-size:1.28em;color:${GOLD};padding:.7em .7em .2em;border-bottom:${mm(.2)} solid ${HAIR}}
.theme-studio .specs .c-p{font-weight:400;color:#f3ecdc}
.theme-studio .specs .num,.theme-studio .mono{font-weight:400;letter-spacing:.03em}
.theme-studio .specs .c-u{color:${DIM};font-size:.92em;letter-spacing:.04em}
.theme-studio .specs .c-c{color:${DIM};font-size:.93em}
.theme-studio .order .c-pn,.theme-studio .revs .c-r{color:${GOLD};font-weight:500;letter-spacing:.06em}
.theme-studio .dims-fig{border:${mm(.25)} solid ${HAIR};padding:${mm(3)} ${mm(4)} ${mm(2.5)};background:#12110f}
.theme-studio .dim-list{justify-content:center;margin-top:${mm(1.5)};border-top:${mm(.25)} solid ${HAIR};padding-top:${mm(2.5)}}
.theme-studio .dim-list>div{padding:0 ${mm(6)};text-align:center}
.theme-studio .dim-list>div+div{border-inline-start:${mm(.25)} solid ${HAIR}}
.theme-studio .dim-list dt{font-size:.64em;letter-spacing:.3em;text-transform:uppercase;color:${DIM}}
.theme-studio .dim-list dd{font-weight:400;letter-spacing:.06em;margin-top:.2em}
.theme-studio .dim-note{text-align:center;margin-top:.7em;font-family:${SERIF};font-style:italic;font-size:1.1em;color:${DIM}}
.theme-studio .notice{font-size:.8em;line-height:1.6;color:${DIM};text-align:center;border-top:${mm(.25)} solid ${HAIR};padding-top:1em;letter-spacing:.02em}
.theme-studio .run-foot{display:flex;align-items:center;justify-content:space-between;gap:${mm(5)};margin:0 ${mm(16)} ${mm(9)};padding:${mm(3)} 0 0;border-top:${mm(.25)} solid ${HAIR};font-size:.7em;letter-spacing:.28em;text-transform:uppercase;color:${DIM}}
.theme-studio .rf-doc{color:${GOLD};font-weight:500;letter-spacing:.2em}
.theme-studio .rf-co{flex:1;text-align:center}
.theme-studio .rf-page b{color:${SOFT};font-weight:500}
`,
};
