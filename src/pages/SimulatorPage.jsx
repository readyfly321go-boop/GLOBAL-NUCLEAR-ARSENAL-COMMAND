import { YieldSimulator } from '../components/Simulator/YieldSimulator.jsx';

export function SimulatorPage({ sim, setSim, lang, onShareCopy }) {
  const isEn = lang === 'en';

  return (
    <div className="page-container page-fade simulator-workspace">
      <header className="page-hero-header">
        <div>
          <span className="dash-eyebrow">PAGE 05 // IMMERSIVE SCIENTIFIC SIMULATOR</span>
          <h1>{isEn ? 'NUCLEAR EFFECTS SIMULATOR' : '核爆效應模擬器'}</h1>
          <p className="page-sub-en">
            Interactive yield comparison and physical blast-radius scientific modeling
          </p>
        </div>
      </header>

      <YieldSimulator
        sim={sim}
        setSim={setSim}
        lang={lang}
        onShareCopy={onShareCopy}
      />
    </div>
  );
}
