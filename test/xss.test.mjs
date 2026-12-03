// Every piece of user text must reach the page escaped. Two layers:
//   1. known attack strings in every field, theme and paper;
//   2. a seeded property test with random hostile text (replay with the seed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderDatasheet, renderPreview } from '../skills/datasheet-md/scripts/lib/render.mjs';
import { THEME_IDS } from '../skills/datasheet-md/scripts/themes/index.mjs';
import { PAPER_IDS } from '../skills/datasheet-md/scripts/lib/papers.mjs';

const ATTACKS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><svg onload=alert(1)>',
  "'><iframe src=javascript:alert(1)>",
  '</title><script>alert(1)</script>',
  '</style><script>alert(1)</script>',
  '<b onmouseover=alert(1)>bold</b>',
  '&lt;script&gt; already escaped &amp; stays text',
];

/** A document that puts the same string into every text field. */
function everywhere(s) {
  return {
    company: s, product: s, partNumber: s, revision: s, date: s, subtitle: s, category: s, docNumber: s, status: s,
    description: s, notice: s,
    features: [s],
    specs: [{ group: s }, { parameter: s, min: s, typ: s, max: s, unit: s, conditions: s }],
    dimensions: { width: 10, height: 5, depth: 3, unit: 'mm', weight: s, note: s },
    ordering: [{ partNumber: s, description: s, notes: s }],
    revisions: [{ revision: s, date: s, changes: s }],
    labels: Object.fromEntries(['description', 'features', 'specs', 'dimensions', 'ordering', 'revisions', 'parameter', 'min', 'typ', 'max', 'unit', 'conditions', 'partNumber', 'orderDescription', 'notes', 'revision', 'date', 'changes', 'page', 'of', 'width', 'height', 'depth', 'diameter', 'weight', 'front', 'side', 'top', 'continued', 'document'].map((k) => [k, s])),
  };
}

/** The only <script> in a page is the page script; no tag carries an on* handler. */
function assertSafe(html, label) {
  assert.equal((html.match(/<script\b/gi) || []).length, 1, `${label}: one script only`);
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    assert.doesNotMatch(tag.replace(/"[^"]*"/g, '""'), /\son[a-z]+\s*=/i, `${label}: event handler attribute in ${tag.slice(0, 80)}`);
  }
  assert.doesNotMatch(html, /<(img|iframe|b onmouse)\b/i, `${label}: injected tag`);
  assert.doesNotMatch(html, /<svg[^>]*onload/i, `${label}: injected svg`);
  // A quoted attribute value holds escaped text. Only an unquoted javascript: URL would run.
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    assert.doesNotMatch(tag.replace(/"[^"]*"/g, '""'), /javascript:/i, `${label}: javascript: URL in a tag`);
  }
}

test('attack strings in every field, theme and paper are escaped', () => {
  for (const attack of ATTACKS) {
    for (const theme of THEME_IDS) {
      for (const paper of PAPER_IDS) assertSafe(renderDatasheet(everywhere(attack), { theme, paper }), `${theme}/${paper}: ${attack}`);
    }
  }
});

test('each field alone is escaped', () => {
  const attack = ATTACKS[1];
  const full = everywhere('x');
  for (const key of Object.keys(full)) {
    const doc = { ...full };
    const v = full[key];
    doc[key] = Array.isArray(v) ? [JSON.parse(JSON.stringify(v[0]), (k, x) => (typeof x === 'string' ? attack : x))] : typeof v === 'object' ? JSON.parse(JSON.stringify(v), (k, x) => (typeof x === 'string' ? attack : x)) : attack;
    assertSafe(renderDatasheet(doc), key);
  }
});

test('the lang attribute cannot break out of its quotes', () => {
  const html = renderDatasheet({ ...everywhere('x'), lang: 'en" onload="alert(1)' });
  assert.match(html, /lang="en&quot; onload=&quot;alert\(1\)"/);
  assertSafe(html, 'lang');
});

test('preview escapes too', () => {
  assertSafe(renderPreview(everywhere(ATTACKS[0])), 'preview');
});

// mulberry32: small, fast, deterministic.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PIECES = ['<', '>', '"', "'", '&', '/', '=', 'script', 'onerror', ' ', '\n', 'مرحبا', 'שלום', '種', '🌱', 'é', 'x', String.fromCharCode(0x202e), String.fromCharCode(0)];

test('property: random hostile text never injects markup', () => {
  const SEED = 20261203;
  const CASES = 200;
  const r = rng(SEED);
  const text = (max) => Array.from({ length: 1 + Math.floor(r() * max) }, () => PIECES[Math.floor(r() * PIECES.length)]).join('');
  for (let i = 0; i < CASES; i++) {
    const doc = everywhere(text(10));
    doc.description = text(30);
    doc.specs[1].parameter = text(6);
    const theme = THEME_IDS[i % THEME_IDS.length];
    try {
      assertSafe(renderDatasheet(doc, { theme }), `case ${i}`);
    } catch (e) {
      e.message += `\n(seed ${SEED}, case ${i})`;
      throw e;
    }
  }
});
