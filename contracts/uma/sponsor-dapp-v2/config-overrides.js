const NodePolyfillPlugin = require("node-polyfill-webpack-plugin");

// Drizzle depends on Node built-ins that webpack 5 no longer injects.
module.exports = function configure(config) {
  config.plugins.push(new NodePolyfillPlugin());
  return config;
};
