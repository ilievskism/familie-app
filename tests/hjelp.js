// Felles hjelp for tester. Ikke en testfil – `node --test tests/*.mjs` plukker den ikke.
'use strict';

function extractFn(src, name) {
  const needle = 'function ' + name + '(';
  const start = src.indexOf(needle);
  if (start < 0) throw new Error('fant ikke function ' + name);
  let i = src.indexOf('{', start);
  let depth = 0;
  for (; i < src.length; i++) {
    const c = src[i];
    if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) return src.slice(start, i + 1);
    }
  }
  throw new Error('uferdig function ' + name);
}

function loadFn(src, name, extras) {
  const body = extractFn(src, name);
  const keys = extras ? Object.keys(extras) : [];
  const vals = extras ? keys.map((k) => extras[k]) : [];
  return new Function(...keys, body + '; return ' + name + ';')(...vals);
}

function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1');
}

module.exports = { extractFn, loadFn, stripComments };
