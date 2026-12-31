// Run with Node 24 from apps/web using node --test test/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { ROUTES } from '../src/constants/routes.ts';

test('route paths are unique and root-relative', () => {
  const {future, ...base} = ROUTES;
  const paths = Object.values({...base, ...future});
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) assert.match(path, /^\/(?:[a-z-]+)?$/);
});
