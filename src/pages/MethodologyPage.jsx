import { useEffect, useState } from 'react';
import { BURST_MOD, FX, SITE_UPDATED, SITE_VERSION } from '../data/nuclearData.js';
import { translateText } from '../utils/i18n.js';

export function MethodologyPage({ lang }) {
  const isEn = lang === 'en';
  const t = (s) => translateText(s, lang);
  const [visitCount, setVisitCount] = useState('--');

  useEffect(() => {
    let active = true;
    const bumpLocal = () => {
      try {
        return parseInt(localStorage.getItem('nuclear_local_visits') || '1', 10) || 1;
      } catch (e) {
        return 1;
      }
    };
    if (!window.location.protocol.startsWith('http')) {
      setVisitCount(bumpLocal().toLocaleString('en-US'));
      return;
    }
    fetch('https://api.counterapi.dev/v1/readyfly321go-boop-nuclear/visits', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => {
        if (active && Number.isFinite(Number(j?.count))) {
          setVisitCount(Number(j.count).toLocaleString('en-US'));
        }
      })
      .catch(() => {
        if (active) setVisitCount(bumpLocal().toLocaleString('en-US'));
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="page-container page-fade">
      <header className="page-hero-header">
        <div>
          <span className="dash-eyebrow">PAGE 06 // SOURCES, MODELING &amp; DEFINITIONS</span>
          <h1>{isEn ? 'DATA & METHODOLOGY' : '資料來源與研究方法'}</h1>
          <p className="page-sub-en">
            SIPRI Yearbook 2026 baseline, treaty status, physical scaling formulas, and glossary
          </p>
        </div>
        <div className="dash-baseline-badge">
          <span>VERSION · UPDATED</span>
          <strong>{SITE_VERSION} · {SITE_UPDATED}</strong>
        </div>
      </header>

      <div className="method-grid">
        <article className="method-card">
          <h2>{isEn ? '1. Primary Data Source & Baseline' : '1. 主要資料來源與基準日期'}</h2>
          <p>
            {t('數據來源：')}
            <a href="https://www.sipri.org/yearbook/2026" target="_blank" rel="noreferrer" className="cyan">
              SIPRI Yearbook 2026
            </a>
            {t(
              '（第 8 章 World nuclear forces，2026 年 1 月估計）。各國核武數量與當量多為研究機構依公開資訊推估，存在相當不確定性，僅供教育與研究參考。載具圖片為示意圖，非實物照片。'
            )}
          </p>
          <div className="method-alert">
            <span className="amber-tag">NOTICE //</span>{' '}
            {t(
              '美俄 New START 條約已於 2026 年 2 月到期，目前沒有雙邊限制，也不再有官方公布的部署數據；以下皆為研究機構估計值，不確定性高。'
            )}
          </div>
        </article>

        <article className="method-card">
          <h2>{isEn ? '2. Terminology & Stockpile Classification' : '2. 核武庫存分類與名詞解釋'}</h2>
          <ul className="method-glossary">
            <li>
              <strong>{t('已部署：')}</strong>
              <span>{t('已裝在飛彈上或位於作戰基地的彈頭。')}</span>
            </li>
            <li>
              <strong>{t('軍事庫存：')}</strong>
              <span>{t('已部署＋集中儲存、稍作準備即可使用的彈頭。')}</span>
            </li>
            <li>
              <strong>{t('總庫存：')}</strong>
              <span>{t('軍事庫存＋已退役但尚未拆解的彈頭。')}</span>
            </li>
            <li>
              <strong>MIRV：</strong>
              <span>{t('單枚飛彈載多枚可分別瞄準的彈頭。')}</span>
            </li>
            <li>
              <strong>{t('kt／Mt：')}</strong>
              <span>{t('千噸／百萬噸 TNT 當量。')}</span>
            </li>
          </ul>
        </article>

        <article className="method-card method-wide">
          <h2>{isEn ? '3. Blast Effects Modeling & Scaling Formulas' : '3. 核爆效應模擬估算方法'}</h2>
          <p className="method-lead">
            {t(
              '⚠ 簡化模型：半徑依公開的 NUKEMAP 輸出校正並以立方根（衝擊波）與 0.447 次方（熱輻射）縮放，預設為最佳爆高空爆（可切換地爆概估）、晴天、平坦地形，僅為概估；實際效應受爆高、天候、地形與建物影響。半徑只呈現部分物理效應，輻射落塵、長期健康與環境影響遠超這些範圍。本工具刻意不提供城市標定或傷亡估算。'
            )}
          </p>
          <div className="method-fx-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>{t('效應')}</th>
                  <th>{isEn ? 'Description' : '物理意義'}</th>
                  <th>{isEn ? 'Surface Burst Factor' : '地爆縮放係數'}</th>
                </tr>
              </thead>
              <tbody>
                {FX.map((f) => (
                  <tr key={f.k}>
                    <td className="cyan">{t(f.n)}</td>
                    <td>{t(f.d)}</td>
                    <td className="mono">{BURST_MOD.gnd[f.k]}×</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </div>

      <footer className="atlas-footer">
        <p className="footer-ver">
          {t('網站版本')} {SITE_VERSION} ｜ {t('網站更新日期：')}
          {SITE_UPDATED} ｜ SIPRI 2026 (2026.01)
        </p>
        <p className="footer-visits">
          {t('網站到訪人次：')}
          <span className="cyan">{visitCount}</span>
        </p>
      </footer>
    </div>
  );
}
