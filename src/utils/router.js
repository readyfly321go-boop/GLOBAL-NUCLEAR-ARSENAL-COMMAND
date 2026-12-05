import { NUCLEAR_DATA } from '../data/nuclearData.js';

export const PAGES = [
  {
    id: 'overview',
    num: '01',
    title: 'GLOBAL OVERVIEW',
    labelZh: '全球核武概況',
    labelEn: 'Global Overview',
    subEn: 'A global overview of strategic nuclear forces and stockpile distribution',
    audioTrack: 'command',
  },
  {
    id: 'states',
    num: '02',
    title: 'NUCLEAR STATES',
    labelZh: '擁核國家專區',
    labelEn: 'Nuclear States',
    subEn: 'Comprehensive strategic dossiers and posture comparisons for nine nuclear-armed states',
    audioTrack: 'intel',
  },
  {
    id: 'delivery',
    num: '03',
    title: 'DELIVERY SYSTEMS',
    labelZh: '核武載具專區',
    labelEn: 'Delivery Systems',
    subEn: 'Land-based, sea-based, and air-delivered strategic deterrence platforms',
    audioTrack: 'intel',
  },
  {
    id: 'arsenal',
    num: '04',
    title: 'ARSENAL DATABASE',
    labelZh: '核武資料庫',
    labelEn: 'Arsenal Database',
    subEn: 'Curated museum catalog of warheads, missiles, and delivery specifications',
    audioTrack: 'intel',
  },
  {
    id: 'simulator',
    num: '05',
    title: 'EFFECTS SIMULATOR',
    labelZh: '核爆效應模擬器',
    labelEn: 'Effects Simulator',
    subEn: 'Interactive yield comparison and physical blast-radius scientific modeling',
    audioTrack: 'final',
  },
  {
    id: 'methodology',
    num: '06',
    title: 'DATA & METHODOLOGY',
    labelZh: '資料與研究方法',
    labelEn: 'Data & Methodology',
    subEn: 'SIPRI Yearbook 2026 baseline, estimation methodology, and research glossary',
    audioTrack: 'intel',
  },
];

const VALID_PAGES = new Set([
  'landing',
  'dashboard',
  ...PAGES.map((p) => p.id),
]);

const VALID_SUBS = new Set(['land', 'sea', 'air']);

export function parseRouteFromLocation() {
  try {
    const p = new URLSearchParams(window.location.search);
    const rawHash = window.location.hash.slice(1).toUpperCase();
    const hasValidHash = NUCLEAR_DATA.some((c) => c.id === rawHash);
    const countryId = hasValidHash ? rawHash : 'RU';

    const pageParam = p.get('page');
    let page = 'landing';
    if (pageParam && VALID_PAGES.has(pageParam)) {
      page = pageParam;
    } else if (p.has('a') || p.has('b')) {
      // Legacy simulator share URL compatibility (?a=15&b=475&h=air#RU)
      page = 'simulator';
    } else if (hasValidHash) {
      // Legacy country hash URL compatibility (#US)
      page = 'states';
    }

    const rawSub = p.get('sub');
    const deliverySub = rawSub && VALID_SUBS.has(rawSub) ? rawSub : 'land';

    return { page, countryId, deliverySub };
  } catch (e) {
    return { page: 'landing', countryId: 'RU', deliverySub: 'land' };
  }
}

export function buildUrl({ page, countryId, deliverySub }) {
  const p = new URLSearchParams(window.location.search);
  if (page && page !== 'landing') {
    p.set('page', page);
  } else {
    p.delete('page');
  }
  if (page === 'delivery' && deliverySub && VALID_SUBS.has(deliverySub)) {
    p.set('sub', deliverySub);
  } else {
    p.delete('sub');
  }
  const qs = p.toString();
  const hash = countryId ? `#${countryId}` : window.location.hash;
  return window.location.pathname + (qs ? `?${qs}` : '') + (hash || '');
}

export function pushRoute(route, replace = false) {
  try {
    const nextUrl = buildUrl(route);
    if (replace) {
      window.history.replaceState(null, '', nextUrl);
    } else {
      window.history.pushState(null, '', nextUrl);
    }
  } catch (e) {
    // ignore
  }
}

export function getAudioTrackForPage(page) {
  if (page === 'landing' || page === 'dashboard' || page === 'overview') return 'command';
  if (page === 'simulator') return 'final';
  return 'intel';
}
