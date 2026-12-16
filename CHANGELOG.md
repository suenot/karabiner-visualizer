# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.1] - 2026-12-16

### Fixed

- `npm audit` goes from 21 vulnerabilities (2 critical: `next`, `cross-spawn`) to 0. Updated Next.js and eslint-config-next to 16.5.2, React to 19.3.1, and minor versions of Tailwind CSS, tsx and type packages. ([#3](https://github.com/suenot/karabiner-visualizer/issues/3))
- `npm run lint` passes again. The rule page follows back/forward navigation of `?rule=` without calling setState inside an effect.

### Added

- GitHub Actions CI: lint, tests, type check, build and `npm audit --audit-level=high` on every push and pull request.

## [0.2.0] - 2026-12-16

### Fixed

- Linux and Windows ports now send Home and End for the macOS Command + Left/Right shortcut. Before, they sent Win/Super + Arrow, which snaps windows on those systems. Command + Up/Down becomes Ctrl + Home/End, and Option + Left/Right becomes Ctrl + Left/Right. The Karabiner view keeps the original JSON. ([#1](https://github.com/suenot/karabiner-visualizer/issues/1))

### Added

- The site header shows the version, linked to this changelog.
- `npm test` runs tests for the PC translation and the five port converters.

## [0.1.0] - 2026-05-25

### Added

- SVG keyboard view of Karabiner-Elements rules: ANSI and ISO layouts, per-key action overlay, modifier-layer tabs.
- Constructor on `/`: paste, edit or pick a preset of rules and watch the keyboard update live; ANSI/ISO toggle with auto-detect.
- User pages on `/u/<user>` that load rules from that user's GitHub repo.
- Ports of each rule to kanata, AutoHotkey v2, keyd, xremap and KMonad, shown as tabs in the JSON viewer and written into the rules repo by `scripts/generate-ports.ts`.
- Gallery of community rule classics, grouped by category.

### Changed

- The default rules are fetched at build time, so the page makes no GitHub requests at runtime.

[Unreleased]: https://github.com/suenot/karabiner-visualizer/compare/v0.2.1...HEAD
[0.2.1]: https://github.com/suenot/karabiner-visualizer/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/suenot/karabiner-visualizer/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/suenot/karabiner-visualizer/releases/tag/v0.1.0
