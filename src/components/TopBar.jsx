import { useMemo } from 'react';
import { NUM, SITE_VERSION, SITE_UPDATED } from '../data/nuclearData.js';
import { translateText } from '../utils/i18n.js';

export function TopBar({ lang, onToggleLang, bgmPlaying, onToggleBgm }) {
  const t = (s) => translateText(s, lang);

  const { stockpileSum, totalSum } = useMemo(() => {
    const keys = Object.keys(NUM);
    const s = keys.reduce((acc, k) => acc + NUM[k][0], 0);
    const tot = keys.reduce((acc, k) => acc + NUM[k][2], 0);
    return {
      stockpileSum: '~' + s.toLocaleString('en-US'),
      totalSum: '~' + tot.toLocaleString('en-US'),
    };
  }, []);

  return (
    <header className="atlas-topbar">
      <div className="atlas-topbar-inner">
        <div className="atlas-brand">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="brand-icon">
            <circle cx="12" cy="12" r="2.2" />
            <path
              d="M12 2a10 10 0 0 1 8.66 5l-4.33 2.5A5 5 0 0 0 12 7V2zm0 20a10 10 0 0 1-8.66-5l4.33-2.5A5 5 0 0 0 12 17v5zm8.66-15A10 10 0 0 1 22 12h-5a5 5 0 0 0-.67-2.5l4.33-2.5zM3.34 17A10 10 0 0 1 2 12h5a5 5 0 0 0 .67 2.5L3.34 17z"
              opacity="0.85"
            />
          </svg>
          <div className="brand-text">
            <h1>GLOBAL NUCLEAR ARSENAL COMMAND</h1>
            <div className="brand-meta">
              <span className="chip">SIPRI 2026 // {t('數據截至')} 2026.01</span>
              <span className="chip hide-sm">{SITE_VERSION} · {SITE_UPDATED}</span>
            </div>
          </div>
        </div>

        <div
          className="topbar-stats"
          aria-label={lang === 'en' ? 'Global nuclear arsenal statistics' : '全球核武庫存統計'}
        >
          <div className="top-stat">
            <span className="top-stat-k">{t('軍事庫存（可用）')}</span>
            <span className="top-stat-v cyan">{stockpileSum}</span>
          </div>
          <div className="top-stat">
            <span className="top-stat-k">{t('全球總庫存(含退役)')}</span>
            <span className="top-stat-v amber">{totalSum}</span>
          </div>
          <div className="top-stat hide-xs">
            <span className="top-stat-k">{t('擁核國家數')}</span>
            <span className="top-stat-v">09 STATES</span>
          </div>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className={`ctrl-btn ${bgmPlaying ? 'active' : ''}`}
            aria-pressed={bgmPlaying}
            aria-label={lang === 'en' ? 'Toggle tactical ambient audio' : '切換戰術情境背景音樂'}
            onClick={onToggleBgm}
          >
            {bgmPlaying
              ? lang === 'en'
                ? '🔊 BGM ON'
                : '🔊 戰術音樂'
              : lang === 'en'
                ? '🔇 BGM OFF'
                : '🔇 音樂關'}
          </button>
          <button
            type="button"
            className="ctrl-btn lang-btn"
            aria-label="Language / 語言"
            onClick={onToggleLang}
          >
            {lang === 'en' ? '中文' : 'EN'}
          </button>
        </div>
      </div>
    </header>
  );
}
