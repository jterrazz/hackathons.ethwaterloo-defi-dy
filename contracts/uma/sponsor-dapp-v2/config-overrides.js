const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { pathToFileURL } = require("node:url");
const NodePolyfillPlugin = require("node-polyfill-webpack-plugin");

// The pinned UMA styles expect shared variables. Give each Sass module that scope
// in memory so assets:install can preserve the original files and local edits.
const styles = {
  canonicalize(url) {
    const match = /^uma:([a-z-]+)$/.exec(url);
    return match ? pathToFileURL(join(__dirname, "src/assets/scss/modules", `_${match[1]}.scss`)) : null;
  },
  load(url) {
    const variables = url.pathname.endsWith("/_variables.scss") ? "" : "@use 'uma:variables' as *;\n";
    return { contents: variables + readFileSync(url, "utf8"), syntax: "scss" };
  }
};

module.exports = function configure(config) {
  // Drizzle depends on Node built-ins that webpack 5 no longer injects.
  config.plugins.push(new NodePolyfillPlugin());
  for (const rule of config.module.rules.find(rule => rule.oneOf).oneOf) {
    const sass = rule.use?.find(item => item.loader === require.resolve("sass-loader"));
    if (sass) {
      sass.options.sassOptions = { importers: [styles] };
    }
  }
  return config;
};
