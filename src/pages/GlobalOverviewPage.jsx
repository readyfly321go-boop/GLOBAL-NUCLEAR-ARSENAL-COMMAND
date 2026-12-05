import { FLAGS, NUCLEAR_DATA } from '../data/nuclearData.js';
import { StrategicGlobe } from '../components/Globe/StrategicGlobe.jsx';
import { GlobalStatsSection } from '../components/GlobalStatsSection.jsx';
import { translateText } from '../utils/i18n.js';

export function GlobalOverviewPage({
  selectedCountry,
  onSelectCountry,
  onNavigate,
  lang,
}) {
  const isEn = lang === 'en';
  const t = (s) => translateText(s, lang);
  const previewCountry = NUCLEAR_DATA.find((c) => c.id === selectedCountry) || NUCLEAR_DATA[0];

  return (
    <div className="page-container page-fade">
      <header className="page-hero-header">
        <div>
          <span className="dash-eyebrow">PAGE 01 // GLOBAL COMMAND OVERVIEW</span>
          <h1>{isEn ? 'GLOBAL OVERVIEW' : '全球核武概況'}</h1>
          <p className="page-sub-en">
            A global overview of strategic nuclear forces, geographic distribution, and stockpile shares
          </p>
        </div>
        <div className="page-header-actions">
          <button
            type="button"
            className="cmd-enter-btn"
            onClick={() => onNavigate('states', { countryId: previewCountry.id })}
          >
            {isEn ? 'OPEN STATE DOSSIERS' : '進入擁核國家專區'} →
          </button>
        </div>
      </header>

      {/* Command Center Globe + Quick State Spotlight */}
      <section className="overview-globe-grid" aria-label="Global 3D Command Map">
        <div className="atlas-globe-col">
          <StrategicGlobe
            selectedCountry={selectedCountry}
            onSelectCountry={onSelectCountry}
            lang={lang}
          />
        </div>

        <aside className="overview-spotlight">
          <div className="spotlight-eyebrow">
            {isEn ? 'SELECTED NODE PREVIEW' : '地球節點即時摘要'}
          </div>
          <div className="spotlight-id">
            <div
              className="panel-flag"
              dangerouslySetInnerHTML={{ __html: FLAGS[previewCountry.id] || '' }}
            />
            <div>
              <h2>{t(previewCountry.name)}</h2>
              <span className="chip">{previewCountry.id}</span>
            </div>
          </div>

          <div className="spotlight-kpis">
            <div>
              <span className="kpi-k">{t('軍事庫存（可用）')}</span>
              <strong className="cyan">{t(previewCountry.stockpile)}</strong>
            </div>
            <div>
              <span className="kpi-k">{t('總庫存(含退役)')}</span>
              <strong>{t(previewCountry.total)}</strong>
            </div>
            <div>
              <span className="kpi-k">{t('戰備已部署')}</span>
              <strong className="ember">{t(previewCountry.deployed)}</strong>
            </div>
          </div>

          <p className="spotlight-summary">{t(previewCountry.summary)}</p>

          <div className="spotlight-actions">
            <button
              type="button"
              className="hangar-load-btn"
              onClick={() => onNavigate('states', { countryId: previewCountry.id })}
            >
              {isEn ? `Inspect ${previewCountry.id} Dossier →` : `檢視 ${t(previewCountry.name)} 完整檔案 →`}
            </button>
          </div>
        </aside>
      </section>

      <GlobalStatsSection lang={lang} />
    </div>
  );
}
