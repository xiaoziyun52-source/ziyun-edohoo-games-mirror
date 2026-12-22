import en from './copy/en.js';

const tables = { en };
let lang = 'en';

export function setLang(l) {
  if (tables[l]) lang = l;
}

/** Look up a copy key and fill {params}. A {type} param is a building id and gets its name. */
export function t(key, params = {}) {
  const s = tables[lang][key] ?? tables.en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (m, k) => {
    let v = params[k];
    if (v === undefined) return m;
    if ((k === 'type' || k === 'via') && tables[lang]['b.' + v]) v = tables[lang]['b.' + v].toLowerCase();
    // a mission id becomes its name: {m} with {n} for the number of a deep-space probe
    if (k === 'm' && tables[lang]['space.m.' + v]) v = t('space.m.' + v, { n: params.n });
    return String(v);
  });
}

export function has(key) {
  return key in tables[lang];
}

export { tables };
