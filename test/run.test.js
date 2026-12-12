import { test, assert, calls, reset } from './harness.js';
import { reply, start } from '../index.js';

const MINT = '8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump';
for (const c of ['/price', '/safety', '/holders', '/dev']) test(c, async () => { reset(); const r = await reply(c + ' ' + MINT); assert.ok(r && r.length > 5, r); assert.ok(calls[0].url.includes(MINT)); });
test('/new', async () => { assert.match(await reply('/new'), /Newest/); });
test('not a command', async () => { assert.equal(await reply('hello'), null); });
test('missing address', async () => { assert.match(await reply('/price'), /Add a coin address/); });
test('one Telegram poll', async () => { reset(); await start({ token: 'x', once: true }); assert.ok(calls[0].url.includes('api.telegram.org/botx/getUpdates')); });
