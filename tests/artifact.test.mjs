import { games } from '../src/catalog/library.js';
import { htmlEntries } from '../scripts/routes.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { sections } from '../src/catalog/registry.js';
import { hostedGames } from '../src/catalog/games.js';
import { createStaticServer } from '../scripts/server.mjs';
import { safePath } from '../scripts/files.mjs';
import { checkArtifact, artifactFiles } from '../scripts/check-artifact.mjs';
import { repoRoot, distRoot } from '../scripts/paths.mjs';

const retired = ['/v2/', '/v2/tools/', '/mysteries/', '/tr/mysteries/', '/lab/', '/lab/guzel-sozler/', '/laboratuvar/qr-kod-olusturucu.html', '/tools/', '/tools/alphabet-lab/', '/tools/image-compressor/', '/tools/lucky-draw/', '/tools/pixel-art-grid/', '/p/', '/play/port-404-8/', '/game-builds/port-404-8/1.3-rc1/', '/robot-rig/', '/robot-rig.zip', '/tanitim/katovia-tanitim.html'];

test('production contains only current pages, game assets and essential static files', async () => {
  assert.deepEqual(await checkArtifact(), { pages: htmlEntries.length, games: games.length });
  assert.deepEqual(sections.map(section => section.id), ['today', 'play', 'challenge', 'create']);
  assert.ok(hostedGames.length >= 6);
  const files = await artifactFiles();
  for (const path of files) {
    assert.doesNotMatch(path, /^(?:v2|lab|laboratuvar|tools|mysteries|p|robot-rig|tanitim|src|docs|scripts|node_modules|\.git)\//);
    assert.doesNotMatch(path, /port-404-8|robot-rig/);
    if (/\.(?:html|js|css|xml)$/.test(path)) {
      const text = await readFile(resolve(distRoot, path), 'utf8');
      assert.doesNotMatch(text, /PORT 404\/\/8|Quiz Creator|Alphabet Lab|Beautiful Quotes|Robot Companion|data-mystery-entry|data-creator/i, path);
      assert.doesNotMatch(text, /(?:href|src)=["']\/(?:tools|lab|laboratuvar|mysteries|tr\/mysteries|p|v2)\//, path);
    }
  }
  for (const path of ['index.html', 'robot-rig', 'robot-rig.zip', 'laboratuvar', 'Yeni klasör', 'tanitim', 'src/tools', 'src/creator', 'src/mysteries', 'src/content/mysteries', 'game-builds/port-404-8', 'site/v2', 'site/lab', 'site/tools', 'site/mysteries', 'site/p']) {
    await assert.rejects(access(resolve(repoRoot, path)), path);
  }
});

test('allowlist paths cannot escape their output directory', () => {
  for (const path of ['../index.html', '/index.html', 'C:/private', 'foo\\bar', './index.html']) assert.throws(() => safePath(repoRoot, path));
});

test('current pages load directly; removed routes return a real 404', async () => {
  const server = createStaticServer(distRoot);
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    for (const route of ['/', ...sections.map(section => section.route), '/create/language-forge/', '/d/?id=v1.300', ...hostedGames.flatMap(game => [game.route, game.runtime])]) {
      assert.equal((await fetch(base + route)).status, 200, route);
    }
    for (const route of retired) {
      const response = await fetch(base + route);
      assert.equal(response.status, 404, route);
      assert.match(await response.text(), /404 \/ KATOVIA/);
    }
    assert.equal((await fetch(base + '/today', { redirect: 'manual' })).status, 301);
    for (const file of ['CNAME', 'app-ads.txt']) assert.deepEqual(await readFile(resolve(distRoot, file)), await readFile(resolve(repoRoot, file)));
  } finally { await new Promise(done => server.close(done)); }
});
