// iPhone-Hjem skal åpne ekte skjermer, ikke bytte fane inne i WebView-en.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Hjem-kortene prøver goNative før de bytter fane i nettversjonen', () => {
  const web = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  for (const act of ['gosky', 'gotips', 'gochall', 'godinner', 'gocal', 'goalbum']) {
    assert.match(web, new RegExp("a === '" + act + "' && goNative\\("), act + ' mangler goNative');
  }
  assert.match(web, /#embed=\(cam\|map\|home\|dinner\|chall\|tips\|sky\|album\|cal\|tv\|lamp\|stars\|focus\|call\|games\|sleep\)/);
  for (const act of ['gofocus', 'gocall', 'gogames', 'gosleep']) {
    assert.match(web, new RegExp("a === '" + act + "' && goNative\\("), act + ' mangler goNative');
  }
});

test('WebScreen kjenner de samme snarveiene som Hjem sender', () => {
  const src = readFileSync(new URL('../components/WebScreen.js', import.meta.url), 'utf8');
  for (const key of ['sky', 'tips', 'chall', 'dinner', 'album', 'cal', 'stars', 'home', 'lamp', 'focus', 'call', 'games', 'sleep']) {
    assert.match(src, new RegExp(key + ':'), 'GO mangler ' + key);
  }
});

test('Utfordringsbilder peker upsert mot den unike nøkkelen', () => {
  const web = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  assert.match(web, /challenge_shots\?on_conflict=family_id,day,member_id/);
});
