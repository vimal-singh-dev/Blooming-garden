import { useCallback, useEffect, useRef, useState } from 'react';
import { GauriGardenScene } from '../scene/GauriGardenScene';
import {
  playForgiveChime,
  resumeBackgroundSongIfNeeded,
  sparkleAudio,
  startBackgroundSong,
} from '../lib/audio';
import { PORTRAIT_PHOTOS, SORRY_RECIPIENT_NAME } from '../scene/constants';
import { GardenOverlay } from './GardenOverlay';

interface BloomingGardenViewProps {
  onBackToPortrait: () => void;
}

export function BloomingGardenView({ onBackToPortrait }: BloomingGardenViewProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<GauriGardenScene | null>(null);

  const [timelineT, setTimelineT] = useState(0);
  const [mode, setMode] = useState<'cinema' | 'walk' | 'orbit'>('cinema');
  const [activePortrait, setActivePortrait] = useState(0);
  const [noteOpen, setNoteOpen] = useState(false);
  const [forgiven, setForgiven] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    startBackgroundSong();

    const unlockAudio = () => {
      resumeBackgroundSongIfNeeded();
    };
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio);

    const scene = new GauriGardenScene(container, {
      onTimelineChange: (t) => setTimelineT(t),
      onModeChange: (nextMode) => setMode(nextMode),
      onPortraitChange: (index) => setActivePortrait(index),
      onContextLost: (lost) => setContextLost(lost),
      onRippleSound: () => sparkleAudio.playSparkle(0.35, 0.25),
    });
    sceneRef.current = scene;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'Escape') {
        setNoteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.removeEventListener('keydown', onKeyDown);
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  const handleReplay = useCallback(() => {
    setMode('cinema');
    setNoteOpen(false);
    sceneRef.current?.replay();
  }, []);

  const handleToggleNote = useCallback(() => {
    setNoteOpen((prev) => !prev);
  }, []);

  const handleAcceptApology = useCallback(() => {
    setForgiven(true);
    playForgiveChime();
    sceneRef.current?.triggerForgiveBurst();
    window.setTimeout(() => {
      setNoteOpen(false);
    }, 950);
  }, []);

  const handleSelectPortrait = useCallback((idx: number) => {
    sceneRef.current?.setActivePortrait(idx);
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#060612]">
      <div
        ref={mountRef}
        className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
      />

      {contextLost && (
        <div className="fixed inset-0 z-20 flex flex-col items-center justify-center bg-[#060612] px-6 text-center">
          <img
            src={PORTRAIT_PHOTOS[0].url}
            alt={`Portrait of ${SORRY_RECIPIENT_NAME}`}
            referrerPolicy="no-referrer"
            className="mb-4 h-44 w-36 rounded-2xl object-cover border border-white/15"
          />
          <p className="font-display italic text-2xl text-[#fff7f0]">
            Restoring {SORRY_RECIPIENT_NAME}&apos;s garden...
          </p>
        </div>
      )}

      <GardenOverlay
        timelineT={timelineT}
        mode={mode}
        activePortrait={activePortrait}
        noteOpen={noteOpen}
        forgiven={forgiven}
        onReplay={handleReplay}
        onToggleNote={handleToggleNote}
        onAcceptApology={handleAcceptApology}
        onSelectPortrait={handleSelectPortrait}
        onBackToPortrait={onBackToPortrait}
      />
    </main>
  );
}
