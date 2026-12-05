import { CMETA, FLAGS, NUCLEAR_DATA } from '../data/nuclearData.js';
import { translateText } from '../utils/i18n.js';

export function CountryPanel({ countryId, lang }) {
  const country = NUCLEAR_DATA.find((c) => c.id === countryId) || NUCLEAR_DATA[0];
  const cm = CMETA[country.id] || [];
  const t = (s) => translateText(s, lang);

  return (
    <aside className="country-panel" aria-live="polite">
      <div className="panel-head">
        <div className="panel-id">
          <div
            className="panel-flag"
            dangerouslySetInnerHTML={{ __html: FLAGS[country.id] || '' }}
          />
          <div className="panel-title-wrap">
            <div className="panel-name-row">
              <h2>{t(country.name)}</h2>
              <span className="chip">{country.id}</span>
            </div>
            <p className="panel-en">{country.en}</p>
          </div>
        </div>
      </div>

      <div className="panel-kpis">
        <div className="kpi-box">
          <span className="kpi-k">{t('軍事庫存（可用）')}</span>
          <span className="kpi-v cyan">{t(country.stockpile)}</span>
        </div>
        <div className="kpi-box">
          <span className="kpi-k">{t('總庫存(含退役)')}</span>
          <span className="kpi-v">{t(country.total)}</span>
        </div>
        <div className="kpi-box">
          <span className="kpi-k">{t('戰備已部署')}</span>
          <span className="kpi-v ember">{t(country.deployed)}</span>
        </div>
      </div>

      <div className="panel-tags">
        <span className="meta-tag">{t(`首次核試：${cm[0]}`)}</span>
        <span className="meta-tag">{t(cm[1])}</span>
        <span className="meta-tag">{t(cm[2])}</span>
      </div>

      <div className="panel-section">
        <div className="panel-sec-head">
          <h3>{t('核三位一體投射能力')}</h3>
          <span className="triad-badge">{t(country.triadStatus)}</span>
        </div>
        <div className="triad-list">
          {country.triad.map((item) => (
            <div
              key={item.domain}
              className={`triad-item ${item.active ? 'active' : 'inactive'}`}
            >
              <span className={`triad-dot ${item.active ? 'on' : ''}`} />
              <div>
                <div className="triad-domain">
                  {t(item.domain)} — {t(item.active ? '具備能力' : '無部署')}
                </div>
                <p className="triad-desc">{t(item.desc)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel-section">
        <h3 className="panel-sec-title">{t('戰略態勢摘要')}</h3>
        <blockquote className="doctrine-quote">{t(country.summary)}</blockquote>
      </div>
    </aside>
  );
}
