<p align="center">
  <img src="assets/hero.png" alt="Memecoin Telegram Bot" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/telegram.svg" alt="telegram" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/pumpfun.png" alt="pumpfun" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/solana.png" alt="solana" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/blix.png" alt="blix" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/nodejs.svg" alt="nodejs" height="26">
</p>

<p align="center">
  <a href="https://github.com/blixtrade/memecoin-telegram-bot/stargazers"><img src="https://img.shields.io/github/stars/blixtrade/memecoin-telegram-bot?style=for-the-badge&logo=github&color=8b5cf6&labelColor=0b101b" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-14f195?style=for-the-badge&labelColor=0b101b" alt="0 Dependencies">
  <img src="https://img.shields.io/badge/Live%20Alerts-Real--Time-5865f2?style=for-the-badge&labelColor=0b101b">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge&labelColor=0b101b" alt="MIT"></a>
</p>

<p align="center">
  <b><a href="https://blixtrade.github.io">🌐 Live Web Hub (45+ Tools)</a></b> ·
  <b><a href="https://memecoinapi.com">🔌 Memecoin API</a></b> ·
  <b><a href="https://github.com/blixtrade">🛠️ @blixtrade Org</a></b>
</p>

---

# Memecoin Telegram Bot

Memecoin Telegram bot you can run in a minute: /price, /safety, /holders, /dev and /new for any Solana or pump.fun coin, right in your group chat. Zero dependencies.

[![CI](https://github.com/blixtrade/memecoin-telegram-bot/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/memecoin-telegram-bot/actions/workflows/test.yml) [![GitHub stars](https://img.shields.io/github/stars/blixtrade/memecoin-telegram-bot?style=flat&color=14f195)](https://github.com/blixtrade/memecoin-telegram-bot/stargazers) [![Good first issues](https://img.shields.io/github/issues/blixtrade/memecoin-telegram-bot/good%20first%20issue?label=good%20first%20issues&color=7c3aed)](https://github.com/blixtrade/memecoin-telegram-bot/labels/good%20first%20issue) ![Node 18+](https://img.shields.io/badge/node-%E2%89%A518-5FA04E) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

<p align="center">
  <img src="assets/demo.svg" alt="memecoin-telegram-bot demo" width="820">
</p>

<p>
  <a href="https://memecoinapi.com"><b>Powered by memecoinapi.com</b></a>: one API for pump.fun and every memecoin launchpad.
  &nbsp;<a href="https://memecoinapi.com/keys"><b>Get an API key &rarr;</b></a>
</p>

[![npm version](https://img.shields.io/npm/v/memecoin-telegram-bot?color=14f195)](https://www.npmjs.com/package/memecoin-telegram-bot) [![npm downloads](https://img.shields.io/npm/dm/memecoin-telegram-bot)](https://www.npmjs.com/package/memecoin-telegram-bot) ![license](https://img.shields.io/badge/license-MIT-green) ![node](https://img.shields.io/badge/node-%3E%3D18-blue) ![deps](https://img.shields.io/badge/dependencies-0-brightgreen)

## Quick start

```bash
export MEMECOINAPI_KEY=c2a_your_key        # PowerShell: $env:MEMECOINAPI_KEY="c2a_your_key"
TELEGRAM_BOT_TOKEN=123:abc npx memecoin-telegram-bot
```

Make the key at [memecoinapi.com/keys](https://memecoinapi.com/keys). Calls cost a fraction of a cent each from prepaid credit; see [pricing](https://memecoinapi.com/pricing).

## Set it up

1. Message [@BotFather](https://t.me/BotFather) on Telegram, send `/newbot`, copy the token.
2. Make a memecoinapi key at [memecoinapi.com/keys](https://memecoinapi.com/keys).
3. Run it:

```bash
export TELEGRAM_BOT_TOKEN=123456:ABC...
export MEMECOINAPI_KEY=c2a_your_key
npx memecoin-telegram-bot
```

Add the bot to a group, or message it directly. Each command costs a fraction of a cent from your memecoinapi credit.

## What it looks like

```text
/safety 8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump
$NELSON safety 77/99: be careful
OK  Nobody can print more tokens (mint authority removed)
OK  Nobody can freeze your tokens
OK  Trades in a PumpSwap pool with $7,109 of liquidity

/holders 8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump
Holders 216, top 10 hold 26.94%, dev 0%
```

## Use it from Node

```bash
npm install memecoin-telegram-bot
```

```js
import { reply } from 'memecoin-telegram-bot';

// Use the command handler in your own bot framework:
console.log(await reply('/safety 8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump'));
```

Node 18 or newer, no dependencies. The key is read from `MEMECOINAPI_KEY`.

## What it calls

- [`GET /v1/memecoin/token/:mint/price`](https://memecoinapi.com/endpoints/price/)
- [`GET /v1/memecoin/token/:mint/safety`](https://memecoinapi.com/endpoints/safety/)
- [`GET /v1/memecoin/token/:mint/holders/top`](https://memecoinapi.com/endpoints/holders-top/)
- [`GET /v1/memecoin/token/:mint/creator`](https://memecoinapi.com/endpoints/coin-creator/)
- [`GET /v1/memecoin/launches`](https://memecoinapi.com/endpoints/launches/)

The full API (60+ memecoin endpoints) is in the [memecoin-api SDK](https://github.com/blixtrade/memecoin-api) and the [Python SDK](https://github.com/blixtrade/memecoin-api-python).

## More free tools

- [memecoin-api](https://github.com/blixtrade/memecoin-api)
- [pumpfun-new-tokens](https://github.com/blixtrade/pumpfun-new-tokens)
- [memecoin-safety-score](https://github.com/blixtrade/memecoin-safety-score)
- [pumpfun-bonding-curve](https://github.com/blixtrade/pumpfun-bonding-curve)
- [memecoin-bundle-checker](https://github.com/blixtrade/memecoin-bundle-checker)
- [pumpfun-sniper-checker](https://github.com/blixtrade/pumpfun-sniper-checker)
- [pumpfun-dev-checker](https://github.com/blixtrade/pumpfun-dev-checker)
- [memecoin-trending](https://github.com/blixtrade/memecoin-trending)
- [memecoin-holders](https://github.com/blixtrade/memecoin-holders)
- [memecoin-honeypot-checker](https://github.com/blixtrade/memecoin-honeypot-checker)
- [pumpfun-graduation-tracker](https://github.com/blixtrade/pumpfun-graduation-tracker)
- [pumpfun-stream](https://github.com/blixtrade/pumpfun-stream)
- [memecoin-wallet-pnl](https://github.com/blixtrade/memecoin-wallet-pnl)
- [memecoin-price](https://github.com/blixtrade/memecoin-price)
- [pumpfun-creator-fees](https://github.com/blixtrade/pumpfun-creator-fees)
- [memecoin-launchpad-tracker](https://github.com/blixtrade/memecoin-launchpad-tracker)
- [pumpfun-api](https://github.com/blixtrade/pumpfun-api)
- [memecoin-scanner](https://github.com/blixtrade/memecoin-scanner)
- [smart-money-tracker](https://github.com/blixtrade/smart-money-tracker)
- [pumpfun-sniper-alerts](https://github.com/blixtrade/pumpfun-sniper-alerts)
- [pumpfun-discord-alerts](https://github.com/blixtrade/pumpfun-discord-alerts)
- [memecoin-mcp-server](https://github.com/blixtrade/memecoin-mcp-server)
- [memecoin-portfolio-tracker](https://github.com/blixtrade/memecoin-portfolio-tracker)
- [memecoin-copycat-checker](https://github.com/blixtrade/memecoin-copycat-checker)
- [memecoin-api-python](https://github.com/blixtrade/memecoin-api-python)

## Contributing

Issues and pull requests are welcome. If this saved you time, a star helps other people find it.

Not affiliated with pump.fun, Telegram, Discord or any launchpad named here. Nothing here is financial advice.


## Multi-Chain Rug Checkers from Blix Trade

Free, zero-dependency, zero-API-key rug pull & honeypot scanners across major chains:

| Tool | Chains & Checks |
|---|---|
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15+ chain scanner (ETH, BNB, Base, Arbitrum, Optimism, Polygon, Avalanche, Robinhood Chain, Solana, Sui, TON) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot simulation, buy/sell taxes, mint, proxy & LP lock |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) direct RPC bytecode disassembly, EIP-1967 proxy & holders |
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun authorities, Token-2022 traps, holders, liquidity, `--batch-file` & `--csv` |
| [**base-rug-checker**](https://github.com/blixtrade/base-rug-checker) | Base (Chain ID 8453) Clanker, Virtuals, Aerodrome & Uniswap honeypot & rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) & Uniswap honeypot simulation, taxes & LP lock scanner |

## License

MIT
