import { FLAGS, NUCLEAR_DATA } from '../data/nuclearData.js';
import { translateText } from '../utils/i18n.js';

export function CountryDock({ selectedCountry, onSelectCountry, lang }) {
  const t = (s) => translateText(s, lang);

  return (
    <section className="dock-section" aria-labelledby="sel-title">
      <div className="dock-header">
        <h2 id="sel-title">{t('點選擁核國家檢視情報')}</h2>
        <span>{t('數據來源：SIPRI Yearbook 2026（2026 年 1 月估計）')}</span>
      </div>
      <div className="country-dock" role="group" aria-label={t('點選擁核國家檢視情報')}>
        {NUCLEAR_DATA.map((c) => {
          const active = c.id === selectedCountry;
          return (
            <button
              key={c.id}
              type="button"
              data-country={c.id}
              aria-pressed={active}
              className={`dock-btn ${active ? 'active' : ''}`}
              onClick={() => onSelectCountry(c.id)}
            >
              <div className="dock-btn-top">
                <div
                  className="dock-flag"
                  dangerouslySetInnerHTML={{ __html: FLAGS[c.id] || '' }}
                />
                <span className="dock-code">{c.id}</span>
              </div>
              <div className="dock-btn-bottom">
                <div className="dock-name">{t(c.name)}</div>
                <div className="dock-stock">{t(c.stockpile)}</div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
