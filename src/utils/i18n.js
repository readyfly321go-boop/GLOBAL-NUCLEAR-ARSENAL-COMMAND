import { EN } from '../data/nuclearData.js';

const keys = Object.keys(EN).sort((a, b) => b.length - a.length);
const re = new RegExp(keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
const CJK = /[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]/;
const PUN = [
  ['（', ' ('],
  ['）', ')'],
  ['，', ', '],
  ['；', '; '],
  ['：', ': '],
  ['、', ', '],
  ['。', '. '],
  ['／', '/'],
  ['｜', ' | '],
  ['・', ' · '],
  ['＝', ' = '],
  ['＋', ' + '],
  ['「', '“'],
  ['」', '”'],
  ['～', '~'],
  ['　', ' '],
];

export function detectInitialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'en' || q === 'zh') {
      localStorage.setItem('lang', q);
      return q;
    }
    const m = localStorage.getItem('lang');
    if (m === 'en' || m === 'zh') return m;
  } catch (e) {
    // ignore storage errors
  }
  return /^zh/i.test(navigator.language || 'zh') ? 'zh' : 'en';
}

export function translateText(text, lang) {
  if (lang !== 'en' || typeof text !== 'string' || !CJK.test(text)) return text;
  let out = text.replace(re, (m) => EN[m]);
  for (const [a, b] of PUN) {
    out = out.split(a).join(b);
  }
  return out.replace(/ {2,}/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')');
}
