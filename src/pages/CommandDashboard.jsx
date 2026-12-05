import { useMemo } from 'react';
import { NUCLEAR_DATA, NUM, SITE_UPDATED, SITE_VERSION } from '../data/nuclearData.js';
import { PAGES } from '../utils/router.js';
import { translateText } from '../utils/i18n.js';

const MODULE_META = {
  overview: {
    img: 'assets/icbm-thumb.webp',
    statZh: '全球 9 國 · 85.8% 美俄佔比',
    statEn: '9 States · 85.8% US/RU Share',
    descZh: '3D 戰略地球總覽、全球庫存佔比分析與各國力量分布。',
    descEn: '3D strategic globe, global stockpile shares, and force distribution.',
  },
  states: {
    img: 'assets/mirv-thumb.webp',
    statZh: '9 個擁核國家檔案',
    statEn: '9 National Dossiers',
    descZh: '深入檢視各國核武庫存、三位一體結構、戰略態勢與雙國比較。',
    descEn: 'National stockpiles, triad posture, strategic doctrine, and bilateral comparison.',
  },
  delivery: {
    img: 'assets/slbm-thumb.webp',
    statZh: '陸基 / 海基 / 空基三分頁',
    statEn: 'Land / Sea / Air Triads',
    descZh: '依陸基飛彈、潛艦水下與空基投射三大領域深度拆解載具部署。',
    descEn: 'Dedicated sub-views for land-based ICBMs, SSBNs, and strategic bombers.',
  },
  arsenal: {
    img: 'assets/stealth_bomber-thumb.webp',
    statZh: '29 項主力武器系統',
    statEn: '29 Major Weapon Systems',
    descZh: '軍事博物館級資料庫，支援跨國搜尋、分類篩選與 3D 全息檢視。',
    descEn: 'Curated museum catalog with cross-state search and 3D holographic inspection.',
  },
  simulator: {
    img: 'assets/alcm-thumb.webp',
    statZh: '3D 能量球體 ＋ 2D 雷達',
    statEn: '3D Energy Sphere & 2D Radar',
    descZh: '對比任意兩枚彈頭當量，視覺化火球、衝擊波與熱輻射影響半徑。',
    descEn: 'Compare any two warhead yields across blast, thermal, and fireball radii.',
  },
  methodology: {
    img: 'assets/gravity_bomb-thumb.webp',
    statZh: 'SIPRI 2026.01 基準',
    statEn: 'SIPRI 2026.01 Baseline',
    descZh: '資料來源、New START 到期影響、名詞百科與研究限制說明。',
    descEn: 'Sources, New START expiry context, glossary, and estimation uncertainty.',
  },
};

export function CommandDashboard({ onNavigate, lang }) {
  const isEn = lang === 'en';
  const t = (s) => translateText(s, lang);

  const summary = useMemo(() => {
    const keys = Object.keys(NUM);
    const sum = (i) => keys.reduce((a, k) => a + NUM[k][i], 0);
    const mil = sum(0);
    const dep = sum(1);
    const tot = sum(2);
    const usRu = (((NUM.RU[2] + NUM.US[2]) / tot) * 100).toFixed(1);
    return { mil, dep, tot, usRu };
  }, []);

  return (
    <div className="page-container page-fade">
      <header className="page-hero-header">
        <div>
          <span className="dash-eyebrow">LEVEL 2 // STRATEGIC COMMAND DASHBOARD</span>
          <h1>GLOBAL NUCLEAR STRATEGIC ATLAS</h1>
          <p className="page-sub-en">
            A GLOBAL OVERVIEW OF NUCLEAR FORCES &amp; RISKS — {isEn ? 'Select a module to begin analysis' : '請選擇功能模組進入深度戰略分析'}
          </p>
        </div>
        <div className="dash-baseline-badge">
          <span>DATA BASELINE</span>
          <strong>SIPRI Yearbook 2026 · 2026.01</strong>
        </div>
      </header>

      {/* Executive Summary Strip */}
      <section className="cmd-summary-strip" aria-label={isEn ? 'Global summary' : '全球核武概況摘要'}>
        <div className="cmd-sum-item">
          <span className="cmd-sum-k">{t('軍事庫存（可用）')}</span>
          <span className="cmd-sum-v cyan">~{summary.mil.toLocaleString('en-US')}</span>
        </div>
        <div className="cmd-sum-item">
          <span className="cmd-sum-k">{t('全球總庫存(含退役)')}</span>
          <span className="cmd-sum-v amber">~{summary.tot.toLocaleString('en-US')}</span>
        </div>
        <div className="cmd-sum-item">
          <span className="cmd-sum-k">{t('戰備已部署')}</span>
          <span className="cmd-sum-v ember">~{summary.dep.toLocaleString('en-US')}</span>
        </div>
        <div className="cmd-sum-item">
          <span className="cmd-sum-k">{t('擁核國家數')}</span>
          <span className="cmd-sum-v">{NUCLEAR_DATA.length} STATES</span>
        </div>
        <div className="cmd-sum-item">
          <span className="cmd-sum-k">{isEn ? 'US + Russia Share' : '美俄合計佔比'}</span>
          <span className="cmd-sum-v">{summary.usRu}%</span>
        </div>
      </section>

      {/* 6 Module Entry Cards */}
      <section className="cmd-modules-grid" aria-label={isEn ? 'Strategic modules' : '六大功能模組'}>
        {PAGES.map((p) => {
          const meta = MODULE_META[p.id];
          return (
            <article key={p.id} className="cmd-module-card" onClick={() => onNavigate(p.id)}>
              <div className="cmd-mod-top">
                <div className="cmd-mod-thumb">
                  <img src={meta.img} alt="" loading="lazy" width="72" height="72" />
                </div>
                <div className="cmd-mod-head">
                  <span className="cmd-mod-num">PAGE {p.num}</span>
                  <h2 className="cmd-mod-en">{p.title}</h2>
                  <span className="cmd-mod-zh">{isEn ? p.labelEn : p.labelZh}</span>
                </div>
              </div>

              <p className="cmd-mod-desc">{isEn ? meta.descEn : meta.descZh}</p>

              <div className="cmd-mod-foot">
                <span className="cmd-mod-stat">{isEn ? meta.statEn : meta.statZh}</span>
                <button
                  type="button"
                  className="cmd-enter-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(p.id);
                  }}
                >
                  {isEn ? 'ENTER' : '進入模組'} →
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Source & Research Disclaimer */}
      <footer className="cmd-research-note">
        <div>
          <strong>SIPRI Yearbook 2026 ({SITE_VERSION} · {SITE_UPDATED})</strong>
          <p>
            {t(
              '美俄 New START 條約已於 2026 年 2 月到期，目前沒有雙邊限制，也不再有官方公布的部署數據；以下皆為研究機構估計值，不確定性高。'
            )}
          </p>
        </div>
        <button type="button" className="ctrl-btn" onClick={() => onNavigate('methodology')}>
          {isEn ? 'Read Methodology →' : '檢視研究方法與聲明 →'}
        </button>
      </footer>
    </div>
  );
}
