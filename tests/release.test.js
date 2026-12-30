const assert = require('node:assert/strict');
const { readdirSync } = require('node:fs');
const { test } = require('node:test');
const { name, version } = require('../package.json');

// Run in a clean checkout before selecting the VSIX for upload.
test('packaging produces exactly one VSIX with the established versioned filename', () => {
    const assets = readdirSync(`${__dirname}/..`).filter(file => file.endsWith('.vsix'));
    assert.deepEqual(assets, [`${name}-${version}.vsix`]);
});
