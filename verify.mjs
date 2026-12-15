// Check the Pages entry point, level contracts and embedded survey equipment.
import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { Script } from 'node:vm';
const read = path => readFileSync(path, 'utf8');
const shell = read('game.html');
const row = shell.split('\n').find(s => s.startsWith('})({"manifest":'));
const game = JSON.parse(row.slice(3, row.lastIndexOf('}') + 1));
const recipe = JSON.parse(read('recipe/game.json'));
assert.equal(game.levels.length, 4);
assert.deepEqual(game.manifest.store, recipe.store);
assert.ok(existsSync(game.screens));
assert.ok(read('index.html').includes('game.html?v=1215-survey'));
for (const [i, level] of game.levels.entries()) {
  const {ref, gate, contract, src} = level;
  assert.equal(ref, recipe.levels[i].ref);
  assert.deepEqual(gate, recipe.levels[i].gate ?? null);
  const html = read(src.split('?')[0]);
  for (const [asset] of html.matchAll(/\.\.\/assets\/shared\/[a-z0-9-]+\.(?:png|js)/g)) {
    assert.ok(existsSync('levels/' + asset), asset);
  }
  const source = JSON.parse(read('recipe/' + ref + '.json'));
  const line = html.split('\n').find(l => l.startsWith('const __GAME = '));
  assert.deepEqual(contract, JSON.parse(line.slice(15, line.lastIndexOf('}') + 1)));
  assert.equal(contract.levelRef, ref);
  assert.equal(source.camera.frameKit, 'survey');
  assert.equal(source.entities.find(e=>e.id === 'player').rule.slots.backR.kind, 'cutter');
  assert.ok(html.includes('survey-cutter') && html.includes('function buildHydraDrone'));
  assert.equal(html.includes('function surveyArrival('), i === 0);
  if (!i) {
    assert.deepEqual(source.camera.scanTimes.filter(Boolean), [10,10,10]);
    assert.ok(html.includes('data:audio/mpeg;base64,'));
  }
  for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(m[1], { filename: ref });
  console.log('Verified', ref);
}
