import { Heart, Languages, RotateCcw, Sparkles, X } from 'lucide-react';
import {
  PORTRAIT_PHOTOS,
  SORRY_PARAGRAPHS,
  SORRY_RECIPIENT_NAME,
  getActiveChapter,
} from '../scene/constants';

interface GardenOverlayProps {
  timelineT: number;
  mode: 'cinema' | 'walk' | 'orbit';
  activePortrait: number;
  noteOpen: boolean;
  forgiven: boolean;
  onReplay: () => void;
  onToggleNote: () => void;
  onAcceptApology: () => void;
  onSelectPortrait: (index: number) => void;
  onBackToPortrait: () => void;
}

export function GardenOverlay({
  timelineT,
  mode,
  activePortrait,
  noteOpen,
  forgiven,
  onReplay,
  onToggleNote,
  onAcceptApology,
  onSelectPortrait,
  onBackToPortrait,
}: GardenOverlayProps) {
  const chapter = getActiveChapter(timelineT);
  const isWalking = mode === 'walk';
  const isFinale = !isWalking && chapter.id === 'palak';
  const currentPhoto = PORTRAIT_PHOTOS[activePortrait] ?? PORTRAIT_PHOTOS[0];

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between">
      {/* Top Bar: Palak Wordmark + Read my apology, 56 Languages & Replay */}
      <header
        className={`flex items-start justify-between px-5 pt-5 sm:px-8 sm:pt-6 transition-opacity duration-300 ${
          noteOpen ? 'opacity-25' : 'opacity-100'
        }`}
      >
        <div className="pointer-events-auto">
          <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-wide text-[#fff7f0] leading-none">
            {SORRY_RECIPIENT_NAME}
          </h1>
          <p className="mt-1 text-xs tracking-wide text-[#e8d5cc]/75 whitespace-nowrap">
            A garden of butterflies
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleNote}
            aria-expanded={noteOpen}
            className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70 whitespace-nowrap shrink-0 ${
              noteOpen
                ? 'border-[#fde2c4]/45 bg-[#fde2c4]/18 text-[#fff1e2]'
                : isFinale
                ? 'border-[#f7a6c2]/55 bg-[#ff75b2]/18 text-[#ffe6f0] shadow-[0_0_18px_rgba(255,118,174,0.35)] animate-pulse'
                : 'border-white/15 bg-[#0c0a18]/82 text-[#f8efe8] hover:bg-[#1a152e]/92'
            }`}
          >
            <Heart className="h-3.5 w-3.5 text-[#f7a6c2]" />
            <span>{noteOpen ? 'Close note' : 'Read my apology'}</span>
          </button>

          <button
            type="button"
            onClick={onBackToPortrait}
            aria-label="Back to 56 languages portrait"
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0c0a18]/82 px-2.5 py-2 text-xs font-medium text-[#e8d5cc] transition-colors duration-150 hover:bg-[#1a152e]/92 whitespace-nowrap shrink-0"
          >
            <Languages className="h-3.5 w-3.5 text-[#f7a6c2]" />
            <span className="hidden sm:inline">56 Languages</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            aria-label="Replay journey"
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0c0a18]/82 px-3 py-2 text-xs font-medium text-[#f8efe8] transition-colors duration-150 hover:bg-[#1a152e]/92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#fde2c4]" />
            <span>Replay</span>
          </button>
        </div>
      </header>

      {/* Heartfelt Frosted-Glass Apology Note Card with Staggered Ink Reveal */}
      {noteOpen && (
        <div className="pointer-events-auto fixed inset-x-4 top-20 z-20 mx-auto max-w-lg rounded-2xl border border-[#fde2c4]/25 bg-[#0e0a1d]/78 backdrop-blur-md ring-1 ring-[#fde2c4]/15 px-6 py-5 shadow-[0_24px_70px_rgba(0,0,0,0.75)] phrase-bloom">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display italic text-2xl sm:text-[26px] font-medium text-[#ffe9d1]">
                Meri Pyari {SORRY_RECIPIENT_NAME},
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.22em] text-[#f7c8a8]/65">
                — ✿ —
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

          <div className="mt-3.5 space-y-3 font-display text-[18px] sm:text-[19px] leading-relaxed text-[#fff5ee] tracking-[0.01em]">
            {SORRY_PARAGRAPHS.map((para, i) => (
              <p
                key={i}
                className="phrase-bloom"
                style={{ animationDelay: `${i * 420}ms` }}
              >
                {para}
              </p>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
            <button
              type="button"
              onClick={onAcceptApology}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-all active:scale-95 ${
                forgiven
                  ? 'border-[#fde2c4]/55 bg-[#fde2c4]/22 text-[#ffe9d1]'
                  : 'border-[#f7a6c2]/55 bg-[#ff75b2]/22 text-[#ffe3ef] hover:bg-[#ff75b2]/34'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#f7a6c2]" />
              <span>
                {forgiven
                  ? 'Thank you, meri jaan — I won’t let you down'
                  : 'Tap to forgive me'}
              </span>
            </button>

            <p className="inline-flex items-center gap-1.5 font-display italic text-base text-[#f7c8a8]/90">
              <span>Always yours</span>
              <Heart className="h-3.5 w-3.5 fill-[#f7a6c2] text-[#f7a6c2] animate-pulse" />
            </p>
          </div>
        </div>
      )}

      {/* Bottom Area: Promise Caption + Subtle 1..5 Portrait Dots */}
      <div
        className={`flex flex-col items-center px-4 pb-6 sm:pb-8 transition-opacity duration-300 ${
          noteOpen ? 'opacity-20' : 'opacity-100'
        }`}
      >
        {forgiven && (
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#fde2c4]/35 bg-[#0e0a1d]/80 px-3.5 py-1 text-[11px] font-medium text-[#ffe9d1] shadow-[0_0_20px_rgba(253,212,168,0.28)] phrase-bloom">
            <Heart className="h-3 w-3 fill-[#f7a6c2] text-[#f7a6c2]" />
            <span>Thank you, meri jaan 🤍</span>
          </div>
        )}

        <div
          className="pointer-events-none max-w-2xl text-center px-5 py-2 rounded-xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(6, 5, 16, 0.72) 0%, rgba(6, 5, 16, 0.0) 80%)',
          }}
        >
          {isFinale ? (
            <>
              <p className="font-display italic text-[19px] sm:text-[22px] font-medium leading-snug text-[#fff6ef] [text-shadow:0_2px_16px_rgba(0,0,0,0.92)]">
                &ldquo;{currentPhoto.caption}&rdquo;
              </p>
              <p className="mt-1 font-display text-sm sm:text-base font-medium tracking-[0.14em] text-[#fde2c4] [text-shadow:0_2px_14px_rgba(253,212,168,0.45)]">
                For {SORRY_RECIPIENT_NAME} · {currentPhoto.label}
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

        {/* Subtle glowing portrait indicator dots during finale */}
        {isFinale && (
          <div className="pointer-events-auto mt-2 flex items-center gap-2">
            {PORTRAIT_PHOTOS.map((photo, idx) => {
              const active = idx === activePortrait;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onSelectPortrait(idx)}
                  aria-label={`View ${photo.label}`}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    active
                      ? 'w-5 bg-[#fde2c4] shadow-[0_0_10px_rgba(253,212,168,0.7)]'
                      : 'w-2 bg-white/35 hover:bg-white/65'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
