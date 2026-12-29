// Blockstream calls the module, while ethers and web3 read its v4 method.
const { v4 } = require('uuid-runtime')

module.exports = Object.assign((...args) => v4(...args), { v4 })
