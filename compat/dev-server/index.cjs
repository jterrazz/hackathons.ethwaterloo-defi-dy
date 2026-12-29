const { Router } = require('express');
const DevServer = require('webpack-server');

// React Scripts 5 supplies two middleware hooks and closes the server on SIGINT.
module.exports = class ReactDevServer extends DevServer {
  constructor(config, compiler) {
    const { https, onBeforeSetupMiddleware, onAfterSetupMiddleware, ...options } = config;

    // Use the server's own host, origin and response header defaults for these local apps.
    delete options.allowedHosts;
    delete options.headers;
    if (https) {
      options.server = https === true ? 'https' : { type: 'https', options: https };
    }
    // CRA's last rule treats .cjs as a downloadable asset. The hot reload client imports
    // webpack's two CommonJS logger modules as code.
    const rules = compiler.options.module.rules.find(rule => Array.isArray(rule.oneOf));
    if (rules) {
      rules.oneOf.unshift({
        test: /[\\/]webpack-dev-middleware[\\/]client[\\/]modules[\\/]logger[\\/].+\.cjs$/,
        type: 'javascript/auto',
      });
    }
    super({
      ...options,
      setupMiddlewares(stack, server) {
        onBeforeSetupMiddleware(server);
        const tail = Router();
        onAfterSetupMiddleware({ app: tail });
        return [...stack, tail];
      },
    }, compiler);
  }

  // The source map handler still reads the previous field name.
  get _stats() {
    return this.stats;
  }

  close(callback) {
    this.stopCallback(callback);
  }
};
