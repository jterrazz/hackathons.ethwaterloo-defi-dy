const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const path = require('node:path');
const test = require('node:test');

process.env.NODE_ENV = 'development';

for (const project of ['app', '0xapp', 'contracts/uma/sponsor-dapp-v2', 'contracts/uma/voter-dapp']) {
  test(project + ' serves a development bundle and browser routes on loopback', async () => {
    const original = process.cwd();
    process.chdir(path.resolve(__dirname, '..', project));
    try {
      const app = createRequire(path.resolve('package.json'));
      const react = createRequire(app.resolve('react-scripts/config/webpackDevServer.config'));
      const DevServer = react('webpack-dev-server');
      const config = app('react-scripts/config/webpackDevServer.config')(undefined, 'localhost');
      const { module } = app('react-scripts/config/webpack.config')('development');
      const compiler = react('webpack')({
        mode: 'development',
        module,
        entry: 'data:text/javascript,console.log("dev-entry-test")',
        output: { filename: 'bundle.js' },
        infrastructureLogging: { level: 'error' },
        stats: 'errors-warnings',
      });
      const server = new DevServer({ ...config, host: '127.0.0.1', port: 0 }, compiler);
      try {
        await server.start();
        const origin = 'http://127.0.0.1:' + server.server.address().port;
        async function read(route, accept) {
          const result = await fetch(origin + route, { headers: { Accept: accept } });
          assert.equal(result.status, 200);
          return result.text();
        }
        assert.match(await read('/bundle.js', 'application/javascript'), /dev-entry-test/);
        assert.ok(server._stats.compilation);
        assert.equal(server.stats.hasErrors(), false, server.stats.toString('errors-only'));
        assert.equal(server.options.allowedHosts, 'auto');
        assert.match(await read('/service-worker.js', 'application/javascript'), /self\.skipWaiting/);
        assert.match(await read('/sample/route', 'text/html'), /id="root"/);
      } finally {
        await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
        await new Promise((resolve, reject) => compiler.close(error => error ? reject(error) : resolve()));
      }
    } finally {
      process.chdir(original);
    }
  });
}
