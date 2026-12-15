// Repaint a shipped play shell using its resolved level contracts, audio and story paths.
// Run from the demo root with a Mojulo checkout that supports staged title and UI art.
import { readFileSync, writeFileSync, accessSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const { emitPlayShell } = await import(pathToFileURL(resolve(process.argv[2] || '../mojulo', 'control/lib/graph/game/play-shell.js')));
const { ILLUSTRATED_MENU_CSS, installLevelHud } = await import(pathToFileURL(resolve(process.argv[2] || '../mojulo', 'control/lib/mana-ui/illustrated-menu.js')));
function config(html) {
  const line = html.split('\n').find(s => s.startsWith('})({"manifest":'));
  if (!line) throw new Error('Expected a Mojulo play shell');
  return JSON.parse(line.slice(3, line.lastIndexOf('}') + 1));
}
const c = config(readFileSync('game.html', 'utf8'));
const { direction, background, titleArt, art, words } = JSON.parse(readFileSync('recipe/ui.json'));
for (const path of ['assets/ui/crest.webp', 'assets/ui/hud.css', background, ...Object.values(titleArt.locales), ...Object.values(art).map(a => a.image)]) accessSync(path);
// Use the compiled level contracts, including objectives and result events.
// Keep each published ref and gate stable so existing saves can still progress.
for (const level of c.levels) {
  const src = 'levels/' + level.ref + '.html';
  const page = readFileSync(src, 'utf8');
  const line = page.split('\n').find(s => s.startsWith('const __GAME = '));
  assert.ok(line, src);
  level.contract = JSON.parse(line.slice('const __GAME = '.length, line.lastIndexOf('}') + 1));
  assert.equal(level.contract.levelRef, level.ref);
  level.src = src + '?v=1215-survey';
}
const game = structuredClone(c.manifest);
game.front.stage = { composition: 'hero-pose', ...game.front.stage, direction };
game.ui.languages = { ...game.ui.languages, en: words };
const html = emitPlayShell(game, c.levels, {
  stingers: { ...c.stingers, menu: c.screens },
  frontStage: { plates: c.stage?.plates || [], warm: c.stage?.warm, background, titleArt },
  uiArt: art
});
const next = config(html);
for (const key of ['levels', 'links', 'flow', 'screens', 'stingers', 'wire']) assert.deepEqual(next[key], c[key], key);
assert.deepEqual(next.manifest.store, c.manifest.store);
assert.ok(html.includes('assets/ui/title.webp') && html.includes('mana-scenery'));
// Fit the sunrise and the Vanguard between the logo and controls on narrow displays.
const portrait = `@media (max-aspect-ratio: 4/5) {
  #stage .st-ground.pic {
    background:linear-gradient(180deg,#050709 20%,transparent 28% 62%,#050709 80%),
      var(--st-pic) 88% 50% / auto 60% no-repeat #050709;
    background-position:center,88% 50% !important;
  }
  body[data-screen=title] #mana .mana-screen>.mana-stack {top:69%;max-height:23%}
}`;
const hud = JSON.stringify(readFileSync('assets/ui/hud.css', 'utf8')).replace(/</g, '\\u003c');
const sheet = portrait + readFileSync('assets/ui/menus.css', 'utf8') + ILLUSTRATED_MENU_CSS;
writeFileSync('game.html', html
  .replace('</style>', () => sheet + '</style>')
  .replace('</body>', () => `<script>(${installLevelHud})(${hud})</script></body>`)
  .replace(/^ +$/gm, ''));
