// The promise to projects on 1.0.0: isInViewport(el) is still exported and answers as before.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as api from '../index.js';

assert.deepEqual(Object.keys(api).sort(), ['isInViewport', 'onInViewport']);

// A stand-in window: 800 pixels high.
globalThis.window = { innerHeight: 800, innerWidth: 1200 };
globalThis.document = { documentElement: { clientHeight: 800, clientWidth: 1200 } };
const el = (top, height = 100) => ({
    getBoundingClientRect: () => ({ top, bottom: top + height, left: 0, right: 300 }),
});

// 1.0.0: true once the top edge is at or above the bottom of the window, and it stays true.
assert.equal(api.isInViewport(el(900)), false);
assert.equal(api.isInViewport(el(800)), true);
assert.equal(api.isInViewport(el(300)), true);
assert.equal(api.isInViewport(el(-2000)), true);

// The optional second argument.
assert.equal(api.isInViewport(el(-2000), { mode: 'visible' }), false);
assert.equal(api.isInViewport(el(750), { mode: 'visible' }), true);
assert.equal(api.isInViewport(el(750), { mode: 'full' }), false);
assert.equal(api.isInViewport(el(300), { mode: 'full' }), true);
assert.equal(api.isInViewport(el(750), { offset: 100 }), false);

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
assert.equal(pkg.exports['.'].default, './index.js');
assert.equal(pkg.exports['./index.js'], './index.js');
assert.equal(pkg.license, 'MIT');
console.log('ok');
