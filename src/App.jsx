import { useCallback, useEffect, useRef, useState } from 'react';
import { FX, NUCLEAR_DATA, SIM_PRESETS } from './data/nuclearData.js';
import { CommandAudio } from './utils/audio.js';
import { detectInitialLang, translateText } from './utils/i18n.js';
import {
  getAudioTrackForPage,
  parseRouteFromLocation,
  pushRoute,
} from './utils/router.js';
import { NavShell } from './components/NavShell.jsx';
import { AudioMiniPlayer } from './components/AudioMiniPlayer.jsx';
import { LandingPage } from './pages/LandingPage.jsx';
import { CommandDashboard } from './pages/CommandDashboard.jsx';
import { GlobalOverviewPage } from './pages/GlobalOverviewPage.jsx';
import { NuclearStatesPage } from './pages/NuclearStatesPage.jsx';
import { DeliverySystemsPage } from './pages/DeliverySystemsPage.jsx';
import { ArsenalDatabasePage } from './pages/ArsenalDatabasePage.jsx';
import { SimulatorPage } from './pages/SimulatorPage.jsx';
import { MethodologyPage } from './pages/MethodologyPage.jsx';
import { fmtKt } from './components/Simulator/YieldSimulator.jsx';

const BASE_TITLE = 'GLOBAL NUCLEAR STRATEGIC ATLAS｜九個擁核國家庫存、載具與當量對比（SIPRI 2026）';

function getInitialSimState(lang) {
  const iW88 = SIM_PRESETS.findIndex((p) => p.label.includes('W88'));
  const base = {
    a: { sel: '0', kt: SIM_PRESETS[0].kt, label: '' },
    b: { sel: String(iW88), kt: SIM_PRESETS[iW88].kt, label: '' },
    on: { p1: true, th: true, p5: true, p20: true, fire: true },
    sqrt: false,
    ref: true,
    burst: 'air',
  };
  try {
    const p = new URLSearchParams(window.location.search);
    const num = (k) => {
      const v = parseFloat(p.get(k));
      return Number.isFinite(v) ? Math.min(1e5, Math.max(0.1, v)) : null;
    };
    ['a', 'b'].forEach((s) => {
      const v = num(s);
      if (v) {
        base[s] = {
          sel: 'custom',
          kt: v,
          label: (lang === 'en' ? 'Custom ' : '自訂 ') + fmtKt(v),
        };
      }
    });
    if (p.get('h') === 'gnd') base.burst = 'gnd';
    (p.get('off') || '').split(',').forEach((k) => {
      if (k in base.on) base.on[k] = false;
    });
    if (p.get('ref') === '0') base.ref = false;
    if (p.get('sq') === '1') base.sqrt = true;
  } catch (e) {
    // ignore
  }
  return base;
}

export default function App() {
  const [lang, setLang] = useState(detectInitialLang);
  const [route, setRoute] = useState(parseRouteFromLocation);
  const [sim, setSim] = useState(() => getInitialSimState(lang));
  const [audioState, setAudioState] = useState(() => CommandAudio.getState());
  const urlTimerRef = useRef(0);

  useEffect(() => {
    return CommandAudio.subscribe(setAudioState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';
    document.title = translateText(BASE_TITLE, lang);
  }, [lang]);

  // Sync Audio Identity context track with current page
  useEffect(() => {
    CommandAudio.setContextTrack(getAudioTrackForPage(route.page));
  }, [route.page]);

  // Browser Back/Forward (popstate & hashchange)
  useEffect(() => {
    const syncFromLocation = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const writeSimToUrl = useCallback((simState, activeRoute) => {
    try {
      const p = new URLSearchParams(window.location.search);
      const r = (k) => +k.toPrecision(4);
      p.set('a', r(simState.a.kt));
      p.set('b', r(simState.b.kt));
      p.set('h', simState.burst);
      const off = FX.filter((f) => !simState.on[f.k]).map((f) => f.k).join(',');
      if (off) p.set('off', off);
      else p.delete('off');
      if (simState.ref) p.delete('ref');
      else p.set('ref', '0');
      if (simState.sqrt) p.set('sq', '1');
      else p.delete('sq');
      if (activeRoute.page && activeRoute.page !== 'landing') {
        p.set('page', activeRoute.page);
      }
      window.history.replaceState(
        null,
        '',
        window.location.pathname + '?' + p.toString() + window.location.hash
      );
    } catch (e) {
      // ignore
    }
  }, []);

  // Debounce simulator URL sync when on simulator page
  useEffect(() => {
    if (route.page !== 'simulator') return;
    clearTimeout(urlTimerRef.current);
    urlTimerRef.current = setTimeout(() => writeSimToUrl(sim, route), 280);
    return () => clearTimeout(urlTimerRef.current);
  }, [sim, route, writeSimToUrl]);

  const handleNavigate = useCallback((page, extra = {}) => {
    CommandAudio.playSfx('click');
    setRoute((prev) => {
      const next = {
        page,
        countryId: extra.countryId || prev.countryId,
        deliverySub: extra.deliverySub || prev.deliverySub,
      };
      pushRoute(next, false);
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectCountry = useCallback((id) => {
    if (!NUCLEAR_DATA.some((c) => c.id === id)) return;
    CommandAudio.playSfx('click');
    setRoute((prev) => {
      const next = { ...prev, countryId: id };
      pushRoute(next, true);
      return next;
    });
  }, []);

  const handleChangeDeliverySub = useCallback((sub) => {
    setRoute((prev) => {
      const next = { ...prev, deliverySub: sub };
      pushRoute(next, true);
      return next;
    });
  }, []);

  const handleToggleLang = useCallback(() => {
    CommandAudio.playSfx('click');
    setLang((prev) => {
      const next = prev === 'en' ? 'zh' : 'en';
      try {
        localStorage.setItem('lang', next);
        const p = new URLSearchParams(window.location.search);
        p.set('lang', next);
        const qs = p.toString();
        window.history.replaceState(
          null,
          '',
          window.location.pathname + (qs ? '?' + qs : '') + window.location.hash
        );
      } catch (e) {
        // ignore
      }
      return next;
    });
  }, []);

  const handleToggleBgm = useCallback(() => {
    CommandAudio.toggle();
  }, []);

  const handleLoadIntoSimulator = useCallback((name, kt, side) => {
    CommandAudio.playSfx('load');
    setSim((prev) => ({
      ...prev,
      [side]: { sel: 'custom', kt, label: `${name} (${fmtKt(kt)})` },
    }));
  }, []);

  const handleShareCopy = useCallback(async () => {
    writeSimToUrl(sim, route);
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch (err) {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e2) {
        // ignore
      }
      ta.remove();
    }
  }, [sim, route, writeSimToUrl]);

  const renderPage = () => {
    switch (route.page) {
      case 'dashboard':
        return <CommandDashboard onNavigate={handleNavigate} lang={lang} />;
      case 'overview':
        return (
          <GlobalOverviewPage
            selectedCountry={route.countryId}
            onSelectCountry={handleSelectCountry}
            onNavigate={handleNavigate}
            lang={lang}
          />
        );
      case 'states':
        return (
          <NuclearStatesPage
            selectedCountry={route.countryId}
            onSelectCountry={handleSelectCountry}
            onNavigate={handleNavigate}
            onLoadIntoSimulator={handleLoadIntoSimulator}
            lang={lang}
          />
        );
      case 'delivery':
        return (
          <DeliverySystemsPage
            deliverySub={route.deliverySub}
            onChangeSub={handleChangeDeliverySub}
            onLoadIntoSimulator={handleLoadIntoSimulator}
            onNavigate={handleNavigate}
            lang={lang}
          />
        );
      case 'arsenal':
        return (
          <ArsenalDatabasePage
            onLoadIntoSimulator={handleLoadIntoSimulator}
            onNavigate={handleNavigate}
            lang={lang}
          />
        );
      case 'simulator':
        return (
          <SimulatorPage
            sim={sim}
            setSim={setSim}
            lang={lang}
            onShareCopy={handleShareCopy}
          />
        );
      case 'methodology':
        return <MethodologyPage lang={lang} />;
      default:
        return <CommandDashboard onNavigate={handleNavigate} lang={lang} />;
    }
  };

  return (
    <>
      {route.page === 'landing' ? (
        <LandingPage
          selectedCountry={route.countryId}
          onSelectCountry={handleSelectCountry}
          onEnterAtlas={() => handleNavigate('dashboard')}
          onJumpSimulator={() => handleNavigate('simulator')}
          lang={lang}
          onToggleLang={handleToggleLang}
          bgmPlaying={audioState.playing}
          onToggleBgm={handleToggleBgm}
        />
      ) : (
        <NavShell
          currentPage={route.page}
          onNavigate={handleNavigate}
          lang={lang}
          onToggleLang={handleToggleLang}
          bgmPlaying={audioState.playing}
          onToggleBgm={handleToggleBgm}
        >
          {renderPage()}
        </NavShell>
      )}

      <AudioMiniPlayer audioState={audioState} lang={lang} />
    </>
  );
}
