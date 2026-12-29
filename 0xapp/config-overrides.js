const NodePolyfillPlugin = require('node-polyfill-webpack-plugin');

// The 0x client imports Node built-ins that webpack 5 no longer provides for browsers.
module.exports = function configure(config) {
    config.plugins.push(new NodePolyfillPlugin());
    // Ethers 4 ships a self-contained browser bundle with its own module loader.
    config.module.noParse = /[\\/]ethers[\\/]dist[\\/]ethers\.min\.js$/;
    if (config.cache && config.cache.type === 'filesystem') {
        config.cache.buildDependencies.config.push(__filename);
    }
    return config;
};
