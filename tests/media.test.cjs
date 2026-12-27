'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const plan = path.resolve(__dirname, '../plan');

// Check each spelling even on case-insensitive macOS. Never follow links out
// of the release, or accept paths that need URL decoding or normalization.
function localFile(ref) {
  assert.ok(/^(?:\.\.\/)?[\w-]+(?:\/[\w-]+)*\.[\w]+$/.test(ref), 'Invalid local asset path');
  const relative = ref.startsWith('../') ? ref.slice(3) : 'prototype/' + ref;
  let file = plan;
  try {
    for (const part of relative.split('/')) {
      assert.ok(fs.readdirSync(file).includes(part), 'Missing or miscapitalized ' + relative);
      file = path.join(file, part);
      assert.ok(!fs.lstatSync(file).isSymbolicLink(), 'Unexpected link in ' + relative);
    }
    const info = fs.statSync(file);
    assert.ok(info.isFile() && info.size > 0, 'Empty or invalid ' + relative);
    return file;
  } catch (cause) {
    throw new Error('Cannot verify ' + relative, { cause });
  }
}

function read(ref) {
  const file = localFile(ref);
  try {
    return fs.readFileSync(file);
  } catch (cause) {
    throw new Error('Cannot read ' + ref, { cause });
  }
}

function checkMedia(ref) {
  const file = localFile(ref);
  const data = Buffer.alloc(8);
  let fd;
  try {
    fd = fs.openSync(file, 'r');
    assert.ok(fs.fstatSync(fd).size > 512, 'Truncated media or Git LFS pointer in ' + ref);
    fs.readSync(fd, data);
  } catch (cause) {
    throw new Error('Cannot verify media header in ' + ref, { cause });
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
  const header = data.toString('hex');
  const signatures = {
    '.png': /^89504e470d0a1a0a/,
    '.jpg': /^ffd8ff/,
    '.mp3': /^(?:494433|ff[ef][0-9a-f])/,
    '.mp4': /^.{8}66747970/,
  };
  assert.match(header, signatures[path.extname(ref)], 'Wrong file format for ' + ref);
}

test('player sources are local and contain no recognizable URLs or credentials', () => {
  const html = read('index.html').toString();
  const refs = [...html.matchAll(/\b(?:src|href|poster)=["']([^"']+)["']/g)].map(m => m[1]);
  for (const required of ['model.js', 'sound.js', 'desk.js', 'deck.css', '../intro/Title.jpg']) {
    assert.ok(refs.includes(required), 'Missing player reference ' + required);
  }
  for (const ref of refs) localFile(ref);
  for (const ref of new Set(['index.html', ...refs.filter(r => /\.(js|css)$/.test(r))])) {
    const source = read(ref).toString();
    // Report the file only. Never print the matched text in test output.
    const remote = /(?:https?|wss?|ftp|file):\/\/|["'`(]\/\/[\w.-]+\.|\/Users\/|\/home\//i;
    const secret = /\b(?:sk-|gh[pousr]_|github_pat_|AKIA)[\w-]{12,}|BEGIN [A-Z ]*PRIVATE KEY|\bbearer\s+\S+|\b(?:api[_-]?key|(?:access[_-]?)?token|password|secret)["']?\s*[:=]\s*["'`]\S/i;
    assert.ok(!remote.test(source) && !secret.test(source), 'Inspect sensitive reference in ' + ref);
    for (const [, url] of source.matchAll(/url\(\s*["']?([^"')\s]+)/gi)) localFile(url);
  }
});

test('all scene images resolve, including both timing outcomes', () => {
  const desk = read('desk.js').toString();
  assert.ok(desk.includes('pic.startsWith("Title") ? "../intro/" + pic : "../art/" + pic + ".png"'));
  const images = new Set();
  for (const [, arg] of desk.matchAll(/\bpresent\(([^,]+),/g)) {
    if (arg === 'pic') continue; // function declaration
    assert.ok(/^(?:(?:early|stopped)\s*\?\s*"[^"]+"\s*:\s*)?"[^"]+"$/.test(arg), 'Review new scene path');
    for (const [, name] of arg.matchAll(/"([^"]+)"/g)) images.add(name);
  }
  assert.ok(images.has('Title.jpg') && images.has('32-unloaded') && images.has('01-twin-wings'));
  for (const name of images) checkMedia(name.startsWith('Title') ? '../intro/' + name : '../art/' + name + '.png');
});

test('briefing, debrief and flight use the packaged intro media', () => {
  const desk = read('desk.js').toString();
  const radio = [...desk.matchAll(/audioButton\("([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(radio, ['../intro/Briefing.mp3', '../intro/Coda.mp3']);
  for (const file of radio) checkMedia(file);
  assert.ok(desk.includes('movie.src = "../intro/Flight.mp4"'));
  checkMedia('../intro/Flight.mp4');
});

test('every allowed loop and effect has a local MP3', () => {
  const sound = read('sound.js').toString();
  assert.ok(sound.includes('audio.src = "../audio/" + name + ".mp3"'));
  const levels = sound.match(/const levels = Object\.freeze\(\{([^}]+)\}\)/);
  assert.ok(levels, 'Review the sound bank definition');
  const names = [...levels[1].matchAll(/(\w+)\s*:/g)].map(m => m[1]);
  assert.deepEqual(names.sort(), [
    'deny', 'error', 'free', 'guide', 'music', 'press', 'receive', 'reserve',
    'room', 'seal', 'send', 'shutter', 'step', 'success',
  ]);
  for (const name of names) checkMedia('../audio/' + name + '.mp3');
});

function milliseconds(stamp) {
  assert.match(stamp, /^\d\d:[0-5]\d:[0-5]\d\.\d{3}$/);
  const [h, m, s, ms] = stamp.split(/[:.]/).map(Number);
  return ((60 * h + m) * 60 + s) * 1000 + ms;
}

test('all 27 original WebVTT cues agree with inline captions to the millisecond', () => {
  const vtt = read('../intro/Flight.vtt').toString().replaceAll('\r\n', '\n');
  assert.equal(createHash('sha256').update(vtt).digest('hex'),
    'e8dc15439cc531764607eb813a73fb21c0c2485f4a99c855285a4de0cd61f29f');
  const [header, ...blocks] = vtt.trimEnd().split('\n\n');
  assert.equal(header, 'WEBVTT');
  assert.equal(blocks.length, 27);
  const expected = blocks.map(block => {
    const [timing, ...text] = block.split('\n');
    return [...timing.split(' --> ').map(milliseconds), text.join('\n')];
  });
  const literal = read('desk.js').toString().match(/const captions\s*=\s*(\[.*?\]);/s);
  assert.ok(literal, 'Missing inline caption list');
  const actual = JSON.parse(literal[1]).map(([start, end, text]) =>
    [Math.round(start * 1000), Math.round(end * 1000), text]);
  assert.deepEqual(actual, expected);
});

test('flight is 110 seconds with video, narration and subtitles', t => {
  const film = localFile('../intro/Flight.mp4');
  const result = spawnSync('ffprobe', ['-v', 'error', '-protocol_whitelist', 'file',
    '-f', 'mov', '-show_entries', 'format=duration:stream=codec_name,codec_type',
    '-of', 'json', film], { encoding: 'utf8', timeout: 15000 });
  if (result.error?.code === 'ENOENT') return t.skip('ffprobe unavailable');
  assert.ifError(result.error);
  assert.equal(result.status, 0, 'ffprobe could not read Flight.mp4');
  const { format, streams } = JSON.parse(result.stdout);
  assert.ok(Math.abs(Number(format.duration) - 110) <= 0.05, 'Unexpected flight duration');
  assert.deepEqual(streams.map(s => s.codec_type + '/' + s.codec_name).sort(),
    ['audio/aac', 'subtitle/mov_text', 'video/h264']);
});
