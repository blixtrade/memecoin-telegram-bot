import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../cli.js', import.meta.url));
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

for (const flag of ['--version', '-v']) {
  test(`prints package version for ${flag}`, () => {
    const env = { ...process.env };
    delete env.MEMECOINAPI_KEY;
    const result = spawnSync(process.execPath, [cli, flag], { encoding: 'utf8', env });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), version);
    assert.equal(result.stderr, '');
  });
}
