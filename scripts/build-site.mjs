// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>-<theme>.html  every example in every theme
//   site/shots/<theme>.jpg                 page one of the example that uses that theme
//   site/shots/dims.jpg                    the dimension drawing of the first example
//   site/sitemap.xml                       the home page plus every example page
// Run: npm run site            (shots need Playwright; skip them with --no-shots)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderDatasheet } from '../skills/datasheet-md/scripts/lib/render.mjs';
import { validate } from '../skills/datasheet-md/scripts/lib/validate.mjs';
import { THEME_IDS } from '../skills/datasheet-md/scripts/themes/index.mjs';

const SITE_URL = 'https://isatimur.github.io/datasheet-md/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
// Both folders hold only generated files, so start each build from empty.
rmSync(exDir, { recursive: true, force: true });
rmSync(shotDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const pages = [];
const docs = {};
for (const file of examples) {
  const name = path.basename(file, '.json');
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  docs[name] = doc;
  for (const theme of THEME_IDS) {
    const out = path.join(exDir, `${name}-${theme}.html`);
    writeFileSync(out, renderDatasheet(doc, { theme }));
    pages.push({ out, name, theme });
  }
}
console.log(`rendered ${pages.length} pages into site/examples/`);

const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>`]
  .concat(pages.map((p) => `  <url><loc>${SITE_URL}examples/${path.basename(p.out)}</loc></url>`));
writeFileSync(
  path.join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`wrote site/sitemap.xml: ${urls.length} URLs`);

if (!process.argv.includes('--no-shots')) {
  const { loadPlaywright, openCard } = await import('./load-playwright.mjs');
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 1.4 });
  for (const theme of THEME_IDS) {
    // The example that was written for this theme.
    const name = Object.keys(docs).find((n) => docs[n].theme === theme) || Object.keys(docs)[0];
    await openCard(page, path.join(exDir, `${name}-${theme}.html`));
    const fit = await page.evaluate(() => document.documentElement.dataset.fit);
    if (fit !== 'ok') throw new Error(`${name}-${theme}: the content does not fit its pages`);
    await (await page.$('.pages .sheet')).screenshot({ path: path.join(shotDir, `${theme}.jpg`), type: 'jpeg', quality: 84 });
    console.log(`shot site/shots/${theme}.jpg (${name})`);
    if (theme === 'silicon') {
      await (await page.$('.pages .sec-dims')).screenshot({ path: path.join(shotDir, 'dims.jpg'), type: 'jpeg', quality: 88 });
      console.log('shot site/shots/dims.jpg');
    }
  }
  await browser.close();
}
