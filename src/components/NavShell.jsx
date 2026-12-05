import { useState } from 'react';
import { PAGES } from '../utils/router.js';
import { SITE_VERSION } from '../data/nuclearData.js';

function NavIcon({ id }) {
  switch (id) {
    case 'dashboard':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case 'overview':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case 'states':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 21V4m0 1h11l-2 4 2 4H4" />
        </svg>
      );
    case 'delivery':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 2l3 7v6l-3 5-3-5V9l3-7z" />
          <path d="M9 14l-4 3v-3l4-3M15 14l4 3v-3l-4-3" />
        </svg>
      );
    case 'arsenal':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
          <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      );
    case 'simulator':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'methodology':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
          <path d="M14 3v6h6M8 13h8M8 17h6" />
        </svg>
      );
    default:
      return null;
  }
}

export function NavShell({
  currentPage,
  onNavigate,
  lang,
  onToggleLang,
  bgmPlaying,
  onToggleBgm,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isEn = lang === 'en';

  const go = (pageId) => {
    setMobileMenuOpen(false);
    onNavigate(pageId);
  };

  return (
    <div className="platform-shell">
      {/* Desktop Fixed Left Sidebar */}
      <aside className="side-nav" aria-label={isEn ? 'Primary navigation' : '主導覽列'}>
        <div className="side-nav-brand">
          <button
            type="button"
            className="side-brand-btn"
            onClick={() => go('landing')}
            title="GLOBAL NUCLEAR STRATEGIC ATLAS"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="brand-emblem" aria-hidden="true">
              <circle cx="12" cy="12" r="2.2" />
              <path
                d="M12 2a10 10 0 0 1 8.66 5l-4.33 2.5A5 5 0 0 0 12 7V2zm0 20a10 10 0 0 1-8.66-5l4.33-2.5A5 5 0 0 0 12 17v5zm8.66-15A10 10 0 0 1 22 12h-5a5 5 0 0 0-.67-2.5l4.33-2.5zM3.34 17A10 10 0 0 1 2 12h5a5 5 0 0 0 .67 2.5L3.34 17z"
                opacity="0.88"
              />
            </svg>
            <div className="side-brand-text">
              <span className="side-brand-title">STRATEGIC ATLAS</span>
              <span className="side-brand-sub">SIPRI 2026 // {SITE_VERSION}</span>
            </div>
          </button>
        </div>

        <nav className="side-nav-links">
          <button
            type="button"
            className={`nav-link-btn nav-dash-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
            aria-current={currentPage === 'dashboard' ? 'page' : undefined}
            onClick={() => go('dashboard')}
          >
            <span className="nav-icon">
              <NavIcon id="dashboard" />
            </span>
            <span className="nav-labels">
              <span className="nav-en">COMMAND DASHBOARD</span>
              <span className="nav-zh">{isEn ? 'Control Hub' : '戰略主控台'}</span>
            </span>
          </button>

          <div className="nav-divider" />

          {PAGES.map((p) => {
            const active = currentPage === p.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`nav-link-btn ${active ? 'active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => go(p.id)}
              >
                <span className="nav-icon">
                  <NavIcon id={p.id} />
                </span>
                <span className="nav-labels">
                  <span className="nav-en">{p.title}</span>
                  <span className="nav-zh">{isEn ? p.labelEn : p.labelZh}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="side-nav-foot">
          <button
            type="button"
            className={`ctrl-btn ${bgmPlaying ? 'active' : ''}`}
            aria-pressed={bgmPlaying}
            onClick={onToggleBgm}
          >
            {bgmPlaying ? (isEn ? '🔊 BGM ON' : '🔊 戰術音樂') : isEn ? '🔇 BGM OFF' : '🔇 音樂關'}
          </button>
          <button type="button" className="ctrl-btn lang-btn" onClick={onToggleLang}>
            {isEn ? '中文' : 'EN'}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="platform-content-wrap">
        {/* Compact Top Status Bar */}
        <header className="platform-topbar">
          <div className="platform-topbar-left">
            <button
              type="button"
              className="mobile-brand-btn"
              onClick={() => go('dashboard')}
            >
              <span className="cyan">●</span> GLOBAL NUCLEAR STRATEGIC ATLAS
            </button>
            <span className="chip hide-sm">SIPRI Yearbook 2026 // 2026.01</span>
          </div>

          <div className="platform-topbar-right">
            <button
              type="button"
              className="ctrl-btn return-dash-btn"
              onClick={() => go('dashboard')}
            >
              ⊞ {isEn ? 'Dashboard' : '主控台'}
            </button>
            <button
              type="button"
              className={`ctrl-btn mobile-only-ctrl ${bgmPlaying ? 'active' : ''}`}
              aria-pressed={bgmPlaying}
              aria-label={isEn ? 'Toggle background audio' : '切換背景音樂'}
              onClick={onToggleBgm}
            >
              {bgmPlaying ? '🔊' : '🔇'}
            </button>
            <button
              type="button"
              className="ctrl-btn lang-btn mobile-only-ctrl"
              onClick={onToggleLang}
            >
              {isEn ? '中文' : 'EN'}
            </button>
          </div>
        </header>

        <main className="platform-main">{children}</main>
      </div>

      {/* Mobile Bottom Navigation + Expandable Module Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}>
          <div
            className="mobile-drawer"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={isEn ? 'Module navigation' : '模組導覽選單'}
          >
            <div className="mobile-drawer-head">
              <span>STRATEGIC MODULES</span>
              <button type="button" onClick={() => setMobileMenuOpen(false)}>
                ✕
              </button>
            </div>
            <button
              type="button"
              className={`mobile-drawer-item ${currentPage === 'dashboard' ? 'active' : ''}`}
              onClick={() => go('dashboard')}
            >
              <span className="nav-icon">
                <NavIcon id="dashboard" />
              </span>
              <span>COMMAND DASHBOARD · {isEn ? 'Control Hub' : '戰略主控台'}</span>
            </button>
            {PAGES.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`mobile-drawer-item ${currentPage === p.id ? 'active' : ''}`}
                onClick={() => go(p.id)}
              >
                <span className="nav-icon">
                  <NavIcon id={p.id} />
                </span>
                <span>
                  {p.num} · {p.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <nav className="mobile-bottom-nav" aria-label={isEn ? 'Mobile navigation' : '手機導覽列'}>
        <button
          type="button"
          className={`mob-nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => go('dashboard')}
        >
          <span className="mob-nav-ic">
            <NavIcon id="dashboard" />
          </span>
          <span>{isEn ? 'Hub' : '主控台'}</span>
        </button>
        <button
          type="button"
          className={`mob-nav-btn ${currentPage === 'overview' ? 'active' : ''}`}
          onClick={() => go('overview')}
        >
          <span className="mob-nav-ic">
            <NavIcon id="overview" />
          </span>
          <span>{isEn ? 'Globe' : '總覽'}</span>
        </button>
        <button
          type="button"
          className={`mob-nav-btn ${currentPage === 'states' ? 'active' : ''}`}
          onClick={() => go('states')}
        >
          <span className="mob-nav-ic">
            <NavIcon id="states" />
          </span>
          <span>{isEn ? 'States' : '國家'}</span>
        </button>
        <button
          type="button"
          className={`mob-nav-btn ${currentPage === 'simulator' ? 'active' : ''}`}
          onClick={() => go('simulator')}
        >
          <span className="mob-nav-ic">
            <NavIcon id="simulator" />
          </span>
          <span>{isEn ? 'Sim' : '模擬'}</span>
        </button>
        <button
          type="button"
          className={`mob-nav-btn ${mobileMenuOpen ? 'active' : ''}`}
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          <span className="mob-nav-ic">☰</span>
          <span>{isEn ? 'More' : '全部'}</span>
        </button>
      </nav>
    </div>
  );
}
