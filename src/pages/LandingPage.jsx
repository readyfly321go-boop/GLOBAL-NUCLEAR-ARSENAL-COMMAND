import { useMemo } from 'react';
import { NUM } from '../data/nuclearData.js';
import { StrategicGlobe } from '../components/Globe/StrategicGlobe.jsx';
import { translateText } from '../utils/i18n.js';

export function LandingPage({
  selectedCountry,
  onSelectCountry,
  onEnterAtlas,
  onJumpSimulator,
  lang,
  onToggleLang,
  bgmPlaying,
  onToggleBgm,
}) {
  const isEn = lang === 'en';
  const t = (s) => translateText(s, lang);

  const { mil, tot } = useMemo(() => {
    const keys = Object.keys(NUM);
    return {
      mil: '~' + keys.reduce((a, k) => a + NUM[k][0], 0).toLocaleString('en-US'),
      tot: '~' + keys.reduce((a, k) => a + NUM[k][2], 0).toLocaleString('en-US'),
    };
  }, []);

  return (
    <div className="landing-page">
      <div className="landing-globe-bg">
        <StrategicGlobe
          selectedCountry={selectedCountry}
          onSelectCountry={onSelectCountry}
          lang={lang}
        />
      </div>

      <div className="landing-vignette" aria-hidden="true" />

      <header className="landing-top">
        <div className="landing-brand-pill">
          <span className="cyan">●</span> SIPRI YEARBOOK 2026 // 2026.01
        </div>
        <div className="landing-top-actions">
          <button
            type="button"
            className={`ctrl-btn ${bgmPlaying ? 'active' : ''}`}
            onClick={onToggleBgm}
          >
            {bgmPlaying ? (isEn ? '🔊 BGM ON' : '🔊 戰術音樂') : isEn ? '🔇 BGM OFF' : '🔇 音樂關'}
          </button>
          <button type="button" className="ctrl-btn lang-btn" onClick={onToggleLang}>
            {isEn ? '中文' : 'EN'}
          </button>
        </div>
      </header>

      <div className="landing-hero">
        <span className="landing-eyebrow">STRATEGIC INTELLIGENCE PLATFORM</span>
        <h1 className="landing-title">GLOBAL NUCLEAR STRATEGIC ATLAS</h1>
        <p className="landing-subtitle">A GLOBAL OVERVIEW OF NUCLEAR FORCES &amp; RISKS</p>
        <p className="landing-desc">
          {isEn
            ? 'Independent research interface synthesizing SIPRI Yearbook 2026 estimates across nine nuclear-armed states, delivery triads, and physical blast-effects modeling.'
            : '依據 SIPRI Yearbook 2026（2026 年 1 月估計）建構的戰略研究平台，整合全球九個擁核國庫存情報、三位一體載具圖鑑與科學核爆效應模擬器。'}
        </p>

        <div className="landing-metrics">
          <div className="landing-metric">
            <span className="landing-metric-v cyan">{mil}</span>
            <span className="landing-metric-k">{t('軍事庫存（可用）')}</span>
          </div>
          <div className="landing-metric">
            <span className="landing-metric-v amber">{tot}</span>
            <span className="landing-metric-k">{t('全球總庫存(含退役)')}</span>
          </div>
          <div className="landing-metric">
            <span className="landing-metric-v">09</span>
            <span className="landing-metric-k">{t('擁核國家數')}</span>
          </div>
        </div>

        <div className="landing-cta-row">
          <button type="button" className="enter-atlas-btn" onClick={onEnterAtlas}>
            ENTER THE ATLAS <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="landing-sec-btn" onClick={onJumpSimulator}>
            {isEn ? 'EFFECTS SIMULATOR' : '進入核爆效應模擬器'}
          </button>
        </div>
      </div>
    </div>
  );
}
