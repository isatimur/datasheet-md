# Datasheet JSON

One datasheet is one JSON object. The JSON Schema is in [../schema.json](../schema.json).

## Header

| Field | Required | Limit | What it holds |
| --- | --- | --- | --- |
| `company` | yes | 60 characters | The maker. |
| `product` | yes | 80 characters | The product name. |
| `partNumber` | yes | 40 characters | The main part number. |
| `revision` | yes | 12 characters | The document revision, such as `C`. |
| `date` | yes | 24 characters | The revision date. Use `2026-03-14`; other forms warn. |
| `subtitle` | no | 160 characters | One line that says what the product is. |
| `category` | no | 40 characters | A short label above the name. |
| `docNumber` | no | 40 characters | Shown in the footer. Defaults to the part number. |
| `status` | no | 30 characters | A label such as `Production data` or `Preliminary`. |
| `description` | no | 700 characters | An overview paragraph. |
| `notice` | no | 500 characters | A note at the end, such as a disclaimer. |
| `theme` | no | | `silicon`, `hazard`, `clinic`, `trail` or `studio`. Default `silicon`. |
| `paper` | no | | `a4` or `letter`. Default `a4`. |
| `lang` | no | | A language tag. Default `en`. `ar`, `he`, `fa` and `ur` set the page right to left. |
| `labels` | no | | Replace fixed words. See below. |

Any other field is an error. Sections with no data do not appear, and the rest renumber.

## Lists

- `features`: up to 12 strings, 140 characters each.
- `specs`: up to 60 rows. See below.
- `ordering`: up to 20 rows of `{ "partNumber", "description", "notes" }`. `notes` is optional.
- `revisions`: up to 20 rows of `{ "revision", "date", "changes" }`.

## Specs

A row holds `parameter` and any of `min`, `typ`, `max`, `unit` and `conditions`.

```json
{ "parameter": "Supply voltage", "min": 1.8, "typ": 3.3, "max": 3.6, "unit": "V", "conditions": "25 °C" }
```

- `min`, `typ` and `max` are numbers, or text up to 24 characters such as `"±0.2"` or `"IP54"`.
- A row with only `group` is a heading: `{ "group": "Supply" }`.
- Set `unit` to `""` for a value that has none, such as an address.
- Negative numbers show with a true minus sign.

`validate` warns when:

- `min` is larger than `max`, or `typ` falls outside them (numbers only);
- a row has numbers and no `unit`;
- a unit is not in the engine's list. The warning suggests the usual spelling, for example `uA` becomes `µA`;
- a row has no value at all.

Warnings never block rendering.

## Dimensions

```json
{ "width": 28, "height": 9, "depth": 18, "unit": "mm", "radius": 1.5, "weight": "1.2 g", "note": "Board thickness 1.0 mm." }
```

- The engine draws the front, top and side views to scale and adds dimension lines.
- `unit`: `mm` (default), `cm`, `m`, `in`, `µm` or `ft`. It is the unit of every size here.
- `shape`: `box` (default) or `cylinder`. A cylinder uses `width` as its diameter and takes no `depth`.
- `radius`: an optional corner radius, in the same unit.
- `weight` and `note` are optional text.

## Labels

`labels` replaces any fixed word, so a datasheet can speak any language. Every key is optional text up to 40 characters:

`description`, `features`, `specs`, `dimensions`, `ordering`, `revisions`, `parameter`, `min`, `typ`, `max`, `unit`, `conditions`, `partNumber`, `orderDescription`, `notes`, `revision`, `date`, `changes`, `page`, `of`, `width`, `height`, `depth`, `diameter`, `weight`, `front`, `side`, `top`, `continued`, `document`.

```json
{ "lang": "de", "labels": { "features": "Merkmale", "specs": "Technische Daten", "page": "Seite", "of": "von" } }
```

## Pages

The engine cuts the content into pages of the paper size. Tables and lists split between rows, and a split table repeats its header row with "(continued)" on the heading. Every page has a running header (company, product, part number, revision and date) and a footer (document number, company, "Page x of y").
