import { FX, SIM_COL } from '../../data/nuclearData.js';

export function Blast2DRadar({ rA, rB, px, scaleLabels, hiroRadiusPx, sim, ariaLabel }) {
  const renderRings = (side, radii) =>
    FX.map((f) => {
      const minR = f.k === 'fire' ? 2 : 3;
      const r = Math.max(px(radii[f.k]), minR);
      return (
        <circle
          key={`${side}-${f.k}`}
          className="radar-ring"
          cx="200"
          cy="200"
          r={r}
          fill={SIM_COL[side]}
          fillOpacity={f.fo}
          stroke={f.k === 'fire' ? '#FFB070' : SIM_COL[side]}
          strokeWidth={f.sw}
          strokeDasharray={f.da || undefined}
          style={{ display: sim.on[f.k] ? undefined : 'none' }}
        />
      );
    });

  return (
    <div className="sim2d-box">
      <svg viewBox="0 0 400 400" className="blast-radar-svg" role="img" aria-label={ariaLabel}>
        <g stroke="#2A3743" strokeWidth="1" fill="none">
          <circle cx="200" cy="200" r="45" strokeDasharray="3 3" />
          <circle cx="200" cy="200" r="90" strokeDasharray="3 3" />
          <circle cx="200" cy="200" r="135" strokeDasharray="3 3" />
          <circle cx="200" cy="200" r="180" />
          <line x1="200" y1="10" x2="200" y2="390" />
          <line x1="10" y1="200" x2="390" y2="200" />
        </g>
        <defs>
          <linearGradient id="sweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3FD8EA" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#3FD8EA" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M200,200 L200,20 A180,180 0 0,1 355,110 Z"
          fill="url(#sweepGrad)"
          className="radar-sweep"
        />
        <circle
          className="radar-ring"
          cx="200"
          cy="200"
          r={hiroRadiusPx}
          fill="none"
          stroke="#93A3AF"
          strokeWidth="1.2"
          strokeDasharray="2 4"
          style={{ display: sim.ref ? undefined : 'none' }}
        />
        <g>{renderRings('b', rB)}</g>
        <g>{renderRings('a', rA)}</g>
        <circle cx="200" cy="200" r="2.5" fill="#E8EEF1" />
        {[153, 108, 63, 18].map((y, idx) => (
          <text key={y} x="204" y={y} fill="#93A3AF" fontSize="9" fontFamily="JetBrains Mono">
            {scaleLabels[idx]}
          </text>
        ))}
      </svg>
    </div>
  );
}
