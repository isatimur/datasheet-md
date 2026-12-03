// Prove the print layout: render every example in every theme on every paper,
// print each to PDF in Chromium, and require that
//   - the PDF has exactly as many pages as the page script made sheets,
//   - no sheet overflows (data-fit="ok"),
//   - every sheet has its running header and footer, and "Page x of y" counts right,
//   - a datasheet runs 1 to 4 pages (a longer one means the layout broke).
// Run: npm run print-check [-- outDir]   (needs Playwright, see load-playwright.mjs)
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, openCard, countPdfPages } from './load-playwright.mjs';
import { renderDatasheet } from '../skills/datasheet-md/scripts/lib/render.mjs';
import { validate } from '../skills/datasheet-md/scripts/lib/validate.mjs';
import { PAPER_IDS } from '../skills/datasheet-md/scripts/lib/papers.mjs';
import { THEME_IDS } from '../skills/datasheet-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = process.argv[2] || path.join(root, '.cache', 'print-check');
mkdirSync(outDir, { recursive: true });

const MAX_PAGES = 4;

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
if (!examples.length) throw new Error('no examples/*.json to check');

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
let failures = 0;
let total = 0;
for (const file of examples) {
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const name = `${path.basename(file, '.json')}-${theme}-${paper}`;
      const html = path.join(outDir, `${name}.html`);
      writeFileSync(html, renderDatasheet(doc, { theme, paper }));
      await openCard(page, html);
      await page.emulateMedia({ media: 'print' });
      const info = await page.evaluate(() => {
        const sheets = [...document.querySelectorAll('.pages .sheet')];
        return {
          fit: document.documentElement.dataset.fit,
          sheets: sheets.length,
          chrome: sheets.every((s) => s.querySelector('.run-head') && s.querySelector('.run-foot')),
          numbered: sheets.every((s, i) => s.querySelector('.pg-x').textContent === String(i + 1) && s.querySelector('.pg-y').textContent === String(sheets.length)),
        };
      });
      const pdf = await page.pdf({ path: path.join(outDir, `${name}.pdf`), preferCSSPageSize: true, printBackground: true });
      await page.emulateMedia({ media: 'screen' });
      const pages = countPdfPages(pdf);
      const ok = pages === info.sheets && info.sheets >= 1 && info.sheets <= MAX_PAGES && info.fit === 'ok' && info.chrome && info.numbered;
      total++;
      if (!ok) failures++;
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${pages} pdf page${pages === 1 ? '' : 's'}, ${info.sheets} sheets, fit=${info.fit}${info.chrome && info.numbered ? '' : ', header/footer or page numbers wrong'}`);
    }
  }
}
await browser.close();
console.log(failures ? `${failures} of ${total} layouts failed` : `all ${total} layouts print with a repeating header and footer and no overflow (PDFs in ${path.relative(root, outDir) || outDir})`);
process.exit(failures ? 1 : 0);
