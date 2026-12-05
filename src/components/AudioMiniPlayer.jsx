import { useState } from 'react';
import { AUDIO_TRACKS, CommandAudio } from '../utils/audio.js';

export function AudioMiniPlayer({ audioState, lang }) {
  const [expanded, setExpanded] = useState(false);
  const { playing, pendingResume, volume, autoMode, activeTrackId } = audioState;
  const activeTrack = AUDIO_TRACKS.find((t) => t.id === activeTrackId) || AUDIO_TRACKS[0];
  const isEn = lang === 'en';
  const volPct = Math.round(volume * 100);

  return (
    <div className={`mini-player ${expanded ? 'expanded' : ''} ${playing ? 'is-playing' : ''}`}>
      {expanded && (
        <div className="mini-drawer" role="region" aria-label={isEn ? 'Audio Identity Selector' : '音樂識別系統選單'}>
          <div className="mini-drawer-head">
            <span className="mini-drawer-title">AUDIO IDENTITY</span>
            <button
              type="button"
              className={`mini-auto-btn ${autoMode ? 'active' : ''}`}
              onClick={() => CommandAudio.setAutoMode(!autoMode)}
            >
              {autoMode
                ? isEn
                  ? '● AUTO CONTEXT'
                  : '● 情境自動切換'
                : isEn
                  ? '○ MANUAL'
                  : '○ 手動鎖定'}
            </button>
          </div>

          <div className="mini-track-list">
            {AUDIO_TRACKS.map((tr) => {
              const isActive = tr.id === activeTrackId;
              return (
                <button
                  key={tr.id}
                  type="button"
                  className={`mini-track-item ${isActive ? 'active' : ''}`}
                  onClick={() => CommandAudio.selectTrackManual(tr.id)}
                >
                  <div className="mini-track-top">
                    <span className="mini-track-num">{tr.num}</span>
                    <span className="mini-track-name">{tr.title}</span>
                  </div>
                  <div className="mini-track-desc">{isEn ? tr.descEn : tr.descZh}</div>
                </button>
              );
            })}
          </div>

          <div className="mini-vol-row">
            <span className="mini-vol-label">{isEn ? 'VOL' : '音量'}</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              aria-label={isEn ? 'Background music volume' : '背景音樂音量'}
              onChange={(e) => CommandAudio.setVolume(e.target.value)}
            />
            <span className="mini-vol-pct">{volPct}%</span>
          </div>
        </div>
      )}

      <div className="mini-bar">
        <button
          type="button"
          className={`mini-play-btn ${playing ? 'active' : ''}`}
          aria-pressed={playing}
          aria-label={
            playing
              ? isEn
                ? 'Mute background audio'
                : '靜音背景音樂'
              : isEn
                ? 'Play tactical audio'
                : '開啟戰術背景音樂'
          }
          onClick={() => CommandAudio.toggle()}
        >
          <span className={`eq-bars ${playing ? 'animate' : ''}`} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>

        <button
          type="button"
          className="mini-info-btn"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
        >
          <span className="mini-info-track">
            {activeTrack.num}｜{activeTrack.title}
          </span>
          <span className="mini-info-sub">
            {playing
              ? autoMode
                ? isEn
                  ? `AUTO · ${volPct}%`
                  : `情境連動 · ${volPct}%`
                : isEn
                  ? `LOCKED · ${volPct}%`
                  : `手動 · ${volPct}%`
              : pendingResume
                ? isEn
                  ? 'CLICK TO RESUME'
                  : '點擊恢復播放'
                : isEn
                  ? 'MUTED · CLICK ▶'
                  : '預設靜音 · 點擊開啟'}
          </span>
        </button>

        <button
          type="button"
          className="mini-expand-btn"
          aria-label={expanded ? 'Collapse audio panel' : 'Expand audio panel'}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? '▾' : '▴'}
        </button>
      </div>
    </div>
  );
}
