import { tr } from './locale.js';

export const languages = Object.freeze({
  en: 'English',
  es: 'Español',
  'zh-Hans': '简体中文',
  hi: 'हिन्दी',
  ar: 'العربية',
  'pt-BR': 'Português (Brasil)',
  fr: 'Français',
  de: 'Deutsch',
  ja: '日本語',
  ko: '한국어',
  ru: 'Русский',
});

const preference = 'simurgh.last-slot.language';

export function choose(requested, storage) {
  const supported = key => typeof key === 'string' && Object.hasOwn(languages, key);
  if (supported(requested)) return requested;
  try {
    const saved = storage().getItem(preference);
    if (supported(saved)) return saved;
  } catch { /* A file URL may have no storage. */ }
  return 'en';
}

// Match complete messages. Whitespace used by the English layouts is not part
// of a key, but a leading/trailing space may separate it from a keycap or mark.
export function dictionary(keys, translations, code) {
  if (code === 'en' || !translations) return source => source;
  const map = new Map(keys.map((key, i) => [key, translations[i]]));
  return source => {
    const clean = source.trim();
    const value = map.get(clean.replace(/\s+/g, ' '));
    if (!value) return source;
    const start = source.indexOf(clean);
    const label = code === 'ar'
      ? value.replace(/#\d+(?:[–-]\d+)?|×\d+/gu, '\u2066$&\u2069')
      : value;
    return source.slice(0, start) + label + source.slice(start + clean.length);
  };
}

function localizePage() {
  // Both editions load this script before their controllers. Only translate
  // original labels here. Gameplay and new announcements call tr at render time.
  const slot = document.querySelector('#slot small');
  if (slot) slot.textContent = 'Your last slot';
  document.title = tr(document.title);
  const summary = document.querySelector('meta[name=description]');
  if (summary) summary.content = tr(summary.content);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.data.trim() || node.parentElement.closest('script,style,svg,kbd,noscript')) continue;
    node.data = tr(node.data);
  }
  for (const item of document.querySelectorAll('[aria-label]')) {
    item.setAttribute('aria-label', tr(item.getAttribute('aria-label')));
  }
}

export function install(keys, packs) {
  const params = new URLSearchParams(location.search);
  // Developer language checks must not change a player's saved preference.
  const storage = () => document.body.hasAttribute('data-developer') ? sessionStorage : localStorage;
  const code = choose(params.get('lang'), storage);
  const text = dictionary(keys, packs[code], code);
  globalThis.SimurghLanguage = Object.freeze({ code, text, tr });
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  if (code !== 'en') localizePage();

  // File URLs do not share a reliable storage origin. Pass the same language
  // to the fixed-view edition even if the preference could not be saved.
  const fixed = document.getElementById('fixed');
  if (fixed && (code !== 'en' || params.has('lang'))) {
    fixed.search = '?lang=' + encodeURIComponent(code);
  }

  const picker = document.getElementById('language-picker');
  const select = document.getElementById('language');
  for (const [key, name] of Object.entries(languages)) {
    const option = new Option(name, key, key === code, key === code);
    option.lang = key;
    option.dir = key === 'ar' ? 'rtl' : 'ltr';
    select.append(option);
  }
  picker.querySelector('span').textContent = languages[code];
  picker.title = tr('Game language');
  picker.hidden = false;
  // The switch only exists before play. Reloading at this boundary also
  // regenerates the labels on instrument textures without losing a shift.
  select.addEventListener('keydown', event => event.stopPropagation());
  select.addEventListener('change', () => {
    const next = select.value;
    if (!Object.hasOwn(languages, next) || next === code) return;
    try { storage().setItem(preference, next); } catch { /* Keep the URL choice. */ }
    params.set('lang', next);
    location.replace('?' + params + location.hash);
  });
}
