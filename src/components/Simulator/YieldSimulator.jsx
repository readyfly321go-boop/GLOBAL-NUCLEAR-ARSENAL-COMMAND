import { useEffect, useMemo, useState } from 'react';
import { BURST_MOD, FX, SIM_COL, SIM_PRESETS } from '../../data/nuclearData.js';
import { CommandAudio } from '../../utils/audio.js';
import { translateText } from '../../utils/i18n.js';
import { Blast3DCanvas } from './Blast3DCanvas.jsx';
import { Blast2DRadar } from './Blast2DRadar.jsx';

export const HIRO_P5 = FX[2].f(15);
export const fmtKt = (k) =>
  k >= 1000
    ? `${+(k / 1000).toFixed(k >= 10000 ? 0 : 2)} Mt`
    : `${+k.toFixed(k < 10 ? 1 : 0)} kt`;
const fmtLen = (r) => (r < 1 ? `${Math.round(r * 1000)} m` : `${r.toFixed(r < 10 ? 2 : 1)} km`);
const fmtArea = (a) =>
  a < 10 ? a.toFixed(2) : a < 100 ? a.toFixed(1) : Math.round(a).toLocaleString('en-US');
const fmtR = (x) => (x >= 100 ? Math.round(x).toLocaleString('en-US') : x.toFixed(1));
const kt2v = (kt) => Math.round(((Math.log10(kt) + 1) / 6) * 1000);

export function YieldSimulator({ sim, setSim, lang, onShareCopy }) {
  const [viewMode, setViewMode] = useState('3d');
  const [copied, setCopied] = useState(false);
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

  const { rA, rB, top, px, scaleLabels, hiroRadiusPx, clamped } = useMemo(() => {
    const A = sim.a.kt;
    const B = sim.b.kt;
    const bm = BURST_MOD[sim.burst];
    const nextRA = {};
    const nextRB = {};
    FX.forEach((f) => {
      nextRA[f.k] = f.f(A) * bm[f.k];
      nextRB[f.k] = f.f(B) * bm[f.k];
    });
    const vis = FX.filter((f) => sim.on[f.k]);
    const use = vis.length ? vis : FX;
    let rmax = Math.max(...use.flatMap((f) => [nextRA[f.k], nextRB[f.k]]));
    if (sim.ref) rmax = Math.max(rmax, HIRO_P5);
    const topVal = rmax * 1.08;
    const R = 180;
    const pxFn = (r) => (sim.sqrt ? R * Math.sqrt(r / topVal) : (R * r) / topVal);

    let isClamped = false;
    ['a', 'b'].forEach((s) =>
      FX.forEach((f) => {
        const r = (s === 'a' ? nextRA : nextRB)[f.k];
        const min = f.k === 'fire' ? 2 : 3;
        if (pxFn(r) < min && sim.on[f.k]) isClamped = true;
      })
    );

    const labels = [0.25, 0.5, 0.75, 1].map((fr) =>
      fmtLen(sim.sqrt ? topVal * fr * fr : topVal * fr)
    );

    return {
      rA: nextRA,
      rB: nextRB,
      top: topVal,
      px: pxFn,
      scaleLabels: labels,
      hiroRadiusPx: pxFn(HIRO_P5),
      clamped: isClamped,
    };
  }, [sim]);

  const A = sim.a.kt;
  const B = sim.b.kt;
  const yr = B / A;
  const kRatio = Math.max(yr, 1 / yr);
  const big = yr >= 1 ? 'B' : 'A';
  const sm = yr >= 1 ? 'A' : 'B';
  const q = (key) => Math.max(rB[key] / rA[key], rA[key] / rB[key]);

  const iW88 = SIM_PRESETS.findIndex((p) => p.label.includes('W88'));

  const handleSelectPreset = (side, val) => {
    if (val === 'custom') return;
    CommandAudio.playSfx('click');
    setSim((prev) => ({
      ...prev,
      [side]: { sel: val, kt: SIM_PRESETS[+val].kt, label: '' },
    }));
  };

  const handleSlider = (side, val) => {
    const kt = Math.pow(10, -1 + (6 * Number(val)) / 1000);
    setSim((prev) => ({
      ...prev,
      [side]: { sel: 'custom', kt, label: '自訂當量' },
    }));
  };

  const handleShare = async () => {
    CommandAudio.playSfx('load');
    await onShareCopy();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSwap = () => {
    CommandAudio.playSfx('pulse');
    setSim((prev) => ({ ...prev, a: prev.b, b: prev.a }));
  };

  const handleReset = () => {
    CommandAudio.playSfx('pulse');
    setSim((prev) => ({
      ...prev,
      a: { sel: '0', kt: SIM_PRESETS[0].kt, label: '' },
      b: { sel: String(iW88), kt: SIM_PRESETS[iW88].kt, label: '' },
      burst: 'air',
    }));
  };

  const renderSideCard = (side, title) => {
    const st = sim[side];
    const hiroMult = (st.kt / 15).toFixed(st.kt / 15 < 10 ? 2 : 1);
    return (
      <div className="sim-card" style={{ borderColor: `${SIM_COL[side]}66` }}>
        <div className="sim-card-head">
          <label htmlFor={`sim-select-${side}`} style={{ color: SIM_COL[side] }}>
            {title}
          </label>
          <span style={{ color: SIM_COL[side] }}>
            {hiroMult}× {t('廣島')}
          </span>
        </div>
        <select
          id={`sim-select-${side}`}
          className="sim-select"
          value={st.sel}
          onChange={(e) => handleSelectPreset(side, e.target.value)}
        >
          {['歷史基準', '各國彈頭'].map((g) => (
            <optgroup key={g} label={t(g)}>
              {SIM_PRESETS.map((p, i) =>
                p.g === g ? (
                  <option key={p.label} value={String(i)}>
                    {t(p.label)}
                  </option>
                ) : null
              )}
            </optgroup>
          ))}
          <option value="custom">{t(st.label || '自訂當量')}</option>
        </select>
        <div className="sim-slider-row">
          <input
            id={`sim-slider-${side}`}
            type="range"
            min="0"
            max="1000"
            step="1"
            value={kt2v(st.kt)}
            aria-label={`${title} ${t('自訂當量')}`}
            style={{ accentColor: SIM_COL[side] }}
            onChange={(e) => handleSlider(side, e.target.value)}
          />
          <span className="sim-kt-val">{fmtKt(st.kt)}</span>
        </div>
      </div>
    );
  };

  return (
    <section id="simulator-section" className="sim-section" aria-labelledby="sim-title">
      <div className="sim-header">
        <div>
          <h2 id="sim-title">
            {t('核爆當量與效應半徑對比模擬器')}{' '}
            <span className="sim-ver-tag">v3 · 3D</span>
          </h2>
          <p>
            {t(
              '選兩枚彈頭或拖曳自訂當量，對比火球、衝擊波與熱輻射的影響範圍（基準：廣島 15 kt；最佳爆高空爆）'
            )}
          </p>
        </div>
        <div className="sim-toolbar">
          <button type="button" className="sim-tool-btn" onClick={handleSwap}>
            {t('⇄ 對調 A／B')}
          </button>
          <button type="button" className="sim-tool-btn" onClick={handleShare}>
            {copied
              ? lang === 'en'
                ? '✓ Link copied'
                : '✓ 已複製連結'
              : t('🔗 複製分享連結')}
          </button>
          <button type="button" className="sim-tool-btn" onClick={handleReset}>
            {t('↺ 重設')}
          </button>
        </div>
      </div>

      <div className="sim-grid">
        <div className="sim-controls-col">
          {renderSideCard('a', `TARGET A // ${t('基準彈頭（青）')}`)}
          {renderSideCard('b', `TARGET B // ${t('對比彈頭（橘）')}`)}

          <div className="sim-layers-box">
            <div className="sim-layers-title">{t('顯示圖層')}</div>
            <div className="sim-layers-list">
              {FX.map((f) => {
                const on = !!sim.on[f.k];
                const borderTopStyle = f.da
                  ? f.da.startsWith('1.5')
                    ? 'dotted'
                    : 'dashed'
                  : 'solid';
                return (
                  <button
                    key={f.k}
                    type="button"
                    aria-pressed={on}
                    className={`sim-toggle-btn ${on ? 'active' : ''}`}
                    onClick={() => {
                      CommandAudio.playSfx('click');
                      setSim((prev) => ({
                        ...prev,
                        on: { ...prev.on, [f.k]: !prev.on[f.k] },
                      }));
                    }}
                  >
                    <i
                      className="layer-swatch"
                      style={{ borderTop: `2px ${borderTopStyle} currentColor` }}
                    />
                    {t(f.n)}
                  </button>
                );
              })}
            </div>
            <div className="sim-mode-toggles">
              <button
                type="button"
                aria-pressed={sim.burst === 'gnd'}
                className={`sim-toggle-btn ${sim.burst === 'gnd' ? 'active' : ''}`}
                onClick={() => {
                  CommandAudio.playSfx('pulse');
                  setSim((prev) => ({
                    ...prev,
                    burst: prev.burst === 'air' ? 'gnd' : 'air',
                  }));
                }}
              >
                {t(sim.burst === 'gnd' ? '爆高：地爆（地表爆炸）' : '爆高：最佳空爆')}
              </button>
              <button
                type="button"
                aria-pressed={sim.ref}
                className={`sim-toggle-btn ${sim.ref ? 'active' : ''}`}
                onClick={() => {
                  CommandAudio.playSfx('click');
                  setSim((prev) => ({ ...prev, ref: !prev.ref }));
                }}
              >
                {t('廣島基準圈')}
              </button>
              <button
                type="button"
                aria-pressed={sim.sqrt}
                className={`sim-toggle-btn ${sim.sqrt ? 'active' : ''}`}
                onClick={() => {
                  CommandAudio.playSfx('click');
                  setSim((prev) => ({ ...prev, sqrt: !prev.sqrt }));
                }}
              >
                {t('平方根縮放（同時看清小與大當量）')}
              </button>
            </div>
          </div>
        </div>

        <div className="sim-stage-col">
          <div className="sim-stage-header">
            <div className="sim-stage-hud">
              <div>
                RADAR SCALE: <span className="ink">{fmtLen(top)}</span>
              </div>
              {sim.sqrt && (
                <div className="amber">{t('平方根縮放：圓圈間距不代表等比例距離')}</div>
              )}
            </div>

            <div className="sim-view-tabs">
              <button
                type="button"
                aria-pressed={viewMode === '3d'}
                className={`sim-toggle-btn ${viewMode === '3d' ? 'active' : ''}`}
                onClick={() => {
                  CommandAudio.playSfx('click');
                  setViewMode('3d');
                }}
              >
                {t('3D 立體')}
              </button>
              <button
                type="button"
                aria-pressed={viewMode === '2d'}
                className={`sim-toggle-btn ${viewMode === '2d' ? 'active' : ''}`}
                onClick={() => {
                  CommandAudio.playSfx('click');
                  setViewMode('2d');
                }}
              >
                {t('2D 雷達')}
              </button>
            </div>
          </div>

          {viewMode === '3d' ? (
            <div className="sim-canvas-wrap">
              <Blast3DCanvas
                rA={rA}
                rB={rB}
                px={px}
                scaleLabels={scaleLabels}
                hiroRadiusPx={hiroRadiusPx}
                sim={sim}
                reducedMotion={reducedMotion}
                ariaLabel={t('核爆效應半徑 3D 立體對比圖，可拖曳旋轉、滾輪縮放、方向鍵調整視角')}
              />
              <p className="sim-3d-hint">
                {t('拖曳旋轉・滾輪縮放・雙擊重設視角｜地面圓盤＝效應半徑，半球＝火球與 20 psi 範圍（示意）')}
              </p>
            </div>
          ) : (
            <Blast2DRadar
              rA={rA}
              rB={rB}
              px={px}
              scaleLabels={scaleLabels}
              hiroRadiusPx={hiroRadiusPx}
              sim={sim}
              ariaLabel={t('兩枚核彈頭效應半徑的同心圓對比圖')}
            />
          )}

          <div className="sim-legend-row">
            <span className="cyan">{t('● 彈頭 A')}</span>
            <span className="ember">{t('● 彈頭 B')}</span>
            <span className="dim">{t('┄ 廣島 5 psi 基準圈')}</span>
            {clamped && <span className="amber">{t('※ 過小的圓圈已放大以便辨識')}</span>}
          </div>
        </div>
      </div>

      {sim.burst === 'gnd' && (
        <p className="burst-note">
          {lang === 'en'
            ? 'Surface burst: blast and thermal radii shrink (factors are rough estimates), but heavy radioactive fallout is produced. The fallout zone is NOT shown and can extend far beyond these circles.'
            : '地爆：衝擊波與熱輻射半徑縮小（係數為概估），但會產生大量放射性落塵；落塵範圍未顯示於圖中，可能遠大於圖示範圍。'}
        </p>
      )}

      <div className="sim-insight">
        {lang === 'en' ? (
          Math.abs(yr - 1) < 1e-9 ? (
            'Both warheads have the same yield, so the effect ranges are identical.'
          ) : (
            <>
              <b className="ink">{big}</b> has <b className="amber">{fmtR(kRatio)}×</b> the yield of{' '}
              <b className="ink">{sm}</b>, but its 5 psi radius is only{' '}
              <b className="amber">{fmtR(q('p5'))}×</b> larger (about {fmtR(q('p5') ** 2)}× the
              affected area) and its third-degree burn radius about {fmtR(q('th'))}×. Effects do not
              grow in proportion to yield.
            </>
          )
        ) : Math.abs(yr - 1) < 1e-9 ? (
          '兩枚彈頭當量相同，效應範圍一致。'
        ) : (
          <>
            <b className="ink">{big}</b> 的當量是 <b className="ink">{sm}</b> 的{' '}
            <b className="amber">{fmtR(kRatio)}</b> 倍，但 5 psi 半徑只有{' '}
            <b className="amber">{fmtR(q('p5'))}</b> 倍（受影響面積約 {fmtR(q('p5') ** 2)} 倍）、
            三度灼傷半徑約 {fmtR(q('th'))} 倍。當量變大時，影響範圍不會等比例擴大。
          </>
        )}
      </div>

      <div className="sim-table-wrap">
        <table className="sim-table">
          <thead>
            <tr>
              <th>{t('效應')}</th>
              <th style={{ color: SIM_COL.a }}>
                A：{fmtKt(A)}
                {t('（半徑／面積）')}
              </th>
              <th style={{ color: SIM_COL.b }}>
                B：{fmtKt(B)}
                {t('（半徑／面積）')}
              </th>
            </tr>
          </thead>
          <tbody>
            {[...FX].reverse().map((f) => {
              const mx = Math.max(rA[f.k], rB[f.k]);
              const renderCell = (r, side) => (
                <td>
                  <div className="tbl-len">{fmtLen(r)}</div>
                  <div className="tbl-area">{fmtArea(Math.PI * r * r)} km²</div>
                  <div className="tbl-bar-bg">
                    <div
                      className="tbl-bar-fill"
                      style={{
                        width: `${Math.max(2, (r / mx) * 100)}%`,
                        backgroundColor: SIM_COL[side],
                      }}
                    />
                  </div>
                </td>
              );
              return (
                <tr key={f.k}>
                  <td>
                    <div className="tbl-fx-name">{t(f.n)}</div>
                    <div className="tbl-fx-desc">{t(f.d)}</div>
                  </td>
                  {renderCell(rA[f.k], 'a')}
                  {renderCell(rB[f.k], 'b')}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="sim-disclaimer">
        {t(
          '⚠ 簡化模型：半徑依公開的 NUKEMAP 輸出校正並以立方根（衝擊波）與 0.447 次方（熱輻射）縮放，預設為最佳爆高空爆（可切換地爆概估）、晴天、平坦地形，僅為概估；實際效應受爆高、天候、地形與建物影響。半徑只呈現部分物理效應，輻射落塵、長期健康與環境影響遠超這些範圍。本工具刻意不提供城市標定或傷亡估算。'
        )}
      </p>
    </section>
  );
}
