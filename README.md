# defi-dy

Derivatives of Defi protocols made for the ETHWaterloo hackathon in 36 hours.

> Hey there – I’m Jean-Baptiste, just another developer doing weird things with code. All my projects live on [jterrazz.com](https://jterrazz.com) – complete with backstories and lessons learned. Feel free to poke around – you might just find something useful!

## Rebuild the demo locally

Use Node.js 24 and Yarn Classic 1.22.22. Each directory owns its lockfile.
This is a historical demo. The original networks and wallet integrations are
obsolete, and the dependency tree still has advisories. Use an isolated checkout
without accounts, private keys or funds.

```bash
export CI=true GENERATE_SOURCEMAP=false
for dir in . app 0xapp contracts/tokensale contracts/uma contracts/uma/sponsor-dapp-v2 contracts/uma/voter-dapp
do
  (cd "$dir" && yarn install --frozen-lockfile --ignore-scripts) || exit 1
done
(cd app && yarn build && yarn test --watchAll=false --runInBand)
(cd 0xapp && yarn lint && REACT_APP_NETWORK_ID=50 yarn build && yarn test --watchAll=false --runInBand)
```

The two UMA interfaces import contract artifacts and assets omitted from the
original checkout. The compile scripts use the locked Solidity 0.5.8 compiler
without a provider. The asset command needs Git and network access. It only
fills missing public files and Sass modules from the matching revision of
UMA Protocol and preserves local edits.

```bash
(cd contracts/uma && yarn test:truffle-db)
(cd contracts/uma && yarn compile:tokensale && yarn compile:local)
for dir in contracts/uma/sponsor-dapp-v2 contracts/uma/voter-dapp
do
  (cd "$dir" && yarn assets:install && yarn build && yarn test --watchAll=false --runInBand) || exit 1
done
```

The local `compat/decode-uri` adapters let CommonJS callers use the default
export of [decode-uri-component 0.5.1](https://github.com/advisories/GHSA-qr28-fpjm-wq7f).
The registry supplies the decoder. Each install root that needs the adapter
contains its own copy so it can still be installed on its own. Remove it once
the callers accept the module directly.

The `compat/dom` adapter keeps the older selectors working with
[domutils 4.1.2](https://github.com/fb55/domutils). It takes the node checks
from domhandler and uses the native array search for `findOneChild`.
Remove the adapter when the selectors support domutils 4 directly.

The `0xapp` tests use Jest 27 through Create React App. Babel compiles the
DOM packages for this older runner. Jest maps the two entities subpaths used
by parse5 to their published files because it cannot resolve package exports.

The clients and the UMA tools use UUID 14. Babel also compiles its ES
modules for Jest. In `0xapp`, [a small adapter](0xapp/compat/uuid/index.js)
keeps the `uuid/v4` import used by the old 0x wrappers and the callable
`uuid` export used by Blockstream. Both delegate to the published v4
function. After installing `0xapp`, run `node --test compat/uuid.test.cjs`
from this directory. Remove the adapter once all callers use named exports.

The HTTP clients use the [Cypress fork of request](https://github.com/cypress-io/request)
under the original module name. The four React apps share the local
[development server adapter](compat/dev-server/index.cjs). React Scripts 5
still passes the two old middleware callbacks and calls `close` on exit.
The adapter passes those hooks to [webpack-dev-server 6](https://github.com/webpack/webpack-dev-server/blob/main/migration-v6.md)
and keeps its default host and origin checks. It also lets webpack load the
two CommonJS logging modules of the development client as code. React
Scripts would otherwise emit them as files for download. Remove the
adapter when the apps no longer start through React Scripts.

After installing all four apps, run `node --test compat/dev-server.test.cjs`
from this directory. The test serves a small bundle on loopback and checks
the index fallback and service worker. For a local preview, set
`HOST=127.0.0.1` when running `yarn start` in the app directory.

Truffle DB uses two local adapters for [Apollo Server 6](https://www.apollographql.com/docs/apollo-server/migration)
and GraphQL 17. [The executor](contracts/uma/compat/execute/index.js) maps Truffle's positional
arguments to a single options object. [The server](contracts/uma/compat/apollo/index.js) passes the
workspace to each request and returns the single result Truffle expects.
Remove these adapters when the project no longer needs the older Truffle API.
The [database tests](contracts/uma/compat/truffle.test.cjs) use memory and a temporary loopback port.

PouchDB 9 uses Level 7 so the native LevelDOWN driver loads on Apple silicon
with install scripts disabled. Keep this demo offline.

UMA uses the unbundled Ganache Core and CLI from the Ganache 7.9.2 release
so that Yarn can update their transitive dependencies.

These checks do not deploy contracts or validate live transactions. The archival
release scripts and documentation generator are outside this local build.

### Client and server checks

The single-page token app uses React 19 and Bootstrap 5. It renders the
same view at the root and on deep links, so it needs no router. The sponsor
app uses React 18, the newest major supported by its analytics integration.
Its Drizzle store keeps its own Redux 4 dependency. Both apps use the
modern Sass loader with the Node.js version above.

The two price scripts read JSON with the built-in Node.js fetch API.
Quote values containing a literal `#` in dotenv files. The following
test uses a loopback server and a synthetic callback to verify the Express
handler, including the error response. It needs no credentials.

```sh
cd contracts/uma
node --test compat/serving.test.cjs
```

## They talk about us

- [In the Defiant](https://thedefiant.substack.com/p/ethereum-hackers-built-key-infrastructure?utm_campaign=post&utm_medium=web&utm_source=copy)
- [@shanghaipreneur](https://steemleo.com/ethereum/@shanghaipreneur/it-took-just-2-days-to-create-this-potentially-game-changing-derivatives-platform)

## Inspiration

We wanted a way to be able to invest in a company based on its performance, not through stock speculation.

Defi products are the perfect use case for it as now with Defidy people can invest in protocols and performance rather than just assets, just like stocks but which are only affected by internal performance.

And so, we created a synthetic asset who's price is determined by several factors on compound. (e.g. borrowing power, supply power, etc), fed in data using chainlink oracles, performed computations at smart contract level and deployed our asset on 0x relayer.

## What it does

It can act as a future for people who want to long/short against the popularity/usage/collatorization ratio/borrowing power/supply power of the various financial protocols, for this hackathon we focused on compound.

## How we built it

- We started hacking on the UMA, had to extend and hack on it due to the way we were retrieving most of our data (on chain, instead of from an oracle written by the UMA team).
- Deployed a Synthetic token on Ropsten network using 0x relayer.
- Integrated with Fortmatic for easy user interface and experience.
- Deployed chainlink oracles for even more data sources and performed our computation algorithm to determine the performance of the compound protocol.
- Generated subgraph from our smart contract generated computations after each event is fired so we can query it easily from our frontend and display it our users.
- Deployed a TokenSale contract to sell the tokens, and 0x as a marketplace for holders to freely trade them.
- Wrote a frontend to interact with TokenSale and the deployed synthetic asset token.

## Challenges we ran into

- Reading solidity Interfaces and converting data types(lack of examples)
- Getting MetaMask to work reliably
- Inspecting old javascript code (with only callbacks)
- Getting Synthetic Token Builder to work (UMA docs were outdated)

## Accomplishments that we're proud of

- Completed our MVP at our weekend which finally works
- Worked as a team, everyone pulled their own weights
- Learnt some new truffle and solidity tricks
- Fixed a bug in UMA's repository, created PR

## What's next for Defi-dy

Implement more synthetic assets for other Defi protocols e.g. Maker, NUO, dy/dx, Aave Launch our first alpha live on defidy.co

## Screens

![gallery-0.jpg](./doc/gallery-0.jpg)
![gallery-1.jpg](./doc/gallery-0.jpg)
![gallery-2.jpg](./doc/gallery-0.jpg)
![gallery-3.jpg](./doc/gallery-0.jpg)
![gallery-4.jpg](./doc/gallery-0.jpg)
![gallery-5.jpg](./doc/gallery-0.jpg)
