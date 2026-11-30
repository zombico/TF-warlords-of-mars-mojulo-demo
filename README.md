# Terraformers: Warlords of Mars

**Play it:** https://zombico.github.io/TF-warlords-of-mars-mojulo-demo/ (GitHub Pages serves this folder as it is)

A standalone playable game exported from [mojulo](https://github.com/zombico/mojulo) — recipes, not renders: `recipe/` is the sovereign source, everything else is its deterministic derived render.

## Provenance

- game ref: `sk_py0pw5ufz7-game`
- manifest sha256/16: `1e0477d5af17fdbf`
- levels: 2 minted level worlds (one `recipe/<ref>.json` each)

## How to play

Serve this folder with any static server and open `game.html`:

```bash
npx serve .        # or: python3 -m http.server
```

GitHub Pages works as-is (the folder has zero EXTERNAL dependencies — no CDN).
Level pages fetch the shared rigged-figure bank from `assets/figures/` within
this folder (hoisted out of each page so no file tops static hosts' size
limits, and the browser caches the suits across levels) — so the folder needs
an HTTP server; opening `game.html` via `file://` will not load levels.

## How to re-mint

On any host running mojulo, the recipes under `recipe/` reproduce this artifact:
each `recipe/<ref>.json` is a world manifest (`compose_world` + its `game:`
channel mints the level), and `recipe/game.json` is the game manifest
(`create_game` promotes the levels back into this shell). Same recipes → the
same game, byte-for-byte where it matters.

## Files

- `game.html` — 410 KB
- `recipe/` — 3 files, 800 KB
- `assets/` — 20 files, 13 MB
- `levels/` — 2 files, 42 MB
