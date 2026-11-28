// 全球核武庫資料庫 - 核心互動、3D 模擬器、雙語翻譯與戰術情境音效引擎
(function () {
  'use strict';

  // ============================================================================
  // 1. 戰術指揮室情境音樂與音效引擎 (Web Audio API，零外部音檔依賴)
  // ============================================================================
  const CommandAudio = (() => {
    let ctx = null;
    let master = null;
    let playing = false;
    let timer = null;
    let step = 0;
    let nextT = 0;
    const BPM = 72;
    const STEP_SEC = 60 / BPM / 2; // 8th-note grid

    const mtof = (n) => 440 * Math.pow(2, (n - 69) / 12);
    // D minor tactical progression: Dm -> Am -> Bb -> Gm
    const BASS_ROOTS = [38, 33, 34, 31];
    const PULSE_NOTES = [
      [62, 0, 69, 0, 65, 0, 69, 0],
      [60, 0, 64, 0, 69, 0, 64, 0],
      [58, 0, 62, 0, 65, 0, 62, 0],
      [55, 0, 62, 0, 67, 0, 62, 0]
    ];

    function ensureCtx() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx || ctx.state === 'closed') {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.22;
        master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playDrone(freq, t, dur) {
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();

      o1.type = 'sawtooth';
      o2.type = 'triangle';
      o1.frequency.setValueAtTime(freq, t);
      o2.frequency.setValueAtTime(freq * 1.004, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(160, t);
      filter.frequency.linearRampToValueAtTime(280, t + dur * 0.5);
      filter.frequency.linearRampToValueAtTime(140, t + dur);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      o1.connect(filter);
      o2.connect(filter);
      filter.connect(g);
      g.connect(master);

      o1.start(t);
      o2.start(t);
      o1.stop(t + dur + 0.05);
      o2.stop(t + dur + 0.05);
    }

    function playSonar(freq, t) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.075, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + 1.2);
    }

    function playTelemetry(freq, t) {
      const o = ctx.createOscillator();
      const f = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, t);
      f.type = 'lowpass';
      f.frequency.value = 950;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.055, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      o.connect(f);
      f.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + 0.26);
    }

    function scheduleStep(s, t) {
      const bar = Math.floor(s / 8) % 4;
      const beat = s % 8;
      if (beat === 0) {
        playDrone(mtof(BASS_ROOTS[bar]), t, STEP_SEC * 8);
        playSonar(bar % 2 === 0 ? 1046.5 : 880, t);
      }
      if (beat === 4) {
        playSonar(bar % 2 === 0 ? 1318.5 : 1046.5, t);
      }
      const note = PULSE_NOTES[bar][beat];
      if (note) playTelemetry(mtof(note), t);
    }

    function tick() {
      if (!playing || !ctx || document.hidden) return;
      while (nextT < ctx.currentTime + 0.22) {
        scheduleStep(step, nextT);
        nextT += STEP_SEC;
        step++;
      }
    }

    function start() {
      if (!ensureCtx()) return;
      playing = true;
      nextT = ctx.currentTime + 0.05;
      clearInterval(timer);
      timer = setInterval(tick, 75);
      updateBtn();
    }

    function stop() {
      playing = false;
      clearInterval(timer);
      timer = null;
      updateBtn();
    }

    function toggle() {
      if (playing) stop();
      else start();
    }

    function updateBtn() {
      const btn = document.getElementById('bgm-btn');
      if (!btn) return;
      btn.classList.toggle('active', playing);
      btn.setAttribute('aria-pressed', String(playing));
      const isEn = LANG === 'en';
      btn.textContent = playing
        ? (isEn ? '🔊 BGM ON' : '🔊 戰術音樂')
        : (isEn ? '🔇 BGM OFF' : '🔇 音樂關');
    }

    function playSfx(type) {
      if (!playing) return;
      if (!ensureCtx()) return;
      const now = ctx.currentTime;
      if (type === 'click') {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(720, now);
        o.frequency.exponentialRampToValueAtTime(420, now + 0.045);
        g.gain.setValueAtTime(0.05, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        o.connect(g);
        g.connect(master);
        o.start(now);
        o.stop(now + 0.06);
      } else if (type === 'load') {
        [660, 990].forEach((f, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(f, now + idx * 0.055);
          g.gain.setValueAtTime(0.065, now + idx * 0.055);
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.14);
          o.connect(g);
          g.connect(master);
          o.start(now + idx * 0.055);
          o.stop(now + idx * 0.055 + 0.16);
        });
      } else if (type === 'pulse') {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(160, now);
        o.frequency.exponentialRampToValueAtTime(55, now + 0.22);
        g.gain.setValueAtTime(0.09, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        o.connect(g);
        g.connect(master);
        o.start(now);
        o.stop(now + 0.25);
      }
    }

    document.addEventListener('visibilitychange', () => {
      if (!playing) return;
      if (document.hidden) {
        clearInterval(timer);
        timer = null;
      } else if (ctx) {
        nextT = ctx.currentTime + 0.05;
        clearInterval(timer);
        timer = setInterval(tick, 75);
      }
    });

    return { toggle, playSfx, updateBtn };
  })();

  // ============================================================================
  // 2. 狀態與圖鑑渲染
  // ============================================================================
  let currentCountryId = 'RU';
  let currentFilter = 'all';

  function renderCountrySelector() {
    const container = document.getElementById('country-selector');
    container.innerHTML = NUCLEAR_DATA.map(c => `
      <button type="button" data-country="${c.id}" id="btn-${c.id}" aria-pressed="${c.id === currentCountryId}"
        class="country-btn ${c.id === currentCountryId ? 'active' : ''} bg-[#151D24] border border-[#2A3743] hover:border-[#3FD8EA]/60 p-2.5 rounded text-left transition-all flex flex-col justify-between gap-2">
        <div class="flex items-center justify-between gap-1.5">
          <div class="w-7 h-5 rounded-xs overflow-hidden border border-white/15 shrink-0">${FLAGS[c.id]}</div>
          <span class="font-mono-tech text-[11px] text-[#93A3AF]">${c.id}</span>
        </div>
        <div>
          <div class="text-xs font-bold text-slate-900 truncate">${c.name}</div>
          <div class="font-mono-tech text-xs text-[#3FD8EA] font-semibold">${c.stockpile}</div>
        </div>
      </button>
    `).join('');
  }

  function selectCountry(id) {
    currentCountryId = id;
    document.querySelectorAll('.country-btn').forEach(btn => {
      const isActive = btn.id === `btn-${id}`;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const data = NUCLEAR_DATA.find(c => c.id === id);
    if (!data) return;

    document.getElementById('detail-flag').innerHTML = FLAGS[data.id];
    document.getElementById('detail-name').textContent = data.name;
    document.getElementById('detail-code').textContent = data.id;
    document.getElementById('detail-en').textContent = data.en;
    document.getElementById('stat-stockpile').textContent = data.stockpile;
    document.getElementById('stat-total').textContent = data.total;
    document.getElementById('stat-deployed').textContent = data.deployed;
    document.getElementById('triad-badge').textContent = data.triadStatus;
    document.getElementById('detail-summary').textContent = data.summary;

    document.getElementById('triad-matrix').innerHTML = data.triad.map(t => `
      <div class="bg-[#10171D] border ${t.active ? 'border-[#3FD8EA]/35' : 'border-[#2A3743] opacity-55'} p-2.5 rounded flex items-start gap-2.5">
        <span class="w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${t.active ? 'bg-[#3FD8EA] shadow-[0_0_8px_#3FD8EA]' : 'bg-[#3A4957]'}"></span>
        <div>
          <div class="text-xs font-bold font-mono-tech ${t.active ? 'text-slate-900' : 'text-[#93A3AF]'}">${t.domain} — ${t.active ? '具備能力' : '無部署'}</div>
          <p class="text-xs text-[#93A3AF] mt-0.5">${t.desc}</p>
        </div>
      </div>
    `).join('');

    const cm = CMETA[id] || [];
    document.getElementById('detail-meta').innerHTML = [`首次核試：${cm[0]}`, cm[1], cm[2]]
      .map(t => `<span class="px-2 py-0.5 rounded border border-[#2A3743] bg-[#10171D] text-[#C5D0D8]">${t}</span>`)
      .join('');

    try { history.replaceState(null, '', '#' + id); } catch (e) {}
    renderWeaponsGrid(data);
  }

  function renderWeaponsGrid(countryData) {
    const grid = document.getElementById('weapons-grid');
    const filtered = currentFilter === 'all'
      ? countryData.weapons
      : countryData.weapons.filter(w => w.category === currentFilter);

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="col-span-full py-12 text-center text-xs text-[#93A3AF] font-mono-tech border border-dashed border-[#2A3743] rounded">該國目前無此類別核載具部署記錄</div>`;
      return;
    }

    grid.innerHTML = filtered.map((w) => {
      const hiroshimaRatio = (w.yieldKt / 15).toFixed(1);
      const barPercent = Math.min(100, Math.max(8, (Math.log10(w.yieldKt + 1) / Math.log10(5000)) * 100));
      const isHighYield = w.yieldKt >= 300;
      const assetInfo = WEAPON_ASSETS[w.asset] || WEAPON_ASSETS.icbm;

      return `
        <div class="weapon-card bg-[#10171D] border border-[#2A3743] hover:border-[#3FD8EA]/60 p-4 rounded flex flex-col justify-between transition-all group">
          <div>
            <div class="flex items-start gap-3.5">
              <div class="tactical-img-box thumb shrink-0 flex items-center justify-center">
                <img src="${assetInfo.src}" alt="${w.name}（示意圖）" class="tactical-img" loading="lazy" decoding="async" width="128" height="128">
                <div style="display:none;" class="w-full h-full flex-col items-center justify-center text-[11px] font-mono-tech text-[#3FD8EA] text-center"><span class="text-lg">☢</span></div>
                <span class="absolute bottom-0 right-0 px-1 text-[10px] bg-black/70 text-slate-300">示意圖</span>
              </div>

              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[11px] font-mono-tech px-1.5 py-0.5 rounded bg-[#1D2832] text-[#3FD8EA] border border-[#2A3743]">${w.type || assetInfo.label}</span>
                  <span class="text-[11px] font-mono-tech text-[#93A3AF]">射程 ${w.range}</span>
                </div>
                <h4 class="text-sm font-bold text-slate-900 mt-1.5 group-hover:text-[#3FD8EA] transition-colors">${w.name}</h4>
                <p class="text-xs text-[#93A3AF] mt-1 leading-relaxed">${w.platform}</p>
                ${w.status ? `<div class="mt-1.5 flex flex-wrap gap-1 text-[11px] font-mono-tech"><span class="px-1.5 py-0.5 rounded border ${ST[w.status][1]}">${ST[w.status][0]}</span><span class="px-1.5 py-0.5 rounded border border-[#2A3743] text-[#93A3AF]">${w.conf === 'off' ? '數據較可靠' : '推估值'}</span></div>` : ''}
              </div>
            </div>

            <div class="mt-3.5 pt-3 border-t border-[#222E38]">
              <div class="flex justify-between items-center text-xs font-mono-tech mb-1">
                <span class="text-[#93A3AF]">當量: <strong class="${isHighYield ? 'text-[#FF7A2B]' : 'text-slate-900'}">${w.yieldText}</strong></span>
                <span class="text-[#F2A154]">≈ ${hiroshimaRatio}x 廣島</span>
              </div>
              <div class="w-full h-1.5 bg-[#1D2832] rounded-full overflow-hidden">
                <div style="width: ${barPercent}%" class="h-full ${isHighYield ? 'bg-gradient-to-r from-[#F59E0B] to-[#FF7A2B]' : 'bg-[#3FD8EA]'}"></div>
              </div>
            </div>
          </div>

          <div class="mt-3 flex justify-end gap-3 text-xs font-mono-tech">
            ${['a', 'b'].map(t => `<button type="button" data-load="${t}" data-kt="${w.yieldKt}" data-name="${countryData.name} - ${w.name}" class="text-[#3FD8EA] hover:text-slate-900 transition-colors">⚡ 代入 ${t.toUpperCase()}</button>`).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  // ============================================================================
  // 3. 核爆當量對比模擬器 (rAF 節流 + URL 防抖)
  // ============================================================================
  const HIRO_P5 = FX[2].f(15);
  const iW88 = SIM_PRESETS.findIndex(p => p.label.includes('W88'));
  const sim = {
    a: { sel: '0', kt: SIM_PRESETS[0].kt, label: '' },
    b: { sel: String(iW88), kt: SIM_PRESETS[iW88].kt, label: '' },
    on: { p1: true, th: true, p5: true, p20: true, fire: true },
    sqrt: false,
    ref: true,
    burst: 'air'
  };
  const fmtKt = (k) => k >= 1000 ? `${+(k / 1000).toFixed(k >= 10000 ? 0 : 2)} Mt` : `${+k.toFixed(k < 10 ? 1 : 0)} kt`;
  const fmtLen = (r) => r < 1 ? `${Math.round(r * 1000)} m` : `${r.toFixed(r < 10 ? 2 : 1)} km`;
  const fmtArea = (a) => a < 10 ? a.toFixed(2) : a < 100 ? a.toFixed(1) : Math.round(a).toLocaleString('en-US');
  const fmtR = (x) => x >= 100 ? Math.round(x).toLocaleString('en-US') : x.toFixed(1);
  const kt2v = (kt) => Math.round((Math.log10(kt) + 1) / 6 * 1000);

  const simCard = (s, title) => `<div class="bg-[#10171D] border p-4 rounded" style="border-color:${SIM_COL[s]}66">
    <div class="flex justify-between items-center mb-2"><label for="sim-select-${s}" class="text-xs font-bold font-mono-tech" style="color:${SIM_COL[s]}">${title}</label><span id="sim-hiro-${s}" class="text-xs font-mono-tech" style="color:${SIM_COL[s]}"></span></div>
    <select id="sim-select-${s}" class="w-full bg-[#1D2832] border border-[#2A3743] text-slate-900 text-sm rounded px-3 py-2 focus:outline-none"></select>
    <div class="mt-3 flex items-center gap-3"><input id="sim-slider-${s}" type="range" min="0" max="1000" step="1" aria-label="${title} 自訂當量" class="flex-1" style="accent-color:${SIM_COL[s]}"><span id="sim-kt-${s}" class="font-mono-tech text-sm font-bold text-slate-900 w-24 text-right"></span></div></div>`;

  function applySide(s, fromSlider) {
    const st = sim[s], sel = document.getElementById('sim-select-' + s);
    sel.options[sel.options.length - 1].text = st.label || '自訂當量';
    sel.value = st.sel;
    if (!fromSlider) document.getElementById('sim-slider-' + s).value = kt2v(st.kt);
    document.getElementById('sim-kt-' + s).textContent = fmtKt(st.kt);
    document.getElementById('sim-hiro-' + s).textContent = `${(st.kt / 15).toFixed(st.kt / 15 < 10 ? 2 : 1)}× 廣島`;
  }

  let simRaf = 0;
  let urlTimer = 0;

  function scheduleSimRender() {
    if (simRaf) return;
    simRaf = requestAnimationFrame(() => {
      simRaf = 0;
      renderSim(false);
    });
  }

  function scheduleSaveState() {
    clearTimeout(urlTimer);
    urlTimer = setTimeout(saveState, 300);
  }

  function renderSim(persistUrl = true) {
    const A = sim.a.kt, B = sim.b.kt, rA = {}, rB = {};
    const bm = BURST_MOD[sim.burst];
    FX.forEach(f => { rA[f.k] = f.f(A) * bm[f.k]; rB[f.k] = f.f(B) * bm[f.k]; });
    const vis = FX.filter(f => sim.on[f.k]), use = vis.length ? vis : FX;
    let rmax = Math.max(...use.flatMap(f => [rA[f.k], rB[f.k]]));
    if (sim.ref) rmax = Math.max(rmax, HIRO_P5);
    const top = rmax * 1.08, R = 180, px = (r) => sim.sqrt ? R * Math.sqrt(r / top) : R * r / top;
    let clamped = false;
    ['a', 'b'].forEach(s => FX.forEach(f => {
      const el = document.getElementById(`r-${s}-${f.k}`), r = (s === 'a' ? rA : rB)[f.k], min = f.k === 'fire' ? 2 : 3;
      let v = px(r);
      if (v < min) { v = min; if (sim.on[f.k]) clamped = true; }
      el.setAttribute('r', v);
      el.style.r = v + 'px';
      el.style.display = sim.on[f.k] ? '' : 'none';
    }));
    const ref = document.getElementById('ref-ring');
    ref.setAttribute('r', px(HIRO_P5));
    ref.style.r = px(HIRO_P5) + 'px';
    ref.style.display = sim.ref ? '' : 'none';
    [0.25, 0.5, 0.75, 1].forEach((fr, i) => {
      document.getElementById('ring-l' + (i + 1)).textContent = fmtLen(sim.sqrt ? top * fr * fr : top * fr);
    });
    if (window.update3D) window.update3D(rA, rB, px, top);

    document.getElementById('radar-scale-label').textContent = `MAX ${fmtLen(top)}`;
    document.getElementById('radar-mode-label').textContent = sim.sqrt ? '平方根縮放：圓圈間距不代表等比例距離' : '';
    document.getElementById('radar-note').textContent = clamped ? '※ 過小的圓圈已放大以便辨識' : '';

    const yr = B / A, k = Math.max(yr, 1 / yr), big = yr >= 1 ? 'B' : 'A', sm = yr >= 1 ? 'A' : 'B';
    const q = (key) => Math.max(rB[key] / rA[key], rA[key] / rB[key]);
    document.getElementById('sim-insight').innerHTML = LANG === 'en'
      ? (Math.abs(yr - 1) < 1e-9 ? 'Both warheads have the same yield, so the effect ranges are identical.' : `<b class="text-slate-900">${big}</b> has <b class="text-[#F2A154]">${fmtR(k)}×</b> the yield of <b class="text-slate-900">${sm}</b>, but its 5 psi radius is only <b class="text-[#F2A154]">${fmtR(q('p5'))}×</b> larger (about ${fmtR(q('p5') ** 2)}× the affected area) and its third-degree burn radius about ${fmtR(q('th'))}×. Effects do not grow in proportion to yield.`)
      : (Math.abs(yr - 1) < 1e-9 ? '兩枚彈頭當量相同，效應範圍一致。' : `<b class="text-slate-900">${big}</b> 的當量是 <b class="text-slate-900">${sm}</b> 的 <b class="text-[#F2A154]">${fmtR(k)}</b> 倍，但 5 psi 半徑只有 <b class="text-[#F2A154]">${fmtR(q('p5'))}</b> 倍（受影響面積約 ${fmtR(q('p5') ** 2)} 倍）、三度灼傷半徑約 ${fmtR(q('th'))} 倍。當量變大時，影響範圍不會等比例擴大。`);

    const bn = document.getElementById('burst-note');
    bn.classList.toggle('hidden', sim.burst !== 'gnd');
    bn.textContent = LANG === 'en'
      ? 'Surface burst: blast and thermal radii shrink (factors are rough estimates), but heavy radioactive fallout is produced. The fallout zone is NOT shown and can extend far beyond these circles.'
      : '地爆：衝擊波與熱輻射半徑縮小（係數為概估），但會產生大量放射性落塵；落塵範圍未顯示於圖中，可能遠大於圖示範圍。';

    if (persistUrl) saveState();

    const cell = (r, mx, s) => `<td class="py-2 pr-3 w-[27%]"><div class="text-slate-900 font-bold">${fmtLen(r)}</div><div class="text-[#93A3AF]">${fmtArea(Math.PI * r * r)} km²</div><div class="h-1 mt-1 bg-[#1D2832] rounded"><div class="h-1 rounded" style="width:${Math.max(2, r / mx * 100)}%;background:${SIM_COL[s]}"></div></div></td>`;
    document.getElementById('sim-table').innerHTML = `<thead><tr class="text-left"><th class="pb-1.5 pr-3 text-[#93A3AF]">效應</th><th class="pb-1.5 pr-3" style="color:${SIM_COL.a}">A：${fmtKt(A)}（半徑／面積）</th><th class="pb-1.5" style="color:${SIM_COL.b}">B：${fmtKt(B)}（半徑／面積）</th></tr></thead><tbody>` +
      [...FX].reverse().map(f => {
        const mx = Math.max(rA[f.k], rB[f.k]);
        return `<tr class="border-t border-[#222E38]"><td class="py-2 pr-3"><div class="font-bold text-slate-900">${f.n}</div><div class="text-[#93A3AF] font-sans leading-snug">${f.d}</div></td>${cell(rA[f.k], mx, 'a')}${cell(rB[f.k], mx, 'b')}</tr>`;
      }).join('') + '</tbody>';
  }

  function drawSimToggles() {
    document.getElementById('sim-layers').innerHTML = FX.map(f => `<button type="button" data-fx="${f.k}" aria-pressed="${sim.on[f.k]}" class="px-2.5 py-1 rounded border flex items-center gap-1.5 ${sim.on[f.k] ? 'border-[#3FD8EA] bg-[#3FD8EA]/15 text-slate-900' : 'border-[#2A3743] bg-[#10171D] text-[#93A3AF]'}"><i class="inline-block w-4" style="border-top:2px ${f.da ? (f.da.startsWith('1.5') ? 'dotted' : 'dashed') : 'solid'} currentColor"></i>${f.n}</button>`).join('');
    const t = (id, on, text) => {
      const b = document.getElementById(id);
      b.textContent = text;
      b.setAttribute('aria-pressed', String(on));
      b.className = 'px-2.5 py-1 rounded border ' + (on ? 'border-[#3FD8EA] bg-[#3FD8EA]/15 text-slate-900' : 'border-[#2A3743] bg-[#10171D] text-[#93A3AF]');
    };
    t('sim-ref', sim.ref, '廣島基準圈');
    t('sim-burst', sim.burst === 'gnd', sim.burst === 'gnd' ? '爆高：地爆（地表爆炸）' : '爆高：最佳空爆');
    t('sim-scale', sim.sqrt, '平方根縮放（同時看清小與大當量）');
  }

  function loadIntoSimulator(name, kt, side) {
    CommandAudio.playSfx('load');
    sim[side] = { sel: 'custom', kt, label: `${name} (${fmtKt(kt)})` };
    applySide(side);
    renderSim();
    document.getElementById('simulator-section').scrollIntoView({ behavior: 'smooth' });
  }

  function saveState() {
    try {
      const p = new URLSearchParams(location.search), r = (k) => +k.toPrecision(4);
      p.set('a', r(sim.a.kt)); p.set('b', r(sim.b.kt)); p.set('h', sim.burst);
      const off = FX.filter(f => !sim.on[f.k]).map(f => f.k).join(',');
      off ? p.set('off', off) : p.delete('off');
      sim.ref ? p.delete('ref') : p.set('ref', '0');
      sim.sqrt ? p.set('sq', '1') : p.delete('sq');
      history.replaceState(null, '', location.pathname + '?' + p.toString() + location.hash);
    } catch (e) {}
  }

  function loadState() {
    try {
      const p = new URLSearchParams(location.search), num = (k) => { const v = parseFloat(p.get(k)); return isFinite(v) ? Math.min(1e5, Math.max(0.1, v)) : null; };
      ['a', 'b'].forEach(s => { const v = num(s); if (v) sim[s] = { sel: 'custom', kt: v, label: (LANG === 'en' ? 'Custom ' : '自訂 ') + fmtKt(v) }; });
      if (p.get('h') === 'gnd') sim.burst = 'gnd';
      (p.get('off') || '').split(',').forEach(k => { if (k in sim.on) sim.on[k] = false; });
      if (p.get('ref') === '0') sim.ref = false;
      if (p.get('sq') === '1') sim.sqrt = true;
    } catch (e) {}
  }

  function initSimulator() {
    document.getElementById('sim-card-a').innerHTML = simCard('a', 'TARGET A // 基準彈頭（青）');
    document.getElementById('sim-card-b').innerHTML = simCard('b', 'TARGET B // 對比彈頭（橘）');
    const opts = ['歷史基準', '各國彈頭'].map(g => `<optgroup label="${g}">${SIM_PRESETS.map((p, i) => p.g === g ? `<option value="${i}">${p.label}</option>` : '').join('')}</optgroup>`).join('') + '<option value="custom">自訂當量</option>';
    ['a', 'b'].forEach(s => {
      document.getElementById('sim-select-' + s).innerHTML = opts;
      document.getElementById('rings-' + s).innerHTML = FX.map(f => `<circle id="r-${s}-${f.k}" class="ring" cx="200" cy="200" r="0" fill="${SIM_COL[s]}" fill-opacity="${f.fo}" stroke="${f.k === 'fire' ? '#FFB070' : SIM_COL[s]}" stroke-width="${f.sw}" ${f.da ? `stroke-dasharray="${f.da}"` : ''}/>`).join('');
      document.getElementById('sim-select-' + s).addEventListener('change', (e) => {
        if (e.target.value === 'custom') return;
        CommandAudio.playSfx('click');
        sim[s] = { sel: e.target.value, kt: SIM_PRESETS[+e.target.value].kt, label: '' };
        applySide(s);
        renderSim();
      });
      document.getElementById('sim-slider-' + s).addEventListener('input', (e) => {
        sim[s] = { sel: 'custom', kt: Math.pow(10, -1 + 6 * e.target.value / 1000), label: '自訂當量' };
        applySide(s, true);
        scheduleSimRender();
        scheduleSaveState();
      });
      applySide(s);
    });
    document.getElementById('sim-layers').addEventListener('click', (e) => {
      const b = e.target.closest('[data-fx]');
      if (!b) return;
      CommandAudio.playSfx('click');
      sim.on[b.dataset.fx] = !sim.on[b.dataset.fx];
      drawSimToggles();
      renderSim();
    });
    document.getElementById('sim-ref').addEventListener('click', () => { CommandAudio.playSfx('click'); sim.ref = !sim.ref; drawSimToggles(); renderSim(); });
    document.getElementById('sim-scale').addEventListener('click', () => { CommandAudio.playSfx('click'); sim.sqrt = !sim.sqrt; drawSimToggles(); renderSim(); });
    document.getElementById('sim-burst').addEventListener('click', () => { CommandAudio.playSfx('pulse'); sim.burst = sim.burst === 'air' ? 'gnd' : 'air'; drawSimToggles(); renderSim(); });
    document.getElementById('sim-share').addEventListener('click', async (e) => {
      saveState();
      CommandAudio.playSfx('load');
      const b = e.currentTarget, old = b.textContent, url = location.href;
      try { await navigator.clipboard.writeText(url); } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = url;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e2) {}
        ta.remove();
      }
      b.textContent = LANG === 'en' ? '✓ Link copied' : '✓ 已複製連結';
      setTimeout(() => { b.textContent = old; }, 1800);
    });
    document.getElementById('sim-swap').addEventListener('click', () => { CommandAudio.playSfx('pulse'); [sim.a, sim.b] = [sim.b, sim.a]; applySide('a'); applySide('b'); renderSim(); });
    document.getElementById('sim-reset').addEventListener('click', () => {
      CommandAudio.playSfx('pulse');
      sim.a = { sel: '0', kt: SIM_PRESETS[0].kt, label: '' };
      sim.b = { sel: String(iW88), kt: SIM_PRESETS[iW88].kt, label: '' };
      sim.burst = 'air';
      drawSimToggles();
      applySide('a');
      applySide('b');
      renderSim();
    });
    loadState();
    ['a', 'b'].forEach(applySide);
    drawSimToggles();
    renderSim();
  }

  // ============================================================================
  // 4. Three.js 3D 視覺化模組 (延遲載入 + 可視區域休眠)
  // ============================================================================
  function setup3DSimulator() {
    const box = document.getElementById('sim3d-box');
    const b3 = document.getElementById('tab-3d');
    const b2 = document.getElementById('tab-2d');
    const v3 = document.getElementById('view3d');
    const v2 = document.getElementById('view2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ok = false, loading = false, activeTab = '3d', inView = false;
    let ren, scene, cam, raf = 0, O = { a: {}, b: {} }, lab = [], refRing, refT = 0, refC = 0;
    const view = { az: 0.6, el: 0.85, d: 24, drag: false, x: 0, y: 0 };
    const V0 = { ...view };
    let lastR = null;

    function stopLoop() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }

    function startLoop() {
      if (!ok || activeTab !== '3d' || document.hidden || !inView || raf) return;
      raf = requestAnimationFrame(frame);
    }

    function setTab(t) {
      activeTab = t;
      const is3 = t === '3d' && ok;
      v3.classList.toggle('hidden', !is3);
      v2.classList.toggle('hidden', is3);
      [[b3, t === '3d' && ok], [b2, !is3]].forEach(([b, on]) => {
        b.setAttribute('aria-pressed', String(on));
        b.className = 'px-2.5 py-1 rounded border ' + (on ? 'border-[#3FD8EA] bg-[#3FD8EA]/15 text-slate-900' : 'border-[#2A3743] bg-[#10171D] text-[#93A3AF]');
      });
      stopLoop();
      if (is3) { resize(); startLoop(); }
    }

    function resize() {
      if (!ok) return;
      const w = box.clientWidth, h = box.clientHeight;
      if (!w || !h) return;
      ren.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    }

    function placeCam() {
      const c = Math.cos(view.el);
      cam.position.set(view.d * Math.sin(view.az) * c, view.d * Math.sin(view.el), view.d * Math.cos(view.az) * c);
      cam.lookAt(0, 0, 0);
    }

    function frame() {
      raf = 0;
      if (!ok || activeTab !== '3d' || document.hidden || !inView) return;
      if (!view.drag && !reduce) view.az += 0.0018;
      placeCam();
      const k = reduce ? 1 : 0.14;
      let settled = true;
      ['a', 'b'].forEach(s => FX.forEach(f => {
        const o = O[s][f.k];
        const diff = Math.abs(o.t - o.c);
        if (diff > 1e-4) settled = false;
        o.c += (o.t - o.c) * k;
        o.d.scale.set(o.c, 1, o.c);
        o.e.scale.set(o.c, 1, o.c);
        if (o.h) o.h.scale.set(o.c, o.c, o.c);
      }));
      if (Math.abs(refT - refC) > 1e-4) settled = false;
      refC += (refT - refC) * k;
      refRing.scale.set(refC, 1, refC);
      ren.render(scene, cam);
      if (!reduce || view.drag || !settled) {
        raf = requestAnimationFrame(frame);
      }
    }

    function setLab(i, txt) {
      const entry = lab[i];
      if (!entry || entry.txt === txt) return;
      entry.txt = txt;
      const { c, tx } = entry, g = c.getContext('2d');
      g.clearRect(0, 0, 256, 64);
      g.font = 'bold 28px monospace';
      g.fillStyle = '#93A3AF';
      g.textAlign = 'center';
      g.fillText(txt, 128, 40);
      tx.needsUpdate = true;
    }

    window.update3D = function (rA, rB, px, top) {
      lastR = { rA, rB, px, top };
      if (!ok) return;
      ['a', 'b'].forEach(s => FX.forEach(f => {
        const o = O[s][f.k], r = (s === 'a' ? rA : rB)[f.k], on = sim.on[f.k];
        o.t = Math.max(px(r) / 18, (f.k === 'fire' ? 2 : 3) / 18);
        o.d.visible = o.e.visible = on;
        if (o.h) o.h.visible = on;
      }));
      refT = px(HIRO_P5) / 18;
      refRing.visible = sim.ref;
      [0.25, 0.5, 0.75, 1].forEach((fr, i) => setLab(i, fmtLen(sim.sqrt ? top * fr * fr : top * fr)));
      startLoop();
    };

    function initThreeEngine() {
      if (ok || loading) return;
      loading = true;
      const build = () => {
        try {
          const T = window.THREE;
          if (!T) throw new Error('THREE missing');
          scene = new T.Scene();
          scene.fog = new T.Fog(0x0D1318, 22, 52);
          cam = new T.PerspectiveCamera(40, 1, 0.1, 120);
          ren = new T.WebGLRenderer({ antialias: true, alpha: true });
          ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
          box.appendChild(ren.domElement);
          ren.domElement.style.touchAction = 'none';
          scene.add(new T.GridHelper(28, 28, 0x2A3743, 0x1B252E));
          const pts = [];
          for (let i = 0; i < 96; i++) {
            const a = i / 96 * Math.PI * 2;
            pts.push(new T.Vector3(Math.cos(a), 0, Math.sin(a)));
          }
          const cg = new T.BufferGeometry().setFromPoints(pts);
          const disc = new T.CircleGeometry(1, 96).rotateX(-Math.PI / 2);
          const dome = new T.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2);

          lab = [0.25, 0.5, 0.75, 1].map(fr => {
            const c = document.createElement('canvas'); c.width = 256; c.height = 64;
            const tx = new T.CanvasTexture(c);
            const sp = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthWrite: false }));
            sp.scale.set(2.6, 0.65, 1);
            sp.position.set(10 * fr + 0.2, 0.2, 0.9);
            scene.add(sp);
            const r = new T.LineLoop(cg, new T.LineBasicMaterial({ color: 0x5E7385, transparent: true, opacity: 0.8 }));
            r.scale.set(10 * fr, 1, 10 * fr);
            r.position.y = 0.005;
            scene.add(r);
            return { c, tx, txt: '' };
          });
          refRing = new T.LineLoop(cg, new T.LineBasicMaterial({ color: 0x93A3AF, transparent: true, opacity: 0.7 }));
          refRing.position.y = 0.09;
          scene.add(refRing);

          ['a', 'b'].forEach((s, si) => FX.forEach((f, i) => {
            const col = new T.Color(SIM_COL[s]), y = 0.02 + i * 0.015 + si * 0.007;
            const d = new T.Mesh(disc, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: Math.min(0.6, f.fo * 2), depthWrite: false, side: T.DoubleSide }));
            const e = new T.LineLoop(cg, new T.LineBasicMaterial({ color: f.k === 'fire' ? 0xFFB070 : col, transparent: true, opacity: 0.95 }));
            d.position.y = e.position.y = y;
            d.renderOrder = i;
            scene.add(d, e);
            let h = null;
            if (f.k === 'fire' || f.k === 'p20') {
              h = new T.Mesh(dome, new T.MeshBasicMaterial({ color: f.k === 'fire' ? 0xFF8A2A : col, transparent: true, opacity: f.k === 'fire' ? 0.55 : 0.2, wireframe: f.k === 'p20', depthWrite: false, blending: T.NormalBlending }));
              scene.add(h);
            }
            O[s][f.k] = { d, e, h, c: 0, t: 0 };
          }));
          const gz = new T.Mesh(new T.SphereGeometry(0.09, 12, 12), new T.MeshBasicMaterial({ color: 0xE8EEF1 }));
          gz.position.y = 0.1;
          scene.add(gz);

          const el = ren.domElement;
          el.addEventListener('pointerdown', e => { view.drag = true; view.x = e.clientX; view.y = e.clientY; el.setPointerCapture(e.pointerId); box.style.cursor = 'grabbing'; startLoop(); });
          el.addEventListener('pointermove', e => { if (!view.drag) return; view.az -= (e.clientX - view.x) * 0.006; view.el = Math.min(1.45, Math.max(0.15, view.el + (e.clientY - view.y) * 0.006)); view.x = e.clientX; view.y = e.clientY; });
          const end = () => { view.drag = false; box.style.cursor = ''; };
          el.addEventListener('pointerup', end);
          el.addEventListener('pointercancel', end);
          el.addEventListener('wheel', e => { e.preventDefault(); view.d = Math.min(42, Math.max(10, view.d * (1 + Math.sign(e.deltaY) * 0.08))); startLoop(); }, { passive: false });
          el.addEventListener('dblclick', () => { Object.assign(view, V0); startLoop(); });
          box.addEventListener('keydown', e => {
            const m = { ArrowLeft: () => view.az -= 0.12, ArrowRight: () => view.az += 0.12, ArrowUp: () => view.el = Math.min(1.45, view.el + 0.08), ArrowDown: () => view.el = Math.max(0.15, view.el - 0.08), '+': () => view.d = Math.max(10, view.d - 2), '-': () => view.d = Math.min(42, view.d + 2) }[e.key];
            if (m) { e.preventDefault(); m(); startLoop(); }
          });
          new ResizeObserver(resize).observe(box);
          ok = true;
          if (lastR) window.update3D(lastR.rA, lastR.rB, lastR.px, lastR.top);
          setTab(activeTab);
        } catch (err) {
          ok = false;
          b3.style.display = 'none';
          setTab('2d');
        }
      };

      if (window.THREE) {
        build();
      } else {
        const s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
        s.crossOrigin = 'anonymous';
        s.onload = build;
        s.onerror = () => { ok = false; b3.style.display = 'none'; setTab('2d'); };
        document.head.appendChild(s);
      }
    }

    // 接近模擬器區域才延遲載入 Three.js；離開視窗時自動休眠
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) {
        initThreeEngine();
        startLoop();
      } else {
        stopLoop();
      }
    }, { rootMargin: '450px 0px', threshold: 0.01 }).observe(document.getElementById('simulator-section'));

    document.addEventListener('visibilitychange', () => document.hidden ? stopLoop() : startLoop());
    b3.addEventListener('click', () => { CommandAudio.playSfx('click'); setTab('3d'); });
    b2.addEventListener('click', () => { CommandAudio.playSfx('click'); setTab('2d'); });
  }

  // ============================================================================
  // 5. 雙語翻譯器 (避免在模擬器高頻重繪時造成重複掃描)
  // ============================================================================
  function initTranslator() {
    const lb = document.getElementById('lang-btn');
    lb.textContent = LANG === 'en' ? '中文' : 'EN';
    lb.addEventListener('click', () => {
      const p = new URLSearchParams(location.search);
      p.set('lang', LANG === 'en' ? 'zh' : 'en');
      location.search = p.toString();
    });
    document.documentElement.lang = LANG === 'en' ? 'en' : 'zh-Hant';
    CommandAudio.updateBtn();
    if (LANG !== 'en') return;

    const keys = Object.keys(EN).sort((a, b) => b.length - a.length);
    const re = new RegExp(keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
    const CJK = /[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]/;
    const PUN = [['（', ' ('], ['）', ')'], ['，', ', '], ['；', '; '], ['：', ': '], ['、', ', '], ['。', '. '], ['／', '/'], ['｜', ' | '], ['・', ' · '], ['＝', ' = '], ['＋', ' + '], ['「', '“'], ['」', '”'], ['～', '~'], ['　', ' ']];
    const tr = (t) => {
      if (!CJK.test(t)) return t;
      let o = t.replace(re, m => EN[m]);
      for (const [a, b] of PUN) o = o.split(a).join(b);
      return o.replace(/ {2,}/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')');
    };
    const ATTR = ['aria-label', 'title', 'alt'];
    function walk(n) {
      if (n.nodeType === 3) {
        const v = n.nodeValue, o = tr(v);
        if (o !== v) n.nodeValue = o;
        return;
      }
      if (n.nodeType !== 1 || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
      ATTR.forEach(a => { const v = n.getAttribute(a); if (v) { const o = tr(v); if (o !== v) n.setAttribute(a, o); } });
      n.childNodes.forEach(walk);
    }

    document.title = tr(document.title);
    document.querySelectorAll('meta[content]').forEach(m => { m.content = tr(m.content); });
    walk(document.body);

    let translating = false;
    const obs = new MutationObserver(ms => {
      if (translating) return;
      translating = true;
      try {
        ms.forEach(m => {
          if (m.type === 'characterData') walk(m.target);
          else m.addedNodes.forEach(walk);
        });
      } finally {
        translating = false;
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // ============================================================================
  // 6. 啟動初始化
  // ============================================================================
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.sponsor').forEach(a => { a.href = SPONSOR_AD_URL; });
    document.getElementById('closeAd')?.addEventListener('click', () => document.getElementById('bottomAd')?.remove());
    document.getElementById('ver-chip').textContent = `🔖 ${SITE_VERSION}｜網站更新 ${SITE_UPDATED}`;
    document.getElementById('ver-foot').textContent = `網站版本 ${SITE_VERSION}　｜　網站更新日期：${SITE_UPDATED}　｜　數據基準 SIPRI 2026（2026.01）`;
    document.getElementById('bgm-btn')?.addEventListener('click', () => CommandAudio.toggle());

    // 網站到訪人次統計（線上採公開計數器 API，離線或本機預覽則自動降級為 localStorage 累計）
    (async function initVisitCounter() {
      const el = document.getElementById('visit-count');
      if (!el) return;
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
        } catch (e) { return 1; }
      };
      if (!location.protocol.startsWith('http')) {
        el.textContent = bumpLocal().toLocaleString('en-US');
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
        el.textContent = count.toLocaleString('en-US');
      } catch (e) {
        el.textContent = bumpLocal().toLocaleString('en-US');
      }
    })();

    NUCLEAR_DATA.forEach(c => c.weapons.forEach(w => {
      const m = META.find(x => w.name.startsWith(x[0]));
      if (m) { w.type = m[1]; w.status = m[2]; w.conf = m[3]; }
    }));

    const sumN = (i, ids) => (ids || Object.keys(NUM)).reduce((a, k) => a + NUM[k][i], 0);
    const fmtN = (n) => n.toLocaleString('en-US');
    document.getElementById('hdr-stock').textContent = '~' + fmtN(sumN(0));
    document.getElementById('hdr-total').textContent = '~' + fmtN(sumN(2));

    const T = sumN(2), oth = ['IN', 'PK', 'IL', 'KP'];
    const g = [
      ['RUS', '俄羅斯', ['RU'], '#FF3B30', 'text-white'],
      ['USA', '美國', ['US'], '#00A8FF', 'text-[#050A10]'],
      ['CHN', '中國', ['CN'], '#F59E0B', 'text-[#050A10]'],
      ['FRA', '法國', ['FR'], '#38BDF8', 'text-[#050A10]'],
      ['UK', '英國', ['UK'], '#818CF8', 'text-white'],
      ['OTHERS', '印度/巴基斯坦/以色列/北韓', oth, '#475569', 'text-white']
    ].map(([code, name, ids, col, tc]) => ({ code, name, col, tc, n: sumN(2, ids), p: sumN(2, ids) / T * 100 }));
    document.getElementById('stock-bar').innerHTML = g.map(x => `<div style="width:${x.p}%;background:${x.col}" class="${x.tc} flex items-center justify-center truncate px-0.5" title="${x.name} ~${fmtN(x.n)}">${x.p >= 4 ? x.code + ' ' + x.p.toFixed(1) + '%' : x.code}</div>`).join('');
    document.getElementById('stock-legend').innerHTML = g.map(x => `<span class="flex items-center gap-1.5"><i class="w-2.5 h-2.5 inline-block" style="background:${x.col}"></i>${x.name} (~${fmtN(x.n)}｜${x.p.toFixed(1)}%)</span>`).join('');

    // 事件委派（移除 inline onclick / onerror）
    document.getElementById('country-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-country]');
      if (!btn) return;
      CommandAudio.playSfx('click');
      selectCountry(btn.dataset.country);
    });

    document.getElementById('type-filters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      CommandAudio.playSfx('click');
      currentFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('active', 'border-[#3FD8EA]', 'bg-[#3FD8EA]/20', 'text-slate-900');
        b.classList.add('border-[#2A3743]', 'bg-[#10171D]', 'text-[#93A3AF]');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active', 'border-[#3FD8EA]', 'bg-[#3FD8EA]/20', 'text-slate-900');
      btn.classList.remove('border-[#2A3743]', 'bg-[#10171D]', 'text-[#93A3AF]');
      btn.setAttribute('aria-pressed', 'true');
      const data = NUCLEAR_DATA.find(c => c.id === currentCountryId);
      if (data) renderWeaponsGrid(data);
    });

    document.getElementById('weapons-grid').addEventListener('click', (e) => {
      const b = e.target.closest('[data-load]');
      if (!b) return;
      loadIntoSimulator(b.dataset.name, parseFloat(b.dataset.kt), b.dataset.load);
    });

    document.getElementById('weapons-grid').addEventListener('error', (e) => {
      const img = e.target;
      if (img && img.tagName === 'IMG') {
        img.style.display = 'none';
        if (img.nextElementSibling) img.nextElementSibling.style.display = 'flex';
      }
    }, true);

    renderCountrySelector();
    const hashId = location.hash.slice(1);
    selectCountry(NUCLEAR_DATA.some(c => c.id === hashId) ? hashId : 'RU');
    initSimulator();
    setup3DSimulator();
    initTranslator();

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
})();
