// Let all four chapters share the same PNG texture arrays and Three.js modules.
// Keep the import map and image URLs relative to the level, including on project Pages.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
mkdirSync('assets/shared', {recursive:true});
for (const name of readdirSync('levels').filter(n => n.endsWith('.html'))) {
  const file = 'levels/' + name;
  const page = readFileSync(file, 'utf8');
  if (!page.includes('survey-cutter')) continue;
  let packed = page.replace(/data:(image\/png|text\/javascript);base64,([A-Za-z0-9+/=]+)/g, (_,mime,b64) => {
    if (b64.length < 50000) return _;
    const bytes = Buffer.from(b64,'base64');
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0,16);
    const path = 'assets/shared/' + hash + (mime === 'image/png' ? '.png' : '.js');
    writeFileSync(path,bytes);
    return '../' + path;
  });
  // Split large figure banks into an ES module alongside the shared maps.
  if (Buffer.byteLength(packed) > 12_000_000) {
    packed = packed.replace(/^const __FIG = (\{.*\});/m, (_, data) => {
      JSON.parse(data);
      const hash = createHash('sha256').update(data).digest('hex').slice(0,16);
      const path = 'assets/shared/figures-' + hash + '.js';
      writeFileSync(path, 'export default ' + data + ';\n');
      return 'import __FIG from "../' + path + '";';
    });
  }
  packed = packed.replace(/^[ \t]+$/gm, '');
  if (page !== packed) writeFileSync(file,packed);
  console.log(file, Buffer.byteLength(packed));
}
