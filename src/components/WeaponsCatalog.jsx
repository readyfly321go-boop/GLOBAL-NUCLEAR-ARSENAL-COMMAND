import { useEffect, useState } from 'react';
import { NUCLEAR_DATA, ST, WEAPON_ASSETS } from '../data/nuclearData.js';
import { CommandAudio } from '../utils/audio.js';
import { translateText } from '../utils/i18n.js';
import { WeaponHangar3D } from './Exhibition/WeaponHangar3D.jsx';

const FILTERS = [
  { id: 'all', label: '全部載具' },
  { id: 'icbm', label: '陸基飛彈' },
  { id: 'slbm', label: '潛艦水下' },
  { id: 'bomber', label: '空基投射' },
];

function WeaponCard({ weapon, countryName, lang, isExhibited, onSelectExhibit, onLoadIntoSimulator }) {
  const [imgFailed, setImgFailed] = useState(false);
  const t = (s) => translateText(s, lang);

  const hiroshimaRatio = (weapon.yieldKt / 15).toFixed(1);
  const barPercent = Math.min(
    100,
    Math.max(8, (Math.log10(weapon.yieldKt + 1) / Math.log10(5000)) * 100)
  );
  const isHighYield = weapon.yieldKt >= 300;
  const assetInfo = WEAPON_ASSETS[weapon.asset] || WEAPON_ASSETS.icbm;
  const statusInfo = weapon.status ? ST[weapon.status] : null;

  return (
    <article
      className={`weapon-card ${isExhibited ? 'exhibited' : ''}`}
      onClick={() => onSelectExhibit(weapon)}
    >
      <div>
        <div className="weapon-card-top">
          <div className="tactical-img-box">
            {!imgFailed ? (
              <img
                src={assetInfo.src}
                alt={`${t(weapon.name)}${t('（示意圖）')}`}
                className="tactical-img"
                loading="lazy"
                decoding="async"
                width="128"
                height="128"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="img-fallback">
                <span>☢</span>
              </div>
            )}
            <span className="img-badge">{t('示意圖')}</span>
          </div>

          <div className="weapon-meta">
            <div className="weapon-meta-row">
              <span className="weapon-type-chip">{t(weapon.type || assetInfo.label)}</span>
              <span className="weapon-range">
                {t('射程')} {t(weapon.range)}
              </span>
            </div>
            <h4 className="weapon-name">{t(weapon.name)}</h4>
            <p className="weapon-platform">{t(weapon.platform)}</p>
            {statusInfo && (
              <div className="weapon-badges">
                <span className={`status-chip status-${weapon.status}`}>
                  {t(statusInfo[0])}
                </span>
                <span className="conf-chip">
                  {t(weapon.conf === 'off' ? '數據較可靠' : '推估值')}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="weapon-yield-box">
          <div className="weapon-yield-row">
            <span className="yield-label">
              {t('當量:')}{' '}
              <strong className={isHighYield ? 'ember' : 'ink'}>
                {t(weapon.yieldText)}
              </strong>
            </span>
            <span className="hiro-ratio">
              ≈ {hiroshimaRatio}x {t('廣島')}
            </span>
          </div>
          <div className="yield-bar-track">
            <div
              className={`yield-bar-fill ${isHighYield ? 'high' : 'normal'}`}
              style={{ width: `${barPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="weapon-actions">
        <span className="exhibit-pill">
          {isExhibited
            ? lang === 'en'
              ? '● ON 3D STAGE'
              : '● 3D 展示中'
            : lang === 'en'
              ? 'VIEW IN 3D'
              : '點選 3D 檢視'}
        </span>
        <div className="weapon-load-btns">
          {['a', 'b'].map((side) => (
            <button
              key={side}
              type="button"
              className="load-sim-btn"
              onClick={(e) => {
                e.stopPropagation();
                onLoadIntoSimulator(
                  `${t(countryName)} - ${t(weapon.name)}`,
                  weapon.yieldKt,
                  side
                );
              }}
            >
              ⚡ {t('代入')} {side.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

export function WeaponsCatalog({ countryId, lang, onLoadIntoSimulator }) {
  const [filter, setFilter] = useState('all');
  const [selectedWeaponName, setSelectedWeaponName] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const t = (s) => translateText(s, lang);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);
    return () => mq.removeEventListener('change', onMq);
  }, []);

  const country = NUCLEAR_DATA.find((c) => c.id === countryId) || NUCLEAR_DATA[0];
  const filtered =
    filter === 'all'
      ? country.weapons
      : country.weapons.filter((w) => w.category === filter);

  // Ensure exhibited weapon stays in sync when country or filter changes
  const activeWeapon =
    filtered.find((w) => w.name === selectedWeaponName) || filtered[0] || country.weapons[0];

  useEffect(() => {
    setSelectedWeaponName(null);
  }, [countryId]);

  const activeAsset = activeWeapon
    ? WEAPON_ASSETS[activeWeapon.asset] || WEAPON_ASSETS.icbm
    : WEAPON_ASSETS.icbm;

  return (
    <section className="catalog-section" aria-labelledby="catalog-title">
      <div className="catalog-head">
        <div>
          <span className="dash-eyebrow">3D DELIVERY SYSTEMS EXHIBITION HALL</span>
          <h2 id="catalog-title">
            {t(country.name)} · {t('現役主力核彈頭與投射載具圖鑑')}
          </h2>
          <p>{t('點擊下方載具分類篩選器，或直接將型號代入底部「威力模擬器」')}</p>
        </div>
        <div className="filter-group" role="group" aria-label={t('全部載具')}>
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                className={`filter-btn ${active ? 'active' : ''}`}
                onClick={() => {
                  CommandAudio.playSfx('click');
                  setFilter(f.id);
                }}
              >
                {t(f.label)}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Holographic Exhibition Stage */}
      {activeWeapon && (
        <div className="hangar-stage">
          <div className="hangar-3d-col">
            <div className="hangar-hud">
              <span className="hud-tag">HOLOGRAPHIC SPECIMEN // 360°</span>
              <span className="hud-sub">
                {lang === 'en' ? 'Drag to rotate · Scroll to zoom' : '拖曳 360° 旋轉 · 滾輪縮放'}
              </span>
            </div>
            <WeaponHangar3D
              assetType={activeWeapon.asset}
              reducedMotion={reducedMotion}
              ariaLabel={`${t(activeWeapon.name)} 3D`}
            />
          </div>

          <div className="hangar-console">
            <div className="hangar-console-top">
              <span className="weapon-type-chip">
                {t(activeWeapon.type || activeAsset.label)}
              </span>
              <span className="weapon-range">
                {t('射程')} {t(activeWeapon.range)}
              </span>
            </div>
            <h3 className="hangar-title">{t(activeWeapon.name)}</h3>
            <p className="hangar-platform">{t(activeWeapon.platform)}</p>

            <div className="hangar-spec-grid">
              <div className="hangar-spec-item">
                <span className="kpi-k">{t('當量:').replace(':', '')}</span>
                <span className="hangar-spec-val ember">{t(activeWeapon.yieldText)}</span>
              </div>
              <div className="hangar-spec-item">
                <span className="kpi-k">{t('廣島')}</span>
                <span className="hangar-spec-val amber">
                  ≈ {(activeWeapon.yieldKt / 15).toFixed(1)}×
                </span>
              </div>
            </div>

            <div className="hangar-console-actions">
              {['a', 'b'].map((side) => (
                <button
                  key={side}
                  type="button"
                  className="hangar-load-btn"
                  onClick={() =>
                    onLoadIntoSimulator(
                      `${t(country.name)} - ${t(activeWeapon.name)}`,
                      activeWeapon.yieldKt,
                      side
                    )
                  }
                >
                  ⚡ {t('代入')} {side.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="catalog-empty">{t('該國目前無此類別核載具部署記錄')}</div>
      ) : (
        <div className="weapons-grid">
          {filtered.map((w) => (
            <WeaponCard
              key={`${country.id}-${w.name}`}
              weapon={w}
              countryName={country.name}
              lang={lang}
              isExhibited={activeWeapon?.name === w.name}
              onSelectExhibit={(wp) => {
                CommandAudio.playSfx('click');
                setSelectedWeaponName(wp.name);
              }}
              onLoadIntoSimulator={onLoadIntoSimulator}
            />
          ))}
        </div>
      )}
    </section>
  );
}
