// One mark for each report. A is a brass square, B an ice circle and C a
// hatched copper diamond. The letter is real text, so a value such as "B ×1"
// reads the same to a screen reader, a test and a player who sees no colour.
const keys = ['A', 'B', 'C'];

export function report(key, doc = document) {
  if (!keys.includes(key)) throw new RangeError('Unknown report');
  const mark = doc.createElement('b');
  mark.className = 'report';
  mark.dataset.report = key;
  mark.textContent = key;
  return mark;
}

// A report letter can touch a CJK particle or Cyrillic word. Keep it plain
// inside Latin words (including accented letters) and identifiers.
export function splitReports(text) {
  return text.split(/(?<![\p{Script=Latin}\d_])([ABC])(?![\p{Script=Latin}\d_])/u).filter(Boolean);
}
export function marked(text) {
  return splitReports(text).map(part => keys.includes(part) ? report(part) : part);
}
