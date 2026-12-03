# datasheet-md

[![CI](https://github.com/isatimur/datasheet-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/datasheet-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/datasheet-md)](https://github.com/isatimur/datasheet-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-0e1726)](https://isatimur.github.io/datasheet-md/)

Turn a short JSON file into a product datasheet engineers actually read.

![Page one of a sensor module datasheet in the silicon theme: navy rules, a part number table, numbered sections](site/shots/silicon.jpg)

datasheet-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/datasheet-md/

## What it does

- Turns product facts into a small JSON file, and the JSON into one print-ready, multi-page HTML datasheet.
- Lays out a header with part number, revision and date, features, a min/typ/max specs table, ordering information and a revision history.
- Draws a dimension drawing from width, height and depth: front, top and side views to scale, with dimension lines.
- Repeats the header and footer on every page, with "Page x of y" and the document number. A4 and US Letter.
- Warns when a minimum is above a maximum, a typical value is out of range, or a unit looks wrong.
- Ships five themes, each with its own type and layout. Escapes all user text, and sets right-to-left pages.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/datasheet-md
/plugin install datasheet-md@datasheet-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/datasheet-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/datasheet-md render sensor.json --out sensor.html
```

## Ask your agent

> Make a datasheet for our NG-TH300 humidity sensor module. Here are the specs from the lab sheet.

The skill will:

1. Ask for the facts it does not have yet.
2. Write a small JSON file next to your notes.
3. Validate it and show you each warning.
4. Show page one in every theme, so you can pick one.
5. Render the datasheet and open it for you to print.

The skill never invents a number.

## Themes

| | | | | |
| --- | --- | --- | --- | --- |
| ![Silicon](site/shots/silicon.jpg) **silicon** semiconductor classic | ![Hazard](site/shots/hazard.jpg) **hazard** industrial yellow and black | ![Clinic](site/shots/clinic.jpg) **clinic** medical clean | ![Trail](site/shots/trail.jpg) **trail** outdoor gear | ![Studio](site/shots/studio.jpg) **studio** hi-fi luxe |

More in [skills/datasheet-md/references/themes.md](skills/datasheet-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/datasheet-md.mjs <command>`.

```text
datasheet-md validate <datasheet.json>
datasheet-md render   <datasheet.json> [--theme silicon|hazard|clinic|trail|studio] [--paper a4|letter] [--out datasheet.html]
datasheet-md preview  <datasheet.json> [--themes a,b] [--out previews.html]
datasheet-md pdf      <datasheet.html> [--out datasheet.pdf]    # only when Playwright is installed
datasheet-md themes
```

The input format is in [skills/datasheet-md/references/schema.md](skills/datasheet-md/references/schema.md) and [schema/datasheet-md.schema.json](schema/datasheet-md.schema.json). The five examples in [examples/](examples/) are fictional products from fictional companies. Their numbers are sample values.

## Develop

```bash
npm test             # engine, XSS, CLI and repo tests (node --test, no dependencies)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x paper prints with a repeating header and footer (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
