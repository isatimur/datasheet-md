// Engine tests: validation, units, rendering, the dimension drawing, direction, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LIMITS, REQUIRED, LIST_LIMITS } from '../skills/datasheet-md/scripts/lib/validate.mjs';
import { renderDatasheet, renderPreview } from '../skills/datasheet-md/scripts/lib/render.mjs';
import { drawDimensions } from '../skills/datasheet-md/scripts/lib/drawing.mjs';
import { checkUnit } from '../skills/datasheet-md/scripts/lib/units.mjs';
import { LABEL_KEYS } from '../skills/datasheet-md/scripts/lib/labels.mjs';
import { langDir, esc, toNumber, fmt } from '../skills/datasheet-md/scripts/lib/text.mjs';
import { PAPERS, PAPER_IDS } from '../skills/datasheet-md/scripts/lib/papers.mjs';
import { THEMES, THEME_IDS } from '../skills/datasheet-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examples = fs.readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json'));
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, 'examples', f), 'utf8'));
const base = { company: 'Northgate', product: 'NG-TH300', partNumber: 'NGM-1', revision: 'A', date: '2026-03-14' };

test('there are five examples, one per theme, and every one is valid without warnings', () => {
  assert.ok(examples.length >= 5);
  const themes = new Set();
  for (const f of examples) {
    const doc = load(f);
    assert.deepEqual(validate(doc), { errors: [], warnings: [] }, f);
    themes.add(doc.theme);
  }
  assert.deepEqual([...themes].sort(), [...THEME_IDS].sort());
});

test('validate: required fields, unknown fields, limits, enums', () => {
  assert.deepEqual(validate(base), { errors: [], warnings: [] });
  assert.match(validate({ ...base, product: undefined }).errors.join(), /"product" is required/);
  assert.match(validate({ ...base, product: '  ' }).errors.join(), /"product" is required/);
  assert.match(validate({ ...base, colour: 'red' }).errors.join(), /unknown field "colour"/);
  assert.match(validate({ ...base, product: 'x'.repeat(81) }).errors.join(), /81 characters; the limit is 80/);
  assert.match(validate({ ...base, theme: 'neon' }).errors.join(), /"theme" is "neon"/);
  assert.match(validate({ ...base, paper: 'a6' }).errors.join(), /"paper" is "a6"/);
  assert.match(validate({ ...base, lang: 'english!' }).errors.join(), /"lang"/);
  assert.match(validate({ ...base, status: 5 }).errors.join(), /"status" must be text/);
  assert.match(validate([]).errors.join(), /one JSON object/);
  assert.match(validate({ ...base, features: 'x' }).errors.join(), /"features" must be a list/);
  assert.match(validate({ ...base, features: Array(13).fill('x') }).errors.join(), /13 items; the limit is 12/);
  assert.match(validate({ ...base, date: 'March' }).warnings.join(), /2026-03-14/);
});

test('specs: min above max, typ out of range, missing and unknown units warn', () => {
  const w = (row) => validate({ ...base, specs: [row] }).warnings.join('\n');
  assert.match(w({ parameter: 'V', min: 5, max: 3, unit: 'V' }), /min 5 is larger than max 3/);
  assert.match(w({ parameter: 'V', min: 1, typ: 0.5, max: 3, unit: 'V' }), /typ 0.5 is below min 1/);
  assert.match(w({ parameter: 'V', min: 1, typ: 4, max: 3, unit: 'V' }), /typ 4 is above max 3/);
  assert.match(w({ parameter: 'I', typ: 1, unit: 'uA' }), /did you mean "µA"/);
  assert.match(w({ parameter: 'R', typ: 1, unit: 'ohm' }), /did you mean "Ω"/);
  assert.match(w({ parameter: 'X', typ: 1, unit: 'furlongs' }), /not one I know/);
  assert.match(w({ parameter: 'I', typ: 1 }), /no unit/);
  assert.match(w({ parameter: 'I' }), /no min, typ or max/);
  assert.equal(w({ parameter: 'I', typ: 1, unit: 'µA' }), '');
  assert.equal(w({ parameter: 'Addr', typ: '0x44', unit: '' }), '');
  assert.equal(w({ parameter: 'N', typ: '±2', max: '±3', unit: '%RH/yr' }), '');
  assert.equal(w({ parameter: 'Noise', typ: 1, unit: 'µV/√Hz' }), '');
  assert.equal(w({ parameter: 'Min text', min: 'a', max: 'b', unit: 'V' }), '', 'text values are not compared');
  assert.equal(validate({ ...base, specs: [{ parameter: 'V', min: 5, max: 3, unit: 'V' }] }).errors.length, 0, 'a warning does not block');
});

test('specs: structure errors', () => {
  const e = (specs) => validate({ ...base, specs }).errors.join('\n');
  assert.match(e([{ group: 'A', unit: 'V' }]), /group row holds only "group"/);
  assert.match(e([{ typ: 1 }]), /parameter is required/);
  assert.match(e([{ parameter: 'P', typ: 1, colour: 'x', unit: 'V' }]), /unknown field "colour"/);
  assert.match(e(['x']), /must be an object/);
  assert.match(e([{ parameter: 'P', typ: NaN, unit: 'V' }]), /finite number/);
  assert.match(e(Array(61).fill({ group: 'g' })), /61 items; the limit is 60/);
});

test('dimensions, ordering, revisions and labels are checked', () => {
  const d = (dimensions) => validate({ ...base, dimensions }).errors.join('\n');
  assert.equal(d({ width: 10, height: 5, depth: 3 }), '');
  assert.match(d({ width: 10, height: 5 }), /dimensions.depth must be a number/);
  assert.match(d({ width: -1, height: 5, depth: 3 }), /dimensions.width/);
  assert.match(d({ width: 10, height: 5, depth: 3, unit: 'parsec' }), /dimensions.unit/);
  assert.match(d({ width: 10, height: 5, depth: 3, shape: 'cone' }), /shape/);
  assert.equal(d({ width: 10, height: 5, shape: 'cylinder' }), '');
  assert.match(d({ width: 10, height: 5, depth: 3, shape: 'cylinder' }), /does not apply to a cylinder/);
  assert.match(validate({ ...base, ordering: [{ partNumber: 'A' }] }).errors.join(), /ordering\[0\].description is required/);
  assert.match(validate({ ...base, ordering: [{ partNumber: 'A', description: 'x' }, { partNumber: 'A', description: 'y' }] }).warnings.join(), /appears twice/);
  assert.match(validate({ ...base, revisions: [{ revision: 'B', date: '2026-01-01', changes: 'x' }] }).warnings.join(), /no entry for the current revision "A"/);
  assert.match(validate({ ...base, labels: { nonsense: 'x' } }).errors.join(), /unknown key "nonsense"/);
  assert.deepEqual(validate({ ...base, labels: { features: 'Merkmale' } }).errors, []);
});

test('limits count characters, not UTF-16 units', () => {
  assert.deepEqual(validate({ ...base, category: '🔌'.repeat(40) }).errors, []);
  assert.equal(validate({ ...base, category: '🔌'.repeat(41) }).errors.length, 1);
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/datasheet-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/datasheet-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/datasheet-md.schema.json to skills/datasheet-md/schema.json');
  const schema = JSON.parse(a);
  assert.deepEqual(schema.properties.theme.enum, THEME_IDS);
  assert.deepEqual(schema.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(schema.required, REQUIRED);
  for (const [k, max] of Object.entries(LIMITS)) assert.equal(schema.properties[k].maxLength, max, k);
  for (const [k, max] of Object.entries(LIST_LIMITS)) assert.equal(schema.properties[k].maxItems, max, k);
  assert.deepEqual(Object.keys(schema.properties.labels.properties), LABEL_KEYS);
});

test('text helpers', () => {
  assert.equal(esc('<a href="x">&\'</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;');
  assert.equal(toNumber('2.5'), 2.5);
  assert.equal(toNumber('−3'), -3);
  assert.equal(toNumber('±2'), null);
  assert.equal(toNumber('0x44'), null);
  assert.equal(fmt(-40), '−40');
  assert.equal(fmt('±0.2'), '±0.2');
  assert.equal(fmt(undefined), '');
  assert.equal(checkUnit('mV/V'), null);
  assert.equal(checkUnit('dB SPL'), null);
  assert.equal(checkUnit('W/m·K'), null);
});

test('render: pages, paper size, theme CSS, page script, header and footer shell', () => {
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const html = renderDatasheet(base, { theme, paper });
      const p = PAPERS[paper];
      assert.match(html, new RegExp(`@page\\{size:${p.w}mm ${p.h}mm;margin:0\\}`));
      assert.match(html, new RegExp(`class="doc theme-${theme}"`));
      assert.match(html, /data-fit="pending"/);
      assert.match(html, /<title>NG-TH300 · NGM-1 datasheet<\/title>/);
      assert.match(html, /class="run-head"/);
      assert.match(html, /class="run-foot"/);
      assert.match(html, /Page <b class="pg-x">1<\/b> of <b class="pg-y">1<\/b>/);
    }
  }
});

test('render: sections appear only when the data exists, and number in order', () => {
  const bare = renderDatasheet(base);
  assert.doesNotMatch(bare, /sec-specs|sec-dims|sec-order|sec-revs|sec-features/);
  const full = renderDatasheet(load('sensor-module.json'));
  const order = ['Description', 'Features', 'Key specifications', 'Dimensions', 'Ordering information', 'Revision history'];
  let at = 0;
  order.forEach((name, i) => {
    const m = full.indexOf(`<span class="sec-n">${i + 1}</span><span class="sec-t" data-cont="continued">${name}</span>`, at);
    assert.ok(m > at, `${name} is section ${i + 1}`);
    at = m;
  });
  assert.match(full, /<tr class="grp"><th colspan="6" scope="colgroup" dir="auto">Supply<\/th><\/tr>/);
  assert.match(full, /<td class="num c-n" dir="ltr">−40<\/td>/, 'negative numbers get a true minus sign');
  assert.match(full, /data-rows/);
});

test('render: options override the document; unknown theme throws', () => {
  assert.match(renderDatasheet({ ...base, theme: 'hazard' }), /doc theme-hazard/);
  assert.match(renderDatasheet({ ...base, theme: 'hazard' }, { theme: 'studio' }), /doc theme-studio/);
  assert.throws(() => renderDatasheet(base, { theme: 'neon' }), /unknown theme/);
  assert.throws(() => renderDatasheet(base, { paper: 'a3' }), /unknown paper/);
  assert.doesNotMatch(renderDatasheet(base, { webfonts: false }), /fonts\.googleapis/);
  assert.match(renderDatasheet(base), /fonts\.googleapis/);
});

test('preview: one datasheet per theme, with labels', () => {
  const html = renderPreview(base);
  assert.equal((html.match(/<figure class="pv">/g) || []).length, THEME_IDS.length);
  for (const id of THEME_IDS) assert.match(html, new RegExp(`${id} <span>· ${esc(THEMES[id].label)}`));
  assert.equal((renderPreview(base, { themes: ['hazard'] }).match(/<figure/g) || []).length, 1);
});

test('dimension drawing: box and cylinder, with dimension lines and escaped labels', () => {
  const L = { front: 'Front', side: 'Side', top: 'Top' };
  const box = drawDimensions({ width: 28, height: 9, depth: 18, unit: 'mm' }, L);
  assert.match(box, /^<svg class="dim-svg"/);
  for (const t of ['28 mm', '9 mm', '18 mm']) assert.ok(box.includes(`>${t}</text>`), t);
  assert.equal((box.match(/class="d-body"/g) || []).length, 3, 'three views');
  const cyl = drawDimensions({ shape: 'cylinder', width: 46, height: 118, unit: 'mm' }, L);
  assert.match(cyl, /Ø 46 mm/);
  assert.match(cyl, /<circle class="d-body"/);
  const evil = drawDimensions({ width: 1, height: 1, depth: 1, unit: 'mm' }, { front: '<script>x</script>', side: 'S', top: 'T' });
  assert.doesNotMatch(evil, /<script/);
  assert.doesNotMatch(box, /NaN|Infinity/);
  // Extreme shapes stay finite.
  assert.doesNotMatch(drawDimensions({ width: 1000, height: 1, depth: 1, unit: 'mm' }, L), /NaN|Infinity/);
  assert.doesNotMatch(drawDimensions({ width: 1, height: 1000, depth: 1, unit: 'mm' }, L), /NaN|Infinity/);
});

test('right-to-left and non-Latin text, and replaceable labels', () => {
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('fa-IR'), 'rtl');
  assert.equal(langDir('pt-BR'), 'ltr');
  const doc = {
    company: 'شركة الأفق', product: 'وحدة استشعار', partNumber: 'AF-100', revision: 'ب', date: '2026-03-14', lang: 'ar',
    features: ['دقة عالية'],
    specs: [{ group: 'التغذية' }, { parameter: 'جهد التغذية', min: 1.8, max: 3.6, unit: 'V' }],
    labels: { features: 'الميزات', specs: 'المواصفات الرئيسية', page: 'صفحة', of: 'من' },
  };
  assert.deepEqual(validate(doc).errors, []);
  const html = renderDatasheet(doc);
  assert.match(html, /<html lang="ar" dir="rtl"/);
  assert.match(html, /<h1 class="hero-title" dir="auto">وحدة استشعار<\/h1>/);
  assert.match(html, />المواصفات الرئيسية<\/span>/);
  assert.match(html, /صفحة <b class="pg-x">1<\/b> من/);
  const jp = renderDatasheet({ ...base, company: '北門マイクロ', product: '温湿度センサー', lang: 'ja' });
  assert.match(jp, /温湿度センサー/);
  assert.match(jp, /<html lang="ja" dir="ltr"/);
  const ru = renderDatasheet({ ...base, product: 'Датчик температуры' });
  assert.match(ru, /Датчик температуры/);
});

test('every theme has an id, label, mood, fonts and scoped CSS', () => {
  assert.equal(THEME_IDS.length, 5);
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    assert.ok(Array.isArray(t.fonts) && t.fonts.length >= 2, `${id} fonts`);
    for (const rule of t.css.split('}').map((r) => r.trim()).filter(Boolean)) {
      assert.match(rule, new RegExp(`^\\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
    }
  }
});
