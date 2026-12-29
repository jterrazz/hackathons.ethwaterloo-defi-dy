// Offline builds use the locked compiler without loading network settings or wallets.
module.exports = {
  working_directory: process.cwd(),
  compilers: {
    solc: { version: require.resolve("solc/soljson.js") }
  }
};
