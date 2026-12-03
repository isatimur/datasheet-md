# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-03

First release.

### Added

- Agent skill `datasheet-md` for Claude Code, Cursor, Codex and other agents. The skill asks for missing facts, writes a JSON file, validates it, shows theme previews and renders the datasheet.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `preview`, `pdf` and `themes`.
- Multi-page A4 and US Letter output with a running header and a footer that shows the document number and "Page x of y". Tables split between rows and repeat their header.
- A datasheet holds a header, features, a min/typ/max specs table with groups, a dimension drawing, ordering information and a revision history.
- Dimension drawing from width, height and depth: front, top and side views to scale with dimension lines, for a box or a cylinder.
- Checks: warnings for a minimum above a maximum, a typical value out of range, a missing unit and an unknown unit.
- Five themes: `silicon`, `hazard`, `clinic`, `trail` and `studio`. Replaceable labels for other languages.
- Right-to-left pages for Arabic, Hebrew, Persian and Urdu. All user text is escaped.
- Website on GitHub Pages, built from real engine output.

[Unreleased]: https://github.com/isatimur/datasheet-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/datasheet-md/releases/tag/v0.1.0
