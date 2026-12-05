import { useState } from 'react';
import { CMETA, FLAGS, NUCLEAR_DATA, NUM, WEAPON_ASSETS } from '../data/nuclearData.js';
import { CountryDock } from '../components/CountryDock.jsx';
import { CountryPanel } from '../components/CountryPanel.jsx';
import { translateText } from '../utils/i18n.js';

export function NuclearStatesPage({
  selectedCountry,
  onSelectCountry,
  onNavigate,
  onLoadIntoSimulator,
  lang,
}) {
  const isEn = lang === 'en';
  const t = (s) => translateText(s, lang);

  const [compareId, setCompareId] = useState(() => (selectedCountry === 'US' ? 'RU' : 'US'));
  const primary = NUCLEAR_DATA.find((c) => c.id === selectedCountry) || NUCLEAR_DATA[0];
  const secondary = NUCLEAR_DATA.find((c) => c.id === compareId) || NUCLEAR_DATA[1];

  const pNum = NUM[primary.id] || [0, 0, 0];
  const sNum = NUM[secondary.id] || [0, 0, 0];
  const pMeta = CMETA[primary.id] || [];
  const sMeta = CMETA[secondary.id] || [];

  return (
    <div className="page-container page-fade">
      <header className="page-hero-header">
        <div>
          <span className="dash-eyebrow">PAGE 02 // NATIONAL STRATEGIC DOSSIERS</span>
          <h1>{isEn ? 'NUCLEAR STATES' : '擁核國家專區'}</h1>
          <p className="page-sub-en">
            Comprehensive strategic dossiers, triad capabilities, and bilateral posture comparisons
          </p>
        </div>
        <div className="page-header-actions">
          <button type="button" className="ctrl-btn" onClick={() => onNavigate('overview')}>
            ← {isEn ? 'Global Overview' : '返回全球概況'}
          </button>
        </div>
      </header>

      {/* 9-State Selector */}
      <CountryDock
        selectedCountry={selectedCountry}
        onSelectCountry={onSelectCountry}
        lang={lang}
      />

      {/* Focused Single-State Dossier */}
      <div className="states-dossier-grid">
        <CountryPanel countryId={selectedCountry} lang={lang} />

        <div className="states-weapons-box">
          <div className="states-box-head">
            <div>
              <h3>
                {t(primary.name)} · {t('現役主力核彈頭與投射載具圖鑑')}
              </h3>
              <p>
                {isEn
                  ? 'Representative warheads & delivery systems assigned to this state'
                  : '該國現役與研發中之主力核彈頭與投射載具一覽'}
              </p>
            </div>
            <button
              type="button"
              className="ctrl-btn"
              onClick={() => onNavigate('arsenal')}
            >
              {isEn ? 'Open Full Database →' : '前往完整資料庫 →'}
            </button>
          </div>

          <div className="states-weapon-list">
            {primary.weapons.map((w) => {
              const asset = WEAPON_ASSETS[w.asset] || WEAPON_ASSETS.icbm;
              return (
                <div key={w.name} className="states-weapon-row">
                  <img src={asset.src} alt="" className="states-wp-thumb" loading="lazy" />
                  <div className="states-wp-info">
                    <div className="states-wp-top">
                      <strong>{t(w.name)}</strong>
                      <span className="weapon-type-chip">{t(w.type || asset.label)}</span>
                    </div>
                    <p>{t(w.platform)}</p>
                    <div className="states-wp-specs">
                      <span className="amber">{t(w.yieldText)}</span>
                      <span>
                        {t('射程')} {t(w.range)}
                      </span>
                    </div>
                  </div>
                  <div className="states-wp-actions">
                    <button
                      type="button"
                      className="load-sim-btn"
                      onClick={() => {
                        onLoadIntoSimulator(`${t(primary.name)} - ${t(w.name)}`, w.yieldKt, 'a');
                        onNavigate('simulator');
                      }}
                    >
                      ⚡ {t('代入')} A
                    </button>
                    <button
                      type="button"
                      className="load-sim-btn"
                      onClick={() => {
                        onLoadIntoSimulator(`${t(primary.name)} - ${t(w.name)}`, w.yieldKt, 'b');
                        onNavigate('simulator');
                      }}
                    >
                      ⚡ {t('代入')} B
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bilateral State-to-State Comparison */}
      <section className="states-compare-card" aria-label={isEn ? 'Bilateral comparison' : '國家間核武比較'}>
        <div className="compare-head">
          <div>
            <h3>{isEn ? 'BILATERAL POSTURE COMPARISON' : '雙國核武態勢即時比較'}</h3>
            <p>
              {isEn
                ? 'Compare stockpile scale, triad coverage, and nuclear doctrine side by side'
                : '橫向比較兩國之可用庫存、已部署數量、三位一體與核政策'}
            </p>
          </div>
          <label className="compare-select-wrap">
            <span>{isEn ? 'Compare with:' : '選擇對比國家：'}</span>
            <select
              value={compareId}
              onChange={(e) => setCompareId(e.target.value)}
              className="sim-select"
            >
              {NUCLEAR_DATA.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id} · {t(c.name)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>{isEn ? 'Metric' : '戰略指標'}</th>
                <th>
                  <span className="cmp-th-id">
                    <span className="cmp-flag" dangerouslySetInnerHTML={{ __html: FLAGS[primary.id] }} />
                    {t(primary.name)} ({primary.id})
                  </span>
                </th>
                <th>
                  <span className="cmp-th-id">
                    <span className="cmp-flag" dangerouslySetInnerHTML={{ __html: FLAGS[secondary.id] }} />
                    {t(secondary.name)} ({secondary.id})
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('軍事庫存（可用）')}</td>
                <td className="cyan">~{pNum[0].toLocaleString('en-US')}</td>
                <td className="cyan">~{sNum[0].toLocaleString('en-US')}</td>
              </tr>
              <tr>
                <td>{t('總庫存(含退役)')}</td>
                <td>~{pNum[2].toLocaleString('en-US')}</td>
                <td>~{sNum[2].toLocaleString('en-US')}</td>
              </tr>
              <tr>
                <td>{t('戰備已部署')}</td>
                <td className="ember">~{pNum[1].toLocaleString('en-US')}</td>
                <td className="ember">~{sNum[1].toLocaleString('en-US')}</td>
              </tr>
              <tr>
                <td>{t('核三位一體投射能力')}</td>
                <td>{t(primary.triadStatus)}</td>
                <td>{t(secondary.triadStatus)}</td>
              </tr>
              <tr>
                <td>{isEn ? 'First Nuclear Test' : '首次核試'}</td>
                <td>{t(String(pMeta[0]))}</td>
                <td>{t(String(sMeta[0]))}</td>
              </tr>
              <tr>
                <td>{isEn ? 'NPT Status' : 'NPT 地位'}</td>
                <td>{t(pMeta[1])}</td>
                <td>{t(sMeta[1])}</td>
              </tr>
              <tr>
                <td>{isEn ? 'Use Policy' : '核使用政策'}</td>
                <td>{t(pMeta[2])}</td>
                <td>{t(sMeta[2])}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
