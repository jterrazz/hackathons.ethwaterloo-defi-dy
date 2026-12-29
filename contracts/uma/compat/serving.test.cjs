const assert = require("node:assert/strict");
const { once } = require("node:events");
const { Server } = require("node:http");
const test = require("node:test");

test("only POST requests trigger work and wait for its result", async t => {
  process.env.NODE_ENV = "test";
  process.env.PORT = "0";
  const { triggerOnRequest } = require("../core/utils/Serving.js");
  const listen = Server.prototype.listen;
  let server;
  t.mock.method(Server.prototype, "listen", function(port, ready) {
    assert.equal(port, "0");
    server = listen.call(this, 0, "127.0.0.1", ready);
    return server;
  });

  let attempts = 0;
  let completed = 0;
  await triggerOnRequest(async () => {
    attempts += 1;
    await new Promise(resolve => setImmediate(resolve));
    if (attempts === 2) throw new Error("test failure");
    completed += 1;
  });
  t.after(() => new Promise(resolve => server.close(resolve)));
  if (!server.listening) await once(server, "listening");
  const url = "http://127.0.0.1:" + server.address().port;
  const post = () => fetch(url, { method: "POST" });

  assert.equal((await fetch(url)).status, 404);
  assert.equal(attempts, 0);
  const result = await post();
  assert.equal(result.status, 200);
  assert.equal(await result.text(), "Done.");
  assert.equal(completed, 1);
  assert.equal((await post()).status, 500);
  assert.equal(completed, 1);
  assert.equal((await post()).status, 200);
  assert.equal(attempts, 3);
  assert.equal(completed, 2);
});
