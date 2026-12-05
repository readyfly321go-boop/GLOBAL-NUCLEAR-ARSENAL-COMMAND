import { useMemo } from 'react';
import { FLAGS, NUCLEAR_DATA, WEAPON_ASSETS } from '../data/nuclearData.js';
import { CommandAudio } from '../utils/audio.js';
import { translateText } from '../utils/i18n.js';

const SUB_TABS = [
  {
    id: 'land',
    code: 'A',
    category: 'icbm',
    triadIndex: 0,
    title: 'LAND-BASED SYSTEMS',
    labelZh: '陸基核武載具',
    descZh: '地下發射井、公路機動洲際彈道飛彈（ICBM）與戰區彈道系統。',
    descEn: 'Silo-based and road-mobile intercontinental and theater ballistic missile forces.',
    accent: '#F2A154',
  },
  {
    id: 'sea',
    code: 'B',
    category: 'slbm',
    triadIndex: 1,
    title: 'SEA-BASED SYSTEMS',
    labelZh: '海基核武載具',
    descZh: '戰略核潛艦（SSBN）、潛射彈道飛彈（SLBM）與核動力無人潛航器，構成隱蔽二次打擊核心。',
    descEn: 'Strategic ballistic-missile submarines (SSBNs), SLBMs, and nuclear-powered UUVs.',
    accent: '#3FD8EA',
  },
  {
    id: 'air',
    code: 'C',
    category: 'bomber',
    triadIndex: 2,
    title: 'AIR-BASED SYSTEMS',
    labelZh: '空基核武載具',
    descZh: '戰略轟炸機、隱形打擊機隊、空射核巡弋飛彈（ALCM）與精準導引重力核彈。',
    descEn: 'Strategic bombers, dual-capable strike aircraft, air-launched cruise missiles, and gravity bombs.',
    accent: '#818CF8',
  },
];

export function DeliverySystemsPage({
  deliverySub,
  onChangeSub,
  onLoadIntoSimulator,
  onNavigate,
  lang,
}) {
  const isEn = lang === 'en';
  const t = (s) => translateText(s, lang);
  const activeTab = SUB_TABS.find((s) => s.id === deliverySub) || SUB_TABS[0];

  const { domainStates, weaponsInDomain } = useMemo(() => {
    const states = NUCLEAR_DATA.map((c) => ({
      id: c.id,
      name: c.name,
      leg: c.triad[activeTab.triadIndex],
    }));

    const weapons = [];
    NUCLEAR_DATA.forEach((c) => {
      c.weapons.forEach((w) => {
        if (w.category === activeTab.category) {
          weapons.push({ country: c, weapon: w });
        }
      });
    });

    return { domainStates: states, weaponsInDomain: weapons };
  }, [activeTab]);

  const activeCount = domainStates.filter((s) => s.leg?.active).length;

  return (
    <div className="page-container page-fade">
      <header className="page-hero-header">
        <div>
          <span className="dash-eyebrow">PAGE 03 // TRIAD DELIVERY ARCHITECTURE</span>
          <h1>{isEn ? 'DELIVERY SYSTEMS' : '核武載具專區'}</h1>
          <p className="page-sub-en">
            Land-based, sea-based, and air-delivered strategic deterrence platforms across nine states
          </p>
        </div>
      </header>

      {/* 3 Sub-Tabs */}
      <div className="delivery-subtabs" role="tablist" aria-label="Delivery domain sub-tabs">
        {SUB_TABS.map((tab) => {
          const active = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`delivery-subtab ${active ? 'active' : ''}`}
              style={{ '--tab-accent': tab.accent }}
              onClick={() => {
                CommandAudio.playSfx('click');
                onChangeSub(tab.id);
              }}
            >
              <span className="subtab-code">{tab.code}.</span>
              <div>
                <div className="subtab-en">{tab.title}</div>
                <div className="subtab-zh">{isEn ? tab.title : tab.labelZh}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Domain Theme Banner */}
      <section className="delivery-banner" style={{ borderColor: `${activeTab.accent}55` }}>
        <div className="delivery-banner-left">
          <span className="chip" style={{ color: activeTab.accent, borderColor: `${activeTab.accent}66` }}>
            {activeTab.code}. {activeTab.title}
          </span>
          <h2>{isEn ? activeTab.title : activeTab.labelZh}</h2>
          <p>{isEn ? activeTab.descEn : activeTab.descZh}</p>
        </div>
        <div className="delivery-banner-stats">
          <div>
            <span>{isEn ? 'ACTIVE STATES' : '具備此領域戰力'}</span>
            <strong style={{ color: activeTab.accent }}>{activeCount} / 9</strong>
          </div>
          <div>
            <span>{isEn ? 'CATALOGED SYSTEMS' : '收錄載具型號'}</span>
            <strong>{weaponsInDomain.length}</strong>
          </div>
        </div>
      </section>

      {/* 9-State Capability Matrix for this Domain */}
      <section className="delivery-matrix-grid" aria-label="Domain capability by state">
        {domainStates.map((s) => (
          <div key={s.id} className={`delivery-state-card ${s.leg?.active ? 'on' : 'off'}`}>
            <div className="del-state-top">
              <div className="dock-flag" dangerouslySetInnerHTML={{ __html: FLAGS[s.id] }} />
              <strong>{t(s.name)}</strong>
              <span className={`triad-dot ${s.leg?.active ? 'on' : ''}`} />
            </div>
            <p>{t(s.leg?.desc || '')}</p>
          </div>
        ))}
      </section>

      {/* Domain Weapons Catalog */}
      <section className="delivery-catalog">
        <h3 className="delivery-sec-title">
          {isEn ? `${activeTab.title} — DEPLOYED & DEVELOPING PLATFORMS` : `${activeTab.labelZh} — 收錄型號總覽`}
        </h3>
        <div className="weapons-grid">
          {weaponsInDomain.map(({ country, weapon }) => {
            const asset = WEAPON_ASSETS[weapon.asset] || WEAPON_ASSETS.icbm;
            return (
              <article key={`${country.id}-${weapon.name}`} className="weapon-card">
                <div className="weapon-card-top">
                  <div className="tactical-img-box">
                    <img src={asset.src} alt="" className="tactical-img" loading="lazy" />
                  </div>
                  <div className="weapon-meta">
                    <div className="weapon-meta-row">
                      <span className="weapon-type-chip">
                        {country.id} · {t(country.name)}
                      </span>
                      <span className="weapon-range">
                        {t('射程')} {t(weapon.range)}
                      </span>
                    </div>
                    <h4 className="weapon-name">{t(weapon.name)}</h4>
                    <p className="weapon-platform">{t(weapon.platform)}</p>
                  </div>
                </div>
                <div className="weapon-yield-box">
                  <div className="weapon-yield-row">
                    <span className="yield-label">
                      {t('當量:')} <strong className="amber">{t(weapon.yieldText)}</strong>
                    </span>
                    <div className="weapon-load-btns">
                      {['a', 'b'].map((side) => (
                        <button
                          key={side}
                          type="button"
                          className="load-sim-btn"
                          onClick={() => {
                            onLoadIntoSimulator(
                              `${t(country.name)} - ${t(weapon.name)}`,
                              weapon.yieldKt,
                              side
                            );
                            onNavigate('simulator');
                          }}
                        >
                          ⚡ {t('代入')} {side.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
