import assert from 'node:assert/strict';
import test from 'node:test';
import { isSupportedNodeVersion } from '../../scripts/check-node-version.mjs';

test('requires Node.js 24.15.0 or later', () => {
  for (const version of ['22.14.0', '24.14.9', '24.15.0-rc.1']) {
    assert.equal(isSupportedNodeVersion(version), false, version);
  }

  for (const version of ['24.15.0', '24.16.0', '25.0.0']) {
    assert.equal(isSupportedNodeVersion(version), true, version);
  }
});

test('rejects malformed Node.js versions', () => {
  for (const version of ['', '24', '24.15', 'invalid']) {
    assert.equal(isSupportedNodeVersion(version), false, version);
  }
});
