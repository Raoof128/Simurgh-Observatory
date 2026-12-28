'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

// Match paths exactly even on case-insensitive machines. The same tests
// must work in an extracted ZIP without Git or a network connection.
function resolveLocal(from, ref) {
  const target = ref ? path.resolve(path.dirname(from), decodeURIComponent(ref)) : from;
  const relative = path.relative(root, target);
  assert.ok(!path.isAbsolute(relative) && !relative.split(path.sep).includes('..'), ref);
  let current = root;
  for (const part of relative.split(path.sep).filter(Boolean)) {
    assert.ok(fs.readdirSync(current).includes(part), 'Missing or miscapitalised ' + relative);
    current = path.join(current, part);
    assert.ok(!fs.lstatSync(current).isSymbolicLink(), 'Linked path ' + relative);
  }
  assert.ok(fs.statSync(target).size > 0 || fs.statSync(target).isDirectory(), 'Empty ' + relative);
  return target;
}

function hasFragment(file, id) {
  const text = read(file);
  if (file.endsWith('.html')) return text.includes('id="' + id + '"');
  if (file.endsWith('.md')) {
    // Our Markdown uses ATX headings and links to the first occurrence.
    return [...text.matchAll(/^#{1,6} +(.+)$/gm)].some(([, title]) =>
      title.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-') === id);
  }
  const lines = /^L([1-9]\d*)(?:-L([1-9]\d*))?$/.exec(id);
  return lines && Number(lines[1]) <= Number(lines[2] ?? lines[1]) &&
    Number(lines[2] ?? lines[1]) <= text.trimEnd().split('\n').length;
}

function verify(from, url) {
  if (url.startsWith('https://')) return;
  assert.doesNotMatch(url, /^(?:[a-z]+:|[/\\])/i);
  const [ref, id] = url.split('#');
  const file = resolveLocal(from, ref);
  if (id) assert.ok(hasFragment(file, decodeURIComponent(id)), 'Unknown fragment ' + url);
}

test('inline Markdown links and images resolve in the offline project', () => {
  const docs = ['*.md', 'docs/**/*.md', 'game/**/*.md', 'plan/**/*.md'];
  for (const name of fs.globSync(docs, { cwd: root })) {
    const file = path.join(root, name);
    const text = read(file).replace(/^```[^\n]*\n[\s\S]*?^``` *$/gm, '');
    for (const [, url] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      try {
        verify(file, url);
      } catch (error) {
        throw new Error(name + ' → ' + url, { cause: error });
      }
    }
  }
});

test('art review navigation, captures and all 32 concept plates are available offline', () => {
  const file = path.join(root, 'Art-review.html');
  const html = read(file);
  const plates = new Set();
  for (const [, attr, url] of html.matchAll(/\b(src|href)="([^"]+)"/g)) {
    assert.doesNotMatch(url, /^https?:/);
    verify(file, url);
    if (attr === 'src' && url.startsWith('plan/art/')) plates.add(url);
  }
  assert.equal(plates.size, 32);
  for (const [, tag] of html.matchAll(/(<img\b[^>]*>)/g)) assert.match(tag, /\balt="/);
});
