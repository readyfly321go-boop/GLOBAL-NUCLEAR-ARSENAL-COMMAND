import { useEffect, useMemo, useState } from 'react';
import { CMETA, NUCLEAR_DATA, NUM, SITE_UPDATED, SITE_VERSION } from '../data/nuclearData.js';
import { translateText } from '../utils/i18n.js';

const GROUPS = [
  ['RUS', '俄羅斯', ['RU'], '#FF4D4F', '#FFFFFF'],
  ['USA', '美國', ['US'], '#3FD8EA', '#050A10'],
  ['CHN', '中國', ['CN'], '#F59E0B', '#050A10'],
  ['FRA', '法國', ['FR'], '#38BDF8', '#050A10'],
  ['UK', '英國', ['UK'], '#818CF8', '#FFFFFF'],
  ['OTHERS', '印度/巴基斯坦/以色列/北韓', ['IN', 'PK', 'IL', 'KP'], '#64748B', '#FFFFFF'],
];

function DonutChart({ items, totalLabel, centerValue, lang }) {
  const t = (s) => translateText(s, lang);
  const size = 190;
  const cx = size / 2;
  const cy = size / 2;
  const r = 68;
  const circumference = 2 * Math.PI * r;

  let cumulative = 0;
  const segments = items.map((item) => {
    const frac = item.p / 100;
    const dash = frac * circumference;
    const offset = -cumulative * circumference;
    cumulative += frac;
    return { ...item, dash, offset };
  });

  return (
    <div className="dash-donut-wrap">
      <svg viewBox={`0 0 ${size} ${size}`} className="dash-donut-svg" role="img" aria-label={totalLabel}>
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgba(147, 163, 175, 0.12)"
          strokeWidth="18"
        />
        {segments.map((seg) => (
          <circle
            key={seg.code}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth="18"
            strokeDasharray={`${Math.max(0, seg.dash - 2)} ${circumference}`}
            strokeDashoffset={seg.offset}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        ))}
        <text x={cx} y={cy - 4} textAnchor="middle" className="donut-center-val">
          {centerValue}
        </text>
        <text x={cx} y={cy + 15} textAnchor="middle" className="donut-center-sub">
          {t('彈頭')}
        </text>
      </svg>
      <div className="dash-donut-legend">
        {items.map((x) => (
          <div key={x.code} className="donut-leg-row">
            <span className="donut-leg-left">
              <i style={{ backgroundColor: x.color }} />
              <span>{t(x.name)}</span>
            </span>
            <span className="donut-leg-right">
              <span className="donut-leg-num">~{x.n.toLocaleString('en-US')}</span>
              <span className="donut-leg-pct">{x.p.toFixed(1)}%</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GlobalStatsSection({ lang }) {
  const t = (s) => translateText(s, lang);
  const [visitCount, setVisitCount] = useState('--');

  useEffect(() => {
    let active = true;
    const bumpLocal = () => {
      try {
        let n = parseInt(localStorage.getItem('nuclear_local_visits') || '0', 10) || 0;
        if (!sessionStorage.getItem('nuclear_local_counted')) {
          n += 1;
          localStorage.setItem('nuclear_local_visits', String(n));
          sessionStorage.setItem('nuclear_local_counted', '1');
        } else if (n === 0) {
          n = 1;
        }
        return n;
      } catch (e) {
        return 1;
      }
    };

    (async () => {
      if (!window.location.protocol.startsWith('http')) {
        if (active) setVisitCount(bumpLocal().toLocaleString('en-US'));
        return;
      }
      try {
        const counted = sessionStorage.getItem('nuclear_remote_counted');
        const endpoint = counted
          ? 'https://api.counterapi.dev/v1/readyfly321go-boop-nuclear/visits'
          : 'https://api.counterapi.dev/v1/readyfly321go-boop-nuclear/visits/up';
        const res = await fetch(endpoint, { cache: 'no-store' });
        if (!res.ok) throw new Error('counter failed');
        const json = await res.json();
        const count = Number(json && json.count);
        if (!Number.isFinite(count)) throw new Error('invalid count');
        if (!counted) sessionStorage.setItem('nuclear_remote_counted', '1');
        if (active) setVisitCount(count.toLocaleString('en-US'));
      } catch (e) {
        if (active) setVisitCount(bumpLocal().toLocaleString('en-US'));
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    const keys = Object.keys(NUM);
    const sumIdx = (idx, ids) => (ids || keys).reduce((acc, k) => acc + NUM[k][idx], 0);
    const military = sumIdx(0);
    const deployed = sumIdx(1);
    const globalTotal = sumIdx(2);
    const retired = globalTotal - military;

    const items = GROUPS.map(([code, name, ids, color, textColor]) => {
      const n = sumIdx(2, ids);
      const p = (n / globalTotal) * 100;
      return { code, name, color, textColor, n, p };
    });
    const usRuShare = (((NUM.RU[2] + NUM.US[2]) / globalTotal) * 100).toFixed(1);

    const countryBars = NUCLEAR_DATA.map((c) => {
      const [mil, dep, tot] = NUM[c.id];
      return {
        id: c.id,
        name: c.name,
        mil,
        dep,
        tot,
        pctOfMax: (tot / NUM.RU[2]) * 100,
        depPct: tot > 0 ? (dep / tot) * 100 : 0,
      };
    });

    const triadCounts = [0, 1, 2].map((i) =>
      NUCLEAR_DATA.filter((c) => c.triad[i]?.active).length
    );

    return {
      military,
      deployed,
      globalTotal,
      retired,
      items,
      usRuShare,
      countryBars,
      triadCounts,
      deployedPct: ((deployed / military) * 100).toFixed(1),
      retiredPct: ((retired / globalTotal) * 100).toFixed(1),
    };
  }, []);

  return (
    <section className="dash-section" aria-labelledby="dist-title">
      <div className="dash-header">
        <div>
          <span className="dash-eyebrow">STRATEGIC INTELLIGENCE ANALYTICS // SIPRI 2026</span>
          <h2 id="dist-title">{t('全球總庫存佔比分析')}</h2>
        </div>
        <span className="dash-sub-pill">
          {t('美俄兩國合計佔全球總核武庫約')} <strong className="ink">{stats.usRuShare}%</strong>
        </span>
      </div>

      {/* Top 4 KPI Bento Cards */}
      <div className="dash-kpi-grid">
        <div className="dash-kpi-card">
          <div className="dash-kpi-top">
            <span className="dash-kpi-label">{t('軍事庫存（可用）')}</span>
            <span className="dash-live-dot">SIPRI</span>
          </div>
          <div className="dash-kpi-val cyan">~{stats.military.toLocaleString('en-US')}</div>
          <div className="dash-kpi-sub">
            {((stats.military / stats.globalTotal) * 100).toFixed(1)}%{' '}
            {lang === 'en' ? 'of global total' : '佔全球總庫存'}
          </div>
          <svg viewBox="0 0 120 28" className="dash-spark" aria-hidden="true">
            <path
              d="M0,22 C20,20 35,8 55,14 C75,20 95,5 120,9 L120,28 L0,28 Z"
              fill="rgba(63, 216, 234, 0.16)"
            />
            <path
              d="M0,22 C20,20 35,8 55,14 C75,20 95,5 120,9"
              fill="none"
              stroke="#3FD8EA"
              strokeWidth="1.6"
            />
          </svg>
        </div>

        <div className="dash-kpi-card">
          <div className="dash-kpi-top">
            <span className="dash-kpi-label">{t('全球總庫存(含退役)')}</span>
            <span className="dash-tag-amber">TOTAL</span>
          </div>
          <div className="dash-kpi-val amber">~{stats.globalTotal.toLocaleString('en-US')}</div>
          <div className="dash-kpi-sub">
            {lang === 'en' ? `Incl. ~${stats.retired.toLocaleString('en-US')} retired (${stats.retiredPct}%)` : `含約 ${stats.retired.toLocaleString('en-US')} 枚退役待拆解 (${stats.retiredPct}%)`}
          </div>
          <div className="dash-dot-matrix" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className={i < 19 ? 'on' : 'ret'} />
            ))}
          </div>
        </div>

        <div className="dash-kpi-card">
          <div className="dash-kpi-top">
            <span className="dash-kpi-label">{t('戰備已部署')}</span>
            <span className="dash-tag-ember">ALERT</span>
          </div>
          <div className="dash-kpi-val ember">~{stats.deployed.toLocaleString('en-US')}</div>
          <div className="dash-kpi-sub">
            {stats.deployedPct}% {lang === 'en' ? 'of military stockpile' : '佔可用軍事庫存'}
          </div>
          <div className="dash-mini-bar" aria-hidden="true">
            <div style={{ width: `${stats.deployedPct}%` }} />
          </div>
        </div>

        <div className="dash-kpi-card">
          <div className="dash-kpi-top">
            <span className="dash-kpi-label">{t('擁核國家數')}</span>
            <span className="dash-tag-cyan">09 STATES</span>
          </div>
          <div className="dash-kpi-val">
            5 <span className="dash-kpi-unit">NPT</span> + 4
          </div>
          <div className="dash-kpi-sub">
            {lang === 'en'
              ? `Triad active: Land ${stats.triadCounts[0]}/9 · Sea ${stats.triadCounts[1]}/9 · Air ${stats.triadCounts[2]}/9`
              : `投射能力：陸 ${stats.triadCounts[0]}/9 · 海 ${stats.triadCounts[1]}/9 · 空 ${stats.triadCounts[2]}/9`}
          </div>
          <div className="dash-triad-bars" aria-hidden="true">
            {stats.triadCounts.map((cnt, idx) => (
              <div key={idx} className="dash-triad-track">
                <div style={{ width: `${(cnt / 9) * 100}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Bento Row: Donut + 9-State Breakdown */}
      <div className="dash-bento-row">
        <div className="dash-card">
          <div className="dash-card-head">
            <h3>{t('全球總庫存佔比分析')}</h3>
            <span className="chip">SIPRI 2026</span>
          </div>
          <DonutChart
            items={stats.items}
            totalLabel={t('全球總庫存佔比分析')}
            centerValue={`~${stats.globalTotal.toLocaleString('en-US')}`}
            lang={lang}
          />
          <div
            className="stock-bar"
            style={{ marginTop: '1rem' }}
            role="img"
            aria-label={`${t('全球總庫存佔比分析')}：${stats.usRuShare}%`}
          >
            {stats.items.map((x) => (
              <div
                key={x.code}
                style={{ width: `${x.p}%`, backgroundColor: x.color, color: x.textColor }}
                className="stock-seg"
                title={`${t(x.name)} ~${x.n.toLocaleString('en-US')}`}
              >
                {x.p >= 10 ? (
                  <span>
                    {x.code} {x.p.toFixed(1)}%
                  </span>
                ) : x.p >= 4.8 ? (
                  <span className="seg-code-only">{x.code}</span>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="dash-card">
          <div className="dash-card-head">
            <h3>{lang === 'en' ? 'Stockpile & Deployment by State' : '九國庫存規模與戰備部署對比'}</h3>
            <span className="dash-legend-inline">
              <i style={{ background: '#FF7A2B' }} /> {t('戰備已部署')}
              <i style={{ background: '#3FD8EA', marginLeft: '0.6rem' }} /> {t('軍事庫存（可用）')}
            </span>
          </div>
          <div className="dash-bars-list">
            {stats.countryBars.map((b) => {
              const milW = (b.mil / NUM.RU[2]) * 100;
              const depW = (b.dep / NUM.RU[2]) * 100;
              return (
                <div key={b.id} className="dash-bar-row">
                  <div className="dash-bar-meta">
                    <span className="dash-bar-code">{b.id}</span>
                    <span className="dash-bar-name">{t(b.name)}</span>
                  </div>
                  <div className="dash-bar-track">
                    <div
                      className="dash-bar-tot"
                      style={{ width: `${Math.max(1.5, b.pctOfMax)}%` }}
                      title={`${t('總庫存(含退役)')}: ~${b.tot}`}
                    />
                    <div
                      className="dash-bar-mil"
                      style={{ width: `${Math.max(1.2, milW)}%` }}
                      title={`${t('軍事庫存（可用）')}: ~${b.mil}`}
                    />
                    {b.dep > 0 && (
                      <div
                        className="dash-bar-dep"
                        style={{ width: `${Math.max(0.8, depW)}%` }}
                        title={`${t('戰備已部署')}: ~${b.dep}`}
                      />
                    )}
                  </div>
                  <div className="dash-bar-num">
                    ~{b.tot.toLocaleString('en-US')}
                    <span className="dash-bar-nfu">
                      {CMETA[b.id]?.[0]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Notice & Terminology */}
      <div className="stats-card">
        <div className="atlas-notice" style={{ marginTop: 0 }}>
          <p>
            <span className="amber-tag">NOTICE //</span>{' '}
            {t(
              '美俄 New START 條約已於 2026 年 2 月到期，目前沒有雙邊限制，也不再有官方公布的部署數據；以下皆為研究機構估計值，不確定性高。'
            )}
          </p>
          <details>
            <summary>{t('名詞說明：軍事庫存、已部署、退役有何不同？')}</summary>
            <ul>
              <li>
                <b>{t('已部署：')}</b>{' '}
                {t('已裝在飛彈上或位於作戰基地的彈頭。')}
              </li>
              <li>
                <b>{t('軍事庫存：')}</b>{' '}
                {t('已部署＋集中儲存、稍作準備即可使用的彈頭。')}
              </li>
              <li>
                <b>{t('總庫存：')}</b>{' '}
                {t('軍事庫存＋已退役但尚未拆解的彈頭。')}
              </li>
              <li>
                <b>MIRV：</b>{' '}
                {t('單枚飛彈載多枚可分別瞄準的彈頭。')}
                <b>{t('kt／Mt：')}</b>{' '}
                {t('千噸／百萬噸 TNT 當量。')}
              </li>
            </ul>
          </details>
        </div>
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
        <p>
          {t('數據來源：')}
          <a href="https://www.sipri.org/yearbook/2026" target="_blank" rel="noreferrer">
            SIPRI Yearbook 2026
          </a>
          {t(
            '（第 8 章 World nuclear forces，2026 年 1 月估計）。各國核武數量與當量多為研究機構依公開資訊推估，存在相當不確定性，僅供教育與研究參考。載具圖片為示意圖，非實物照片。'
          )}
        </p>
      </footer>
    </section>
  );
}
