import { Heart, X } from 'lucide-react';
import {
  PORTRAIT_PHOTOS,
  SORRY_MESSAGE,
  SORRY_RECIPIENT_NAME,
  getActiveChapter,
} from '../scene/constants';

interface GardenOverlayProps {
  timelineT: number;
  activePortrait: number;
  noteOpen: boolean;
  onToggleNote: () => void;
}

export function GardenOverlay({
  timelineT,
  activePortrait,
  noteOpen,
  onToggleNote,
}: GardenOverlayProps) {
  const chapter = getActiveChapter(timelineT);
  const isFinale = chapter.id === 'palak';
  const currentPhoto = PORTRAIT_PHOTOS[activePortrait] ?? PORTRAIT_PHOTOS[0];

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between">
      {/* Minimal Top Bar: Palak Wordmark + Read note button */}
      <header className="flex items-start justify-between px-6 pt-5 sm:px-8 sm:pt-6">
        <div className="pointer-events-auto">
          <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-wide text-[#fff7f0] leading-none">
            {SORRY_RECIPIENT_NAME}
          </h1>
          <p className="mt-1 text-xs tracking-wide text-[#e8d5cc]/75 whitespace-nowrap">
            A garden of butterflies
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleNote}
          aria-expanded={noteOpen}
          className={`pointer-events-auto inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde2c4]/70 whitespace-nowrap shrink-0 ${
            noteOpen
              ? 'border-[#fde2c4]/45 bg-[#fde2c4]/18 text-[#fff1e2]'
              : 'border-white/15 bg-[#0c0a18]/78 text-[#f8efe8] hover:bg-[#1a152e]/90'
          }`}
        >
          <Heart className="h-3.5 w-3.5 text-[#f7a6c2]" />
          <span>{noteOpen ? 'Close note' : 'Read note'}</span>
        </button>
      </header>

      {/* Heartfelt Sorry Note Card */}
      {noteOpen && (
        <div className="pointer-events-auto fixed inset-x-4 top-20 z-20 mx-auto max-w-lg rounded-2xl border border-[#fde2c4]/28 bg-[#0e0a1d]/92 px-6 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.68)]">
          <div className="flex items-start justify-between gap-4">
            <p className="font-display italic text-2xl font-medium text-[#ffe9d1]">
              Dear {SORRY_RECIPIENT_NAME},
            </p>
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

      {/* Clean Poetic Story Caption / Apology Message (no bottom controls dock) */}
      <div className="flex flex-col items-center px-5 pb-7 sm:pb-9">
        <div
          className="pointer-events-none max-w-2xl text-center px-6 py-2.5 rounded-xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(6, 5, 16, 0.7) 0%, rgba(6, 5, 16, 0.0) 80%)',
          }}
        >
          {isFinale ? (
            <>
              <p className="font-display italic text-[18px] sm:text-[22px] font-medium leading-snug text-[#fff6ef] [text-shadow:0_2px_16px_rgba(0,0,0,0.92)]">
                &ldquo;{SORRY_MESSAGE}&rdquo;
              </p>
              <p className="mt-1.5 font-display text-sm sm:text-base font-medium tracking-[0.14em] text-[#fde2c4] [text-shadow:0_2px_14px_rgba(253,212,168,0.45)]">
                For {SORRY_RECIPIENT_NAME} · {currentPhoto.label}
              </p>
            </>
          ) : (
            <>
              <p className="font-display italic text-[24px] sm:text-[30px] font-medium tracking-[0.015em] text-[#fff8f2] leading-tight [text-shadow:0_2px_18px_rgba(0,0,0,0.85)]">
                {chapter.caption}
              </p>
              <p className="mt-1 text-xs sm:text-[13px] tracking-wide text-[#f0dfd6]/85 [text-shadow:0_1px_12px_rgba(0,0,0,0.85)]">
                {chapter.subcaption}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
