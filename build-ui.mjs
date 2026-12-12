// Repaint a shipped play shell using its resolved level contracts, audio and story paths.
// Run from the demo root with a Mojulo checkout that supports staged title and UI art.
import { readFileSync, writeFileSync, accessSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const { emitPlayShell } = await import(pathToFileURL(resolve(process.argv[2] || '../mojulo', 'control/lib/graph/game/play-shell.js')));
function config(html) {
  const line = html.split('\n').find(s => s.startsWith('})({"manifest":'));
  if (!line) throw new Error('Expected a Mojulo play shell');
  return JSON.parse(line.slice(3, line.lastIndexOf('}') + 1));
}
const c = config(readFileSync('game.html', 'utf8'));
const { direction, background, titleArt, art } = JSON.parse(readFileSync('recipe/ui.json'));
for (const path of [background, ...Object.values(titleArt.locales), ...Object.values(art).map(a => a.image)]) accessSync(path);
const game = structuredClone(c.manifest);
game.front.stage = { composition: 'hero-pose', ...game.front.stage, direction };
const html = emitPlayShell(game, c.levels, {
  stingers: { ...c.stingers, menu: c.screens },
  frontStage: { plates: c.stage?.plates || [], warm: c.stage?.warm, background, titleArt },
  uiArt: art
});
const next = config(html);
for (const key of ['levels', 'links', 'flow', 'screens', 'stingers', 'wire']) assert.deepEqual(next[key], c[key], key);
assert.deepEqual(next.manifest.store, c.manifest.store);
assert.ok(html.includes('assets/ui/title.webp') && html.includes('mana-scenery'));
writeFileSync('game.html', html.replace(/^ +$/gm, ''));
