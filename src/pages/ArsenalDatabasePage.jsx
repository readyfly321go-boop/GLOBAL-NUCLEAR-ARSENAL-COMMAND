import { useEffect, useMemo, useState } from 'react';
import { FLAGS, NUCLEAR_DATA, ST, WEAPON_ASSETS } from '../data/nuclearData.js';
import { WeaponHangar3D } from '../components/Exhibition/WeaponHangar3D.jsx';
import { CommandAudio } from '../utils/audio.js';
import { translateText } from '../utils/i18n.js';

export function ArsenalDatabasePage({ onLoadIntoSimulator, onNavigate, lang }) {
  const isEn = lang === 'en';
  const t = (s) => translateText(s, lang);

  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [catFilter, setCatFilter] = useState('all');
  const [modalItem, setModalItem] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);
    return () => mq.removeEventListener('change', onMq);
  }, []);

  const allEntries = useMemo(() => {
    const list = [];
    NUCLEAR_DATA.forEach((c) => {
      c.weapons.forEach((w) => {
        list.push({ country: c, weapon: w });
      });
    });
    return list;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter(({ country, weapon }) => {
      if (countryFilter !== 'ALL' && country.id !== countryFilter) return false;
      if (catFilter !== 'all' && weapon.category !== catFilter) return false;
      if (!q) return true;
      const hay = [
        weapon.name,
        t(weapon.name),
        weapon.platform,
        t(weapon.platform),
        weapon.type || '',
        country.name,
        t(country.name),
        country.id,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allEntries, countryFilter, catFilter, query, lang]);

  return (
    <div className="page-container page-fade">
      <header className="page-hero-header">
        <div>
          <span className="dash-eyebrow">PAGE 04 // MUSEUM ARCHIVE &amp; WEAPONS DATABASE</span>
          <h1>{isEn ? 'ARSENAL DATABASE' : '核武資料庫'}</h1>
          <p className="page-sub-en">
            Searchable museum archive of warheads, delivery platforms, and 3D holographic specimens
          </p>
        </div>
        <div className="db-count-pill">
          {filtered.length} / {allEntries.length} {isEn ? 'RECORDS' : '筆典藏資料'}
        </div>
      </header>

      {/* Search & Filters */}
      <section className="db-toolbar" aria-label="Database search and filters">
        <div className="db-search-box">
          <span className="db-search-ic" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isEn
                ? 'Search model, warhead, or platform (e.g. Sarmat, W88, DF-41)...'
                : '搜尋型號、彈頭或投射載具（如 Sarmat、W88、DF-41）...'
            }
            aria-label={isEn ? 'Search arsenal database' : '搜尋核武資料庫'}
          />
        </div>

        <select
          value={countryFilter}
          onChange={(e) => {
            CommandAudio.playSfx('click');
            setCountryFilter(e.target.value);
          }}
          className="db-select"
          aria-label={isEn ? 'Filter by country' : '依國家篩選'}
        >
          <option value="ALL">{isEn ? 'All 9 States' : '全部 9 國'}</option>
          {NUCLEAR_DATA.map((c) => (
            <option key={c.id} value={c.id}>
              {c.id} · {t(c.name)}
            </option>
          ))}
        </select>

        <div className="filter-group">
          {[
            ['all', '全部載具'],
            ['icbm', '陸基飛彈'],
            ['slbm', '潛艦水下'],
            ['bomber', '空基投射'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`filter-btn ${catFilter === id ? 'active' : ''}`}
              onClick={() => {
                CommandAudio.playSfx('click');
                setCatFilter(id);
              }}
            >
              {t(label)}
            </button>
          ))}
        </div>
      </section>

      {/* Museum Archive Grid */}
      {filtered.length === 0 ? (
        <div className="catalog-empty">
          {isEn ? 'No matching weapon records found.' : '查無符合條件的核武典藏資料'}
        </div>
      ) : (
        <div className="db-grid">
          {filtered.map(({ country, weapon }) => {
            const asset = WEAPON_ASSETS[weapon.asset] || WEAPON_ASSETS.icbm;
            const statusInfo = weapon.status ? ST[weapon.status] : null;
            return (
              <article
                key={`${country.id}-${weapon.name}`}
                className="db-card"
                onClick={() => {
                  CommandAudio.playSfx('click');
                  setModalItem({ country, weapon });
                }}
              >
                <div className="db-card-head">
                  <span className="db-state-tag">
                    <span className="cmp-flag" dangerouslySetInnerHTML={{ __html: FLAGS[country.id] }} />
                    {country.id}
                  </span>
                  <span className="weapon-type-chip">{t(weapon.type || asset.label)}</span>
                </div>

                <div className="db-card-body">
                  <div className="tactical-img-box">
                    <img src={asset.src} alt="" className="tactical-img" loading="lazy" />
                  </div>
                  <div className="db-card-meta">
                    <h3>{t(weapon.name)}</h3>
                    <p>{t(weapon.platform)}</p>
                  </div>
                </div>

                <div className="db-card-foot">
                  <span className="amber">{t(weapon.yieldText)}</span>
                  <div className="db-card-badges">
                    {statusInfo && (
                      <span className={`status-chip status-${weapon.status}`}>
                        {t(statusInfo[0])}
                      </span>
                    )}
                    <span className="db-inspect-link">
                      {isEn ? '3D Inspect →' : '3D 檢視 →'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Museum 3D Specimen Detail Modal */}
      {modalItem && (
        <div
          className="db-modal-backdrop"
          onClick={() => setModalItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={t(modalItem.weapon.name)}
        >
          <div className="db-modal" onClick={(e) => e.stopPropagation()}>
            <div className="db-modal-head">
              <div className="db-modal-title">
                <span className="chip">{modalItem.country.id} · {t(modalItem.country.name)}</span>
                <h2>{t(modalItem.weapon.name)}</h2>
              </div>
              <button
                type="button"
                className="db-modal-close"
                aria-label="Close"
                onClick={() => setModalItem(null)}
              >
                ✕
              </button>
            </div>

            <div className="db-modal-grid">
              <div className="hangar-3d-col">
                <div className="hangar-hud">
                  <span className="hud-tag">ARCHIVE 3D SPECIMEN</span>
                  <span className="hud-sub">
                    {isEn ? 'Drag to rotate · Scroll to zoom' : '拖曳 360° 旋轉 · 滾輪縮放'}
                  </span>
                </div>
                <WeaponHangar3D
                  assetType={modalItem.weapon.asset}
                  reducedMotion={reducedMotion}
                  ariaLabel={t(modalItem.weapon.name)}
                />
              </div>

              <div className="db-modal-specs">
                <p className="hangar-platform">{t(modalItem.weapon.platform)}</p>

                <dl className="db-spec-list">
                  <div>
                    <dt>{isEn ? 'Category' : '載具類別'}</dt>
                    <dd>{t(modalItem.weapon.type || (WEAPON_ASSETS[modalItem.weapon.asset] || WEAPON_ASSETS.icbm).label)}</dd>
                  </div>
                  <div>
                    <dt>{t('當量:').replace(':', '')}</dt>
                    <dd className="ember">{t(modalItem.weapon.yieldText)}</dd>
                  </div>
                  <div>
                    <dt>{t('射程')}</dt>
                    <dd>{t(modalItem.weapon.range)}</dd>
                  </div>
                  <div>
                    <dt>{t('廣島')}</dt>
                    <dd className="amber">≈ {(modalItem.weapon.yieldKt / 15).toFixed(1)}×</dd>
                  </div>
                </dl>

                <div className="hangar-console-actions">
                  {['a', 'b'].map((side) => (
                    <button
                      key={side}
                      type="button"
                      className="hangar-load-btn"
                      onClick={() => {
                        onLoadIntoSimulator(
                          `${t(modalItem.country.name)} - ${t(modalItem.weapon.name)}`,
                          modalItem.weapon.yieldKt,
                          side
                        );
                        setModalItem(null);
                        onNavigate('simulator');
                      }}
                    >
                      ⚡ {t('代入')} {side.toUpperCase()} ({isEn ? 'Open Simulator' : '前往模擬器'})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
