const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { basename, join } = require('node:path');

const folder = join(__dirname, '../game');
const sheets = readdirSync(folder).filter(name => name.endsWith('.css'));

// Every stylesheet loads on the one page, so a class that starts a rule in two of
// them reaches both drawings. These few are layered on purpose.
const layered = new Set(['.chart', '.insignia', '.mission-console', '.mission-filing', '.mission-pair']);

function openers(css) {
  const found = new Set();
  for (const [, list] of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{/g)) {
    if (list.trim().startsWith('@')) continue;
    for (const selector of list.split(/,(?![^()]*\))/)) {
      const opener = selector.trim().match(/^(?::is\()?(\.[\w-]+)/);
      if (opener) found.add(opener[1]);
    }
  }
  return found;
}

test('no two stylesheets claim the same class by accident', () => {
  const owner = new Map(), clashes = [];
  for (const sheet of sheets) {
    for (const name of openers(readFileSync(join(folder, sheet), 'utf8'))) {
      if (owner.has(name) && !layered.has(name)) clashes.push(`${name}: ${owner.get(name)} and ${basename(sheet)}`);
      owner.set(name, sheet);
    }
  }
  assert.ok(sheets.length > 8);
  assert.deepEqual(clashes, []);
});
