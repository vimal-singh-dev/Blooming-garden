import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Footprints,
  Heart,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  GARDEN_CHAPTERS,
  PORTRAIT_PHOTOS,
  SORRY_MESSAGE,
  SORRY_RECIPIENT_NAME,
  TOTAL_DURATION_SECONDS,
  getActiveChapter,
} from '../scene/constants';

interface GardenOverlayProps {
  timelineT: number;
  isPlaying: boolean;
  mode: 'cinema' | 'walk' | 'orbit';
  activePortrait: number;
  autoCycle: boolean;
  isAudioOn: boolean;
  controlsOpen: boolean;
  noteOpen: boolean;
  onTogglePlay: () => void;
  onSeek: (t: number) => void;
  onReplay: () => void;
  onSelectPortrait: (index: number) => void;
  onPrevPortrait: () => void;
  onNextPortrait: () => void;
  onToggleAutoCycle: () => void;
  onStartWalk: () => void;
  onToggleMode: () => void;
  onToggleAudio: () => void;
  onTriggerRipple: () => void;
  onToggleControls: () => void;
  onToggleNote: () => void;
}

function formatTime(t: number): string {
  const secs = Math.round(t * TOTAL_DURATION_SECONDS);
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function GardenOverlay({
  timelineT,
  isPlaying,
  mode,
  activePortrait,
  autoCycle,
  isAudioOn,
  controlsOpen,
  noteOpen,
  onTogglePlay,
  onSeek,
  onReplay,
  onSelectPortrait,
  onPrevPortrait,
  onNextPortrait,
  onToggleAutoCycle,
  onStartWalk,
  onToggleMode,
  onToggleAudio,
  onTriggerRipple,
  onToggleControls,
  onToggleNote,
}: GardenOverlayProps) {
  const chapter = getActiveChapter(timelineT);
  const isWalking = mode === 'walk';
  const isFinale = !isWalking && chapter.id === 'palak';
  const currentPhoto = PORTRAIT_PHOTOS[activePortrait] ?? PORTRAIT_PHOTOS[0];

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between">
      {/* Top Bar: Palak Wordmark + Note & Music Buttons */}
      <header className="flex items-start justify-between px-6 pt-5 sm:px-8 sm:pt-6">
        <div className="pointer-events-auto">
          <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-wide text-[#fff7f0] leading-none">
            {SORRY_RECIPIENT_NAME}
          </h1>
          <p className="mt-1 text-xs tracking-wide text-[#e8d5cc]/75 whitespace-nowrap">
            A garden of butterflies
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleNote}
            aria-expanded={noteOpen}
            className={`pointer-events-auto inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70 whitespace-nowrap shrink-0 ${
              noteOpen
                ? 'border-[#fde2c4]/45 bg-[#fde2c4]/18 text-[#fff1e2]'
                : 'border-white/15 bg-[#0c0a18]/82 text-[#f8efe8] hover:bg-[#1a152e]/92'
            }`}
          >
            <Heart className="h-3.5 w-3.5 text-[#f7a6c2]" />
            <span>{noteOpen ? 'Close note' : 'Read note'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={isAudioOn ? 'Mute music' : 'Play music'}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0c0a18]/82 px-3.5 py-2 text-xs font-medium text-[#f8efe8] transition-colors duration-150 hover:bg-[#1a152e]/92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70 whitespace-nowrap shrink-0"
          >
            {isAudioOn ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#fde2c4]" />
                <span>Sound on</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#d4c4be]/80" />
                <span>Play music</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Optional Heartfelt Sorry Note Card (never blocks Palak's portrait when closed) */}
      {noteOpen && (
        <div className="pointer-events-auto fixed inset-x-4 top-20 z-20 mx-auto max-w-lg rounded-2xl border border-[#fde2c4]/28 bg-[#0e0a1d]/92 px-6 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.68)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display italic text-2xl font-medium text-[#ffe9d1]">
                Dear {SORRY_RECIPIENT_NAME},
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleNote}
              aria-label="Close note"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/12 bg-white/5 text-[#e6d6ce] transition-colors hover:bg-white/12"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-3 font-display text-[19px] sm:text-[21px] leading-relaxed text-[#fff5ee] tracking-[0.01em]">
            {SORRY_MESSAGE}
          </p>
          <p className="mt-3 text-right font-display italic text-base text-[#f7c8a8]/90">
            With all my heart
          </p>
        </div>
      )}

      {/* Bottom Area: Heartfelt Apology Message / Poetic Caption + Collapsible Control Dock */}
      <div className="flex flex-col items-center px-4 pb-4 sm:pb-5">
        <div
          className="pointer-events-none mb-2.5 max-w-2xl text-center px-5 py-2 rounded-xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(6, 5, 16, 0.72) 0%, rgba(6, 5, 16, 0.0) 80%)',
          }}
        >
          {isFinale ? (
            <>
              <p className="font-display italic text-[17px] sm:text-[20px] font-medium leading-snug text-[#fff6ef] [text-shadow:0_2px_16px_rgba(0,0,0,0.92)]">
                &ldquo;{SORRY_MESSAGE}&rdquo;
              </p>
              <p className="mt-1 font-display text-sm sm:text-base font-medium tracking-[0.14em] text-[#fde2c4] [text-shadow:0_2px_14px_rgba(253,212,168,0.45)]">
                For {SORRY_RECIPIENT_NAME} · {currentPhoto.label}
              </p>
            </>
          ) : isWalking ? (
            <>
              <p className="font-display italic text-[22px] sm:text-[26px] font-medium tracking-[0.015em] text-[#fff8f2] leading-tight [text-shadow:0_2px_18px_rgba(0,0,0,0.85)]">
                Walking softly inside {SORRY_RECIPIENT_NAME}&apos;s garden.
              </p>
              <p className="mt-0.5 text-xs sm:text-[13px] tracking-wide text-[#f0dfd6]/85 [text-shadow:0_1px_12px_rgba(0,0,0,0.85)]">
                Drag anywhere to look around · Click any flower to send a breeze
              </p>
            </>
          ) : (
            <>
              <p className="font-display italic text-[22px] sm:text-[26px] font-medium tracking-[0.015em] text-[#fff8f2] leading-tight [text-shadow:0_2px_18px_rgba(0,0,0,0.85)]">
                {chapter.caption}
              </p>
              <p className="mt-0.5 text-xs sm:text-[13px] tracking-wide text-[#f0dfd6]/85 [text-shadow:0_1px_12px_rgba(0,0,0,0.85)]">
                {chapter.subcaption}
              </p>
            </>
          )}
        </div>

        {/* Collapse / Expand toggle button */}
        <button
          type="button"
          onClick={onToggleControls}
          aria-expanded={controlsOpen}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/15 bg-[#0c0a18]/86 px-3.5 py-1 text-[11px] font-medium tracking-wide text-[#e8d9d2] transition-colors duration-150 hover:bg-[#1a152e]/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70 whitespace-nowrap"
        >
          {controlsOpen ? (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              <span>Hide controls</span>
            </>
          ) : (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              <span>Show controls</span>
            </>
          )}
        </button>

        {/* Unified Collapsible Bottom Dock */}
        <div
          className={`pointer-events-auto w-full max-w-[940px] overflow-hidden rounded-2xl border border-white/14 bg-[#0c0a18]/86 px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.55)] transition-all duration-200 ${
            controlsOpen
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-6 opacity-0 h-0 py-0 border-transparent'
          }`}
        >
          {/* Row 1: Playback + Timeline scrubber */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fde2c4] text-[#140e1f] transition-colors duration-150 hover:bg-[#ffe9cf] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={onReplay}
              aria-label="Replay journey"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/14 bg-white/5 text-[#f3e6de] transition-colors duration-150 hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <div className="flex flex-1 items-center gap-2.5 min-w-0">
              <span className="text-[11px] font-medium tabular-nums text-[#e6d6ce]/85 whitespace-nowrap shrink-0">
                {formatTime(timelineT)}
              </span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.002}
                value={timelineT}
                onChange={(e) => onSeek(Number(e.target.value))}
                aria-label="Journey timeline"
                className="garden-scrubber w-full min-w-0"
              />
              <span className="text-[11px] font-medium tabular-nums text-[#c4b4ae]/70 whitespace-nowrap shrink-0">
                {formatTime(1)}
              </span>
            </div>
          </div>

          {/* Row 2: Chapters + Five-Photo Switcher + Actions */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-2.5">
            <div className="flex items-center gap-1 overflow-x-auto">
              {GARDEN_CHAPTERS.map((ch) => {
                const active = chapter.id === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onSeek(ch.targetT)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70 ${
                      active
                        ? 'bg-[#fde2c4]/18 text-[#ffe9cf] border border-[#fde2c4]/35'
                        : 'text-[#d8c8c0]/80 border border-transparent hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    {ch.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onPrevPortrait}
                aria-label="Previous portrait"
                className="inline-flex h-8 w-7 items-center justify-center rounded-md border border-white/10 bg-white/5 text-[#e8d9d2] transition-colors hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center gap-1">
                {PORTRAIT_PHOTOS.map((photo, idx) => {
                  const selected = idx === activePortrait;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => onSelectPortrait(idx)}
                      aria-label={`View portrait ${photo.label}`}
                      title={photo.label}
                      className={`relative h-9 w-8 overflow-hidden rounded-md border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/80 ${
                        selected
                          ? 'border-[#fde2c4] scale-105 shadow-[0_0_10px_rgba(253,212,168,0.45)]'
                          : 'border-white/18 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.url}
                        alt={`${SORRY_RECIPIENT_NAME} ${photo.label}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onNextPortrait}
                aria-label="Next portrait"
                className="inline-flex h-8 w-7 items-center justify-center rounded-md border border-white/10 bg-white/5 text-[#e8d9d2] transition-colors hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={onToggleAutoCycle}
                aria-pressed={autoCycle}
                title="Cycle through all five portraits automatically"
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70 ${
                  autoCycle
                    ? 'border-[#fde2c4]/40 bg-[#fde2c4]/16 text-[#ffe9cf]'
                    : 'border-white/12 bg-white/5 text-[#d8c8c0]/80 hover:bg-white/12'
                }`}
              >
                <Repeat className="h-3 w-3" />
                <span>Cycle</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onStartWalk}
                aria-pressed={isWalking}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70 ${
                  isWalking
                    ? 'border-[#fde2c4]/45 bg-[#fde2c4]/20 text-[#ffe9cf]'
                    : 'border-white/12 bg-white/5 text-[#f5e8e0] hover:bg-white/12'
                }`}
              >
                <Footprints className="h-3.5 w-3.5 text-[#f9c993]" />
                <span>Walk inside</span>
              </button>

              <button
                type="button"
                onClick={onTriggerRipple}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-[#f5e8e0] transition-colors duration-150 hover:bg-white/12 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#f9c993]" />
                <span>Ripple</span>
              </button>

              <button
                type="button"
                onClick={onToggleMode}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70 ${
                  mode === 'orbit'
                    ? 'border-[#fde2c4]/40 bg-[#fde2c4]/18 text-[#ffe9cf]'
                    : 'border-white/12 bg-white/5 text-[#f5e8e0] hover:bg-white/12'
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{mode === 'orbit' ? 'Free orbit' : 'Auto tour'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
