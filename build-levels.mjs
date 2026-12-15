// Run from the game repository with a Mojulo checkout and its control dependencies installed.
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const load = name => import(pathToFileURL(resolve(process.argv[2] || '../mojulo', 'control', name)));
const { registerMojuloLoader } = await load('scripts/register-loader.mjs');
await registerMojuloLoader();
const { warlordsOfMarsStart } = await load('lib/graph/gameworld/warlords-of-mars.js');
const { runSteps } = await load('lib/graph/gameworld/runner.js');
const { resolveWorldScene } = await load('lib/graph/worlds/world-scene.js');
const { emitThreeWorld } = await load('lib/graph/scene/scene-three.js');
const shell = JSON.parse(readFileSync('recipe/game.json', 'utf8'));
const id = 'sk_py0pw5ufz7';
const world = { id: 'wom', ...warlordsOfMarsStart({}).world };
const chapters = runSteps(world, {ref: id}).filter(s => s.key.startsWith('level-'));
assert.equal(chapters.length, 4);
for (const {order: {manifest}} of chapters) {
  const ref = manifest.game.levelRef;
  if (process.argv[3] && !ref.includes("-level-" + process.argv[3] + "-")) continue;
  const level = shell.levels.find(l => l.ref === ref);
  assert.ok(level, ref);
  writeFileSync('recipe/' + ref + '.json', JSON.stringify(manifest, null, 2) + '\n');
  global.gc?.();
  console.log('Resolving', ref);
  const { payload } = await resolveWorldScene({ id: ref, name: level.title, manifest });
  const html = emitThreeWorld({...payload, inline:true, walk:true, hud:false});
  assert.ok(html.includes('survey-cutter') && html.includes('function buildHydraDrone'));
  writeFileSync('levels/' + ref + '.html', html);
  console.log(ref, html.length);
  global.gc?.();
}
