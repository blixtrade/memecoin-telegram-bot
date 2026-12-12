import { call, addr, API, KEY_URL, MemecoinApiError } from './lib/client.js';
import { usd, pct, num, short, ago, yes, table } from './lib/format.js';
export { API, KEY_URL, MemecoinApiError };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export const USAGE = 'Usage: memecoin-telegram-bot   (needs TELEGRAM_BOT_TOKEN and MEMECOINAPI_KEY)';
export const HELP = 'Send a command with a coin address:\n/price <mint>\n/safety <mint>\n/holders <mint>\n/dev <mint>\n/new  newest pump.fun launches';

const M = (mint) => '/v1/memecoin/token/' + addr(mint, 'mint');

/** The reply for one message. Returns null when the message is not a command. */
export async function reply(text) {
  const [raw, arg] = String(text || '').trim().split(/\s+/);
  const cmd = (raw || '').split('@')[0].toLowerCase();
  if (!cmd.startsWith('/')) return null;
  if (cmd === '/start' || cmd === '/help') return HELP;
  if (cmd === '/new') { const d = await call('/v1/memecoin/launches', { query: { limit: 8 } }); return 'Newest pump.fun launches:\n' + d.launches.map((t) => (t.symbol || '?') + '  ' + usd(t.market_cap_usd) + '  ' + t.mint).join('\n'); }
  if (!arg) return 'Add a coin address, like: ' + cmd + ' <mint>';
  if (cmd === '/price') { const d = await call(M(arg) + '/price'); return usd(d.price_usd) + ' (' + pct(d.price_change_24h_pct) + ' 24h), liquidity ' + usd(d.liquidity_usd); }
  if (cmd === '/safety') { const d = await call(M(arg) + '/safety'); return (d.symbol ? '$' + d.symbol + ' ' : '') + 'safety ' + d.score + '/99: ' + d.verdict + '\n' + (d.reasons || []).map((r) => (r.good ? 'OK  ' : '!!  ') + r.fact).join('\n'); }
  if (cmd === '/holders') { const d = await call(M(arg) + '/holders/top'); return 'Holders ' + num(d.holders_total, 0) + ', top 10 hold ' + num(d.top10_pct) + '%, dev ' + num(d.dev_pct) + '%'; }
  if (cmd === '/dev') { const d = await call(M(arg) + '/creator'); return 'Dev ' + d.creator + ': ' + d.launches + ' launches, ' + d.graduations + ' graduated (' + d.graduation_rate_pct + '%)'; }
  return 'Unknown command. ' + HELP;
}

/** Long-poll Telegram and answer every command. */
export async function start({ token = process.env.TELEGRAM_BOT_TOKEN, once = false } = {}) {
  if (!token) throw new Error('Set TELEGRAM_BOT_TOKEN (make a bot with @BotFather).');
  const tg = (method, body) => fetch('https://api.telegram.org/bot' + token + '/' + method, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json());
  let offset = 0;
  for (;;) {
    const u = await tg('getUpdates', { offset, timeout: once ? 0 : 30 });
    for (const up of u.result || []) {
      offset = up.update_id + 1;
      const msg = up.message || up.channel_post;
      if (!msg?.text) continue;
      let text;
      try { text = await reply(msg.text); } catch (e) { text = 'Error: ' + e.message; }
      if (text) await tg('sendMessage', { chat_id: msg.chat.id, text, reply_to_message_id: msg.message_id, disable_web_page_preview: true });
    }
    if (once) return;
    if (!u.ok) await sleep(5000);
  }
}

export async function run() { console.log('Bot running. Send /help to it in Telegram.'); await start(); return null; }
