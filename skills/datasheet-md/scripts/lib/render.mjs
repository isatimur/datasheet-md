// Render a datasheet document to one self-contained HTML file.
// The server side writes the content as a flow of blocks. A small inline
// script then cuts the flow into pages of the exact paper size, each with the
// running header and footer ("Page x of y"), and sets data-fit="ok" on <html>
// when nothing overflows. Without scripts, the content shows as one long page.

import { esc, langDir, fmt } from './text.mjs';
import { labelsFor } from './labels.mjs';
import { drawDimensions } from './drawing.mjs';
import { PAPERS, DEFAULT_PAPER } from './papers.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#d9d9d4;min-height:100vh;padding:32px 16px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.doc{display:block;margin:0 auto;width:max-content;max-width:100%}
.shell{display:none}
.paged .src{display:none}
.src{width:var(--w);max-width:100%;background:#fff;padding:12mm 14mm;margin:0 auto}
.pages{display:flex;flex-direction:column;align-items:center;gap:28px}
.sheet{position:relative;flex:none;width:var(--w);height:var(--h);overflow:hidden;display:flex;flex-direction:column;
  font-size:calc(var(--k) * 8.6pt);line-height:1.38;box-shadow:0 1px 2px rgba(0,0,0,.1),0 18px 44px rgba(0,0,0,.18);overflow-wrap:anywhere}
.run-head,.run-foot{flex:none}
.sheet-body{flex:1 1 auto;min-height:0;overflow:hidden}
.blk{display:block}
.blk+.blk{margin-top:calc(var(--k) * 4.8mm)}
.sec-h{display:flex;align-items:baseline;gap:.6em;break-after:avoid}
.cont .sec-h .sec-t::after{content:" (" attr(data-cont) ")";font-weight:400;opacity:.65}
.tbl{width:100%;border-collapse:collapse;table-layout:fixed}
.tbl th,.tbl td{text-align:start;vertical-align:baseline;overflow-wrap:anywhere}
.tbl .num.wrap{white-space:normal}
.tbl .num,.tbl .c-n,.tbl .c-u,.tbl .h-n,.tbl .h-u{text-align:center}
.tbl .num{font-variant-numeric:tabular-nums;white-space:nowrap}
.specs .h-p{width:29%}.specs .h-n{width:8.5%}.specs .h-u{width:9%}.specs .h-c{width:auto}
.order .h-pn{width:30%}.order .h-d{width:44%}.revs .h-r{width:11%}.revs .h-dt{width:17%}
.features{list-style:none}
.features li{position:relative;padding-inline-start:1.5em;break-inside:avoid}
.dims-fig{display:block}
.dim-svg{direction:ltr;display:block;width:100%;height:auto;max-height:calc(var(--k) * 92mm);margin:0 auto}
.d-body{fill:var(--fill);stroke:var(--ink);stroke-width:1.6}
.d-hid{fill:none;stroke:var(--muted);stroke-width:.9}
.d-ctr{fill:none;stroke:var(--muted);stroke-width:.8;stroke-dasharray:14 3 2 3}
.d-proj{fill:none;stroke:var(--muted);stroke-width:.7;stroke-dasharray:3 4}
.d-line,.d-ext{fill:none;stroke:var(--accent);stroke-width:1.1}
.d-ext{stroke-width:.8}
.d-arrow{fill:var(--accent)}
.d-txt{fill:var(--ink);font:600 13.5px var(--mono);paint-order:stroke;stroke:var(--paper);stroke-width:6px;stroke-linejoin:round;letter-spacing:0}
.d-view{fill:var(--muted);font:600 10.5px var(--sans);letter-spacing:.14em;text-transform:uppercase}
.hero-meta dt:empty{display:none}
.hero-meta,.dim-list{list-style:none}
.hero-meta dd,.dim-list dd{margin:0}
.dim-list{display:flex;flex-wrap:wrap}
.dim-list>div{min-width:0}
.num,.mono{unicode-bidi:isolate}
[dir=rtl] .doc *,[dir=rtl].doc *{letter-spacing:0!important;text-transform:none!important}
.pv-set{display:flex;flex-wrap:wrap;gap:36px;justify-content:center;align-items:flex-start}
.pv{display:flex;flex-direction:column;align-items:center;gap:12px}
.pv-clip{position:relative;overflow:hidden;width:calc(var(--w) * .56);height:calc(var(--h) * .56);box-shadow:0 1px 2px rgba(0,0,0,.1),0 14px 36px rgba(0,0,0,.18)}
.pv-clip .pages{position:absolute;inset:0 auto auto 0;width:var(--w);transform:scale(.56);transform-origin:0 0}
.pv-clip .sheet{box-shadow:none}
.pv figcaption{font:500 14px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#26282c}
.pv figcaption span{color:#5f6368;font-weight:400}
@media print{
  body{background:none;padding:0;min-height:0}
  .doc{width:auto}
  .pages{display:block}
  .sheet{box-shadow:none;break-after:page;page-break-after:always}
  .sheet:last-child{break-after:auto;page-break-after:auto}
}`;

// Cut the flow of blocks into pages. Tables and lists split between rows;
// everything else moves whole to the next page. Runs again after web fonts
// load and before printing, and always rebuilds from the untouched source.
const PAGE_SCRIPT = `(function(){
document.documentElement.classList.add('paged');
function build(doc){
  var src=doc.querySelector('.src'),shell=doc.querySelector('.shell'),out=doc.querySelector('.pages');
  var blocks=[].slice.call(src.children).map(function(n){return n.cloneNode(true)});
  out.textContent='';
  var pages=[],body,overflow=false;
  function over(){return body.scrollHeight>body.clientHeight+1}
  function fresh(){var p=shell.firstElementChild.cloneNode(true);out.appendChild(p);pages.push(p);body=p.querySelector('.sheet-body')}
  function place(blk){
    body.appendChild(blk);
    if(!over())return;
    var only=body.children.length===1;
    var host=blk.querySelector('[data-rows]');
    var rows=host?[].slice.call(host.children):[];
    if(host&&rows.length>1){
      var rest=blk.cloneNode(true);var rh=rest.querySelector('[data-rows]');rh.textContent='';
      var k=rows.length;
      while(k>0){host.removeChild(rows[k-1]);k--;if(!over())break}
      while(k>0&&rows[k-1].classList.contains('grp')){host.removeChild(rows[k-1]);k--}
      if(k>=(only?1:2)){
        for(var i=k;i<rows.length;i++)rh.appendChild(rows[i]);
        rest.classList.add('cont');
        fresh();place(rest);return;
      }
      rows.forEach(function(r){host.appendChild(r)});
    }
    if(!only){body.removeChild(blk);fresh();place(blk);return}
    overflow=true;
  }
  fresh();
  blocks.forEach(place);
  var total=pages.length;
  pages.forEach(function(p,i){
    p.querySelector('.pg-x').textContent=String(i+1);
    p.querySelector('.pg-y').textContent=String(total);
  });
  doc.setAttribute('data-pages',String(total));
  return overflow;
}
function fit(){
  var bad=false;
  document.querySelectorAll('.doc').forEach(function(d){if(build(d))bad=true});
  document.documentElement.setAttribute('data-fit',bad?'overflow':'ok');
}
fit();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
addEventListener('load',fit);addEventListener('beforeprint',fit);
})();`;

function pickTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`unknown theme "${id}"; use one of: ${THEME_IDS.join(', ')}`);
  return theme;
}

function pickPaper(id) {
  const paper = PAPERS[id];
  if (!paper) throw new Error(`unknown paper "${id}"; use one of: ${Object.keys(PAPERS).join(', ')}`);
  return paper;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

const auto = (v) => `<span dir="auto">${esc(v)}</span>`;
const section = (cls, n, title, inner, cont) =>
  `<section class="blk sec ${cls}"><h2 class="sec-h"><span class="sec-n">${n}</span><span class="sec-t" data-cont="${esc(cont)}">${esc(title)}</span></h2>${inner}</section>`;

function heroBlock(doc, L) {
  const meta = [
    [L.partNumber, doc.partNumber, 'm-pn'],
    [L.revision, doc.revision, 'm-rev'],
    [L.date, doc.date, 'm-date'],
  ];
  if (doc.docNumber) meta.push([L.document, doc.docNumber, 'm-doc']);
  return `<header class="blk hero">
<p class="hero-co" dir="auto">${esc(doc.company)}</p>
${doc.category ? `<p class="hero-cat" dir="auto">${esc(doc.category)}</p>` : ''}
<h1 class="hero-title" dir="auto">${esc(doc.product)}</h1>
${doc.subtitle ? `<p class="hero-sub" dir="auto">${esc(doc.subtitle)}</p>` : ''}
<dl class="hero-meta">${meta.map(([k, v, c]) => `<div class="${c}"><dt>${esc(k)}</dt><dd dir="auto">${esc(v)}</dd></div>`).join('')}${doc.status ? `<div class="m-status"><dt></dt><dd dir="auto">${esc(doc.status)}</dd></div>` : ''}</dl>
</header>`;
}

function specsBlock(doc, L, n) {
  const head = ['parameter', 'min', 'typ', 'max', 'unit', 'conditions'];
  const cls = ['h-p', 'h-n', 'h-n', 'h-n', 'h-u', 'h-c'];
  const rows = doc.specs
    .map((r) => {
      if (r.group !== undefined) return `<tr class="grp"><th colspan="6" scope="colgroup" dir="auto">${esc(r.group)}</th></tr>`;
      const val = (k) => `<td class="num c-n${String(r[k] ?? '').length > 9 ? ' wrap' : ''}" dir="ltr">${esc(fmt(r[k]))}</td>`;
      return `<tr><th scope="row" class="c-p" dir="auto">${esc(r.parameter)}</th>${val('min')}${val('typ')}${val('max')}<td class="c-u" dir="ltr">${esc(r.unit ?? '')}</td><td class="c-c" dir="auto">${esc(r.conditions ?? '')}</td></tr>`;
    })
    .join('');
  const table = `<table class="tbl specs"><thead><tr>${head.map((h, i) => `<th class="${cls[i]}" scope="col">${esc(L[h])}</th>`).join('')}</tr></thead><tbody data-rows>${rows}</tbody></table>`;
  return section('sec-specs', n, L.specs, table, L.continued);
}

function dimsBlock(doc, L, n) {
  const d = doc.dimensions;
  const unit = d.unit || 'mm';
  const cyl = d.shape === 'cylinder';
  const items = [[cyl ? L.diameter : L.width, d.width], [L.height, d.height]];
  if (!cyl) items.push([L.depth, d.depth]);
  const list = items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd class="mono" dir="ltr">${esc(fmt(v))} ${esc(unit)}</dd></div>`);
  if (d.weight) list.push(`<div><dt>${esc(L.weight)}</dt><dd class="mono" dir="auto">${esc(d.weight)}</dd></div>`);
  const note = d.note ? `<p class="dim-note" dir="auto">${esc(d.note)}</p>` : '';
  return section('sec-dims', n, L.dimensions, `<figure class="dims-fig">${drawDimensions(d, L)}<dl class="dim-list">${list.join('')}</dl>${note}</figure>`, L.continued);
}

function orderingBlock(doc, L, n) {
  const hasNotes = doc.ordering.some((r) => r.notes);
  const rows = doc.ordering
    .map((r) => `<tr><td class="c-pn mono" dir="ltr">${esc(r.partNumber)}</td><td class="c-d" dir="auto">${esc(r.description)}</td>${hasNotes ? `<td class="c-nt" dir="auto">${esc(r.notes ?? '')}</td>` : ''}</tr>`)
    .join('');
  const table = `<table class="tbl order"><thead><tr><th class="h-pn" scope="col">${esc(L.partNumber)}</th><th class="h-d" scope="col">${esc(L.orderDescription)}</th>${hasNotes ? `<th class="h-nt" scope="col">${esc(L.notes)}</th>` : ''}</tr></thead><tbody data-rows>${rows}</tbody></table>`;
  return section('sec-order', n, L.ordering, table, L.continued);
}

function revisionsBlock(doc, L, n) {
  const rows = doc.revisions
    .map((r) => `<tr><td class="c-r mono" dir="auto">${esc(r.revision)}</td><td class="c-dt mono" dir="ltr">${esc(r.date)}</td><td class="c-ch" dir="auto">${esc(r.changes)}</td></tr>`)
    .join('');
  const table = `<table class="tbl revs"><thead><tr><th class="h-r" scope="col">${esc(L.revision)}</th><th class="h-dt" scope="col">${esc(L.date)}</th><th class="h-ch" scope="col">${esc(L.changes)}</th></tr></thead><tbody data-rows>${rows}</tbody></table>`;
  return section('sec-revs', n, L.revisions, table, L.continued);
}

/** The content blocks, in reading order. Every user string is escaped here. */
function blocks(doc, L) {
  const out = [heroBlock(doc, L)];
  let n = 0;
  const num = () => String(++n);
  if (doc.description) out.push(section('sec-desc', num(), L.description, `<p class="desc" dir="auto">${esc(doc.description)}</p>`, L.continued));
  if (doc.features?.length) {
    const ul = `<ul class="features" data-rows>${doc.features.map((f) => `<li dir="auto">${esc(f)}</li>`).join('')}</ul>`;
    out.push(section('sec-features', num(), L.features, ul, L.continued));
  }
  if (doc.specs?.length) out.push(specsBlock(doc, L, num()));
  if (doc.dimensions) out.push(dimsBlock(doc, L, num()));
  if (doc.ordering?.length) out.push(orderingBlock(doc, L, num()));
  if (doc.revisions?.length) out.push(revisionsBlock(doc, L, num()));
  if (doc.notice) out.push(`<aside class="blk notice" dir="auto">${esc(doc.notice)}</aside>`);
  return out.join('\n');
}

/** One blank page: running header and footer around an empty body. The script clones it. */
function shell(doc, L) {
  return `<section class="sheet">
<div class="run-head"><span class="rh-co" dir="auto">${esc(doc.company)}</span><span class="rh-prod" dir="auto">${esc(doc.product)}</span><span class="rh-pn mono" dir="auto">${esc(doc.partNumber)}</span><span class="rh-rev"><span dir="auto">${esc(L.revision)} ${esc(doc.revision)}</span> <span class="mono" dir="auto">${esc(doc.date)}</span></span></div>
<div class="sheet-body"></div>
<div class="run-foot"><span class="rf-doc mono" dir="auto">${esc(doc.docNumber || doc.partNumber)}</span><span class="rf-co" dir="auto">${esc(doc.company)}</span><span class="rf-page">${esc(L.page)} <b class="pg-x">1</b> ${esc(L.of)} <b class="pg-y">1</b></span></div>
</section>`;
}

/** One datasheet: hidden shell, the content flow, and the place where pages go. */
function datasheet(doc, theme, paper) {
  const L = labelsFor(doc);
  const k = (paper.w / 210).toFixed(4);
  return `<div class="doc theme-${theme.id}" style="--w:${paper.w}mm;--h:${paper.h}mm;--k:${k}">
<div class="shell">${shell(doc, L)}</div>
<main class="src">${blocks(doc, L)}</main>
<div class="pages"></div>
</div>`;
}

function page({ doc, themes, paper, body, webfonts }) {
  const lang = doc.lang || 'en';
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${langDir(lang)}" data-fit="pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.product)} · ${esc(doc.partNumber)} datasheet</title>
${webfonts ? fontLink(themes) : ''}
<style>
@page{size:${paper.w}mm ${paper.h}mm;margin:0}
:root{--page-w:${paper.w}mm;--page-h:${paper.h}mm}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}
</style>
</head>
<body>
${body}
<script>${PAGE_SCRIPT}</script>
</body>
</html>
`;
}

/** Render one print-ready datasheet. Options override the document's theme and paper. */
export function renderDatasheet(doc, { theme, paper, webfonts = true } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  return page({ doc, themes: [t], paper: p, body: datasheet(doc, t, p), webfonts });
}

/** Render page one of the same datasheet in several themes side by side, for the user to pick one. */
export function renderPreview(doc, { themes = THEME_IDS, paper, webfonts = true } = {}) {
  const list = themes.map(pickTheme);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const body = `<div class="pv-set" style="--w:${p.w}mm;--h:${p.h}mm">\n${list
    .map((t) => `<figure class="pv"><div class="pv-clip">${datasheet(doc, t, p)}</div><figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`)
    .join('\n')}\n</div>`;
  return page({ doc, themes: list, paper: p, body, webfonts });
}
