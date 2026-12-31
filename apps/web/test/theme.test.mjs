import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
for (const [stored, dark, expected] of [['light', true, 'light'], ['dark', false, 'dark'],
  ['invalid', true, 'dark'], [null, false, 'light'], ['blocked', true, 'light']]) {
  test('initial theme with storage ' + stored, () => {
    const root = {style: {}, dataset: {}};
    runInNewContext(script, {
      document: {documentElement: root},
      window: {matchMedia: () => ({matches: dark})},
      localStorage: {getItem() {
        if (stored === 'blocked') throw Error('Storage unavailable');
        return stored;
      }}
    });
    assert.equal(root.dataset.theme, expected);
    assert.equal(root.style.colorScheme, expected);
  });
}
