---
name: datasheet-md
description: Turn product facts into a print-ready technical datasheet or spec sheet, as one multi-page HTML file in A4 or US Letter with a repeating header and footer. Covers a header with part number and revision, features, a min/typ/max specs table, a dimension drawing drawn from width, height and depth, ordering information and a revision history. Use when the user wants a datasheet, a spec sheet, a product data sheet or a tech spec PDF for a device, module, appliance or gear.
license: MIT
metadata:
  author: isatimur
  version: "0.1.0"
  homepage: https://isatimur.github.io/datasheet-md/
  repository: https://github.com/isatimur/datasheet-md
---

# datasheet-md

Turn the user's product facts into one datasheet: a header, features, a key specifications table, a dimension drawing, ordering information and a revision history. The output is one HTML file. The user opens it and prints it, or saves it as PDF.

## Run the engine

The engine is one zero-dependency Node script in this skill's folder. It needs Node 20 or newer.

```bash
node "${CLAUDE_SKILL_DIR}/scripts/datasheet-md.mjs" help
```

If `${CLAUDE_SKILL_DIR}` is empty in your agent, use the folder that holds this SKILL.md: `node "<skill-folder>/scripts/datasheet-md.mjs" help`. Keep the quotes; the command works in bash and zsh. In a clone of the repository, `node cli/datasheet-md.mjs` runs the same engine.

Below, `ENGINE` stands for the full path to `scripts/datasheet-md.mjs`.

## Rules

- **Never invent a number.** Use only the values, units, part numbers and dates the user gives. Ask for what is missing. A blank cell is better than a guess.
- **Keep the user's units.** Do not convert. Write `µA`, `Ω` and `°C` with the real symbols.
- **Keep the user's files.** Do not overwrite or delete their notes or JSON.
- Write in the user's language. Set `lang`, and replace the fixed words through `labels` (see [references/schema.md](references/schema.md)). Arabic, Hebrew, Persian and Urdu set the page right to left.
- Fictional or sample data: say so in `notice`.

## Workflow

### 1. Collect the facts

Ask in one message for what you do not have yet:

- company, product name, main part number, revision and date (use `2026-03-14`);
- the specs: parameter, min, typ, max, unit and test conditions;
- the size (width, height, depth, unit; a cylinder has a diameter and a height) and the weight;
- the ordering part numbers, the revision history, and a short feature list.

Ask for the paper size only if the user cares (default A4). If the user says "no questions", take the defaults: theme `silicon`, paper `a4`, and leave out any section you have no facts for. Say which defaults you took.

### 2. Write the JSON

Write `datasheet.json` next to the user's notes. Every field is in [references/schema.md](references/schema.md).

```json
{
  "company": "Northgate Microsystems",
  "product": "NG-TH300",
  "partNumber": "NGM-TH300-I2C",
  "revision": "C",
  "date": "2026-03-14",
  "features": ["Supply range of 1.8 V to 3.6 V"],
  "specs": [
    { "group": "Supply" },
    { "parameter": "Supply voltage", "min": 1.8, "typ": 3.3, "max": 3.6, "unit": "V" }
  ],
  "dimensions": { "width": 28, "height": 9, "depth": 18, "unit": "mm" },
  "theme": "silicon"
}
```

A row with only `group` starts a new group in the specs table. Leave `min`, `typ` or `max` out when the datasheet has no such value.

### 3. Validate

```bash
node "ENGINE" validate datasheet.json
```

Fix every error and run it again. Read each warning with the user: it flags a minimum above a maximum, a typical value outside its range, and a unit the engine does not know. Fix the number or the unit. Do not hide a warning by deleting the value.

### 4. Show the themes

Skip this step when the user named a theme. Otherwise render page one in every theme side by side and ask the user to pick one. The themes are in [references/themes.md](references/themes.md).

```bash
node "ENGINE" preview datasheet.json --out datasheet-previews.html
```

Open the file: `open` on macOS, `xdg-open` on Linux, `start` on Windows.

### 5. Render and open

```bash
node "ENGINE" render datasheet.json --theme silicon --paper a4 --out datasheet.html
```

Open `datasheet.html`. To print: margins "None", "Background graphics" on, scale 100%.

`node "ENGINE" pdf datasheet.html --out datasheet.pdf` writes a PDF when Playwright is installed. If it is not, the command says so; tell the user to print from the browser instead.

## Report back

Tell the user the output path, the theme, the paper, the page count (the footer shows "Page x of y"), and any warnings. Keep it short.

## Troubleshooting

- **A page looks plain offline.** Themes load Google Fonts. Without a network they fall back to local fonts. `--no-webfonts` skips the font link on purpose.
- **An extra blank page prints.** Set margins to "None" and scale to 100%.
- **The dark theme prints pale.** Turn "Background graphics" on.
- **A table row sits alone on a page.** Shorten a row, or cut one conditions text. The engine splits tables between rows and repeats the table header.

## Related skills

When the job grows past datasheet-md, suggest the skill that picks it up. These install from the same Artifacts marketplace (`/plugin marketplace add isatimur/artifacts-timurisa`); see https://artifacts.timurisa.com/skill/datasheet-md.

- `manual-md`, when the product needs a quick-start guide: `/plugin install manual-md@artifacts`
- `catalog-md`, when the product sits in a catalogue: `/plugin install catalog-md@artifacts`
- `onepager-md`, when sales need a one-page summary: `/plugin install onepager-md@artifacts`
