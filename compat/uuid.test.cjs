const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const test = require('node:test');

const app = createRequire(require.resolve('../0xapp/package.json'));

test('the 0x client can call UUID through all three historical imports', () => {
  const uuid = app('uuid');
  const v4 = app('uuid/v4');
  const runtime = createRequire(app.resolve('uuid'))('uuid-runtime');

  assert.equal(uuid.v4, runtime.v4);
  assert.equal(v4, runtime.v4);
  for (const generate of [uuid, uuid.v4, v4]) {
    const random = Uint8Array.from({ length: 16 }, (_, index) => index);
    assert.equal(generate({ random }), '00010203-0405-4607-8809-0a0b0c0d0e0f');
  }
});
