import { test, assert, calls, reset } from './harness.js';
import { reply, start } from '../index.js';

const MINT = '8o9YbJHdhhpJgyPoWDRZBqvJkKCiKZYuVkW6Qpccpump';
for (const c of ['/price', '/safety', '/holders', '/dev']) test(c, async () => { reset(); const r = await reply(c + ' ' + MINT); assert.ok(r && r.length > 5, r); assert.ok(calls[0].url.includes(MINT)); });
test('/new', async () => { assert.match(await reply('/new'), /Newest/); });
test('not a command', async () => { assert.equal(await reply('hello'), null); });
test('missing address', async () => { assert.match(await reply('/price'), /Add a coin address/); });
test('one Telegram poll', async () => { reset(); await start({ token: 'x', once: true }); assert.ok(calls[0].url.includes('api.telegram.org/botx/getUpdates')); });
test('recovers from transient getUpdates network error and continues polling', async () => {
  const originalFetch = globalThis.fetch;
  const originalError = console.error;
  const ac = new AbortController();
  const seenMethods = [];
  const logged = [];
  let pollCount = 0;
  console.error = (...args) => logged.push(args.join(' '));
  globalThis.fetch = async (url) => {
    const method = String(url).split('/').pop();
    seenMethods.push(method);
    if (method === 'getUpdates') {
      pollCount++;
      if (pollCount === 1) throw new Error('ETIMEDOUT');
      return new Response(
        JSON.stringify({
          ok: true,
          result: [{ update_id: 42, message: { chat: { id: 10 }, message_id: 7, text: '/help' } }],
        }),
        { status: 200, headers: { 'content-type': 'application/json' } }
      );
    }
    ac.abort();
    return new Response(JSON.stringify({ ok: true, result: {} }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };
  try {
    await start({ token: 'x', retryDelayMs: 0, signal: ac.signal });
    assert.deepEqual(seenMethods, ['getUpdates', 'getUpdates', 'sendMessage']);
    assert.ok(logged.some((line) => line.includes('ETIMEDOUT')));
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalError;
  }
});
test('survives transient sendMessage failure and rethrows when once is true', async () => {
  const originalFetch = globalThis.fetch;
  const originalError = console.error;
  const ac = new AbortController();
  const logged = [];
  let getUpdatesCalls = 0;
  console.error = (...args) => logged.push(args.join(' '));
  globalThis.fetch = async (url) => {
    const method = String(url).split('/').pop();
    if (method === 'getUpdates') {
      getUpdatesCalls++;
      if (getUpdatesCalls === 1) {
        return new Response(
          JSON.stringify({
            ok: true,
            result: [{ update_id: 1, message: { chat: { id: 10 }, message_id: 2, text: '/help' } }],
          }),
          { status: 200, headers: { 'content-type': 'application/json' } }
        );
      }
      ac.abort();
      return new Response(JSON.stringify({ ok: true, result: [] }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    return new Response('Bad Gateway', { status: 502 });
  };
  try {
    await start({ token: 'x', retryDelayMs: 0, signal: ac.signal });
    assert.equal(getUpdatesCalls, 2);
    assert.ok(logged.some((line) => line.includes('HTTP 502')));

    globalThis.fetch = async () => { throw new Error('network down'); };
    await assert.rejects(() => start({ token: 'x', once: true }), /network down/);
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalError;
  }
});
import './version.test.js';

for (const [description, data] of [['empty', { launches: [] }], ['missing', {}]]) {
  test(`/new handles an ${description} launch list`, async () => {
    const originalFetch = globalThis.fetch;
    let calls = 0;
    globalThis.fetch = async (url) => {
      assert.equal(new URL(String(url)).pathname, '/v1/memecoin/launches');
      calls++;
      return new Response(JSON.stringify({ data }), { status: 200 });
    };
    try {
      assert.equal(await reply('/new'), 'No recent pump.fun launches found.');
      assert.equal(calls, 1);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
}
