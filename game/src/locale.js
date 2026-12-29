// Read once at the title, before the simulation is constructed. Tests and
// standalone geometry tools can also run without a document or language pack.
export const locale = globalThis.SimurghLanguage?.code ?? 'en';
export function tr(source, ...values) {
  if (typeof source !== 'string') return source;
  const translated = globalThis.SimurghLanguage?.text(source) ?? source;
  if (!values.length) return translated;
  return translated.replace(/\{(\d+)\}/g, (token, i) => values[i] ?? token);
}
