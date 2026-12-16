# karabiner-visualizer

Next.js frontend that renders [Karabiner-Elements](https://karabiner-elements.pqrs.org/) `complex_modifications` rule JSON files as interactive SVG keyboard layouts.

Companion repo: [suenot/karabiner](https://github.com/suenot/karabiner) — the actual rule configs being visualized.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- SVG-based keyboard rendering

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Ports

Each rule can be exported to kanata, AutoHotkey v2, keyd, xremap and KMonad. To regenerate the ports in the rules repo (a sibling checkout at `../karabiner`):

```bash
npx tsx scripts/generate-ports.ts
```

The macOS text-navigation shortcuts are translated for PCs: Command + Left/Right becomes Home/End, Command + Up/Down becomes Ctrl + Home/End, Option + Left/Right becomes Ctrl + Left/Right.

## Tests

```bash
npm test
```

## Changes

See [CHANGELOG.md](CHANGELOG.md).
