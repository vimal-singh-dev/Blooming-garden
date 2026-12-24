import { useCallback, useEffect, useRef, useState } from 'react';
import { GauriGardenScene } from './scene/GauriGardenScene';
import { GardenAudioEngine } from './scene/audioEngine';
import { PORTRAIT_PHOTOS, SORRY_RECIPIENT_NAME } from './scene/constants';
import { GardenOverlay } from './components/GardenOverlay';

export default function App() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<GauriGardenScene | null>(null);
  const audioRef = useRef<GardenAudioEngine | null>(null);

  const [timelineT, setTimelineT] = useState(0);
  const [activePortrait, setActivePortrait] = useState(0);
  const [noteOpen, setNoteOpen] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const audio = new GardenAudioEngine();
    audioRef.current = audio;

    // Start sound automatically on mount, and unlock cleanly on the very first user gesture
    audio.start();
    const unlockAudio = () => {
      audio.start();
    };
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('click', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });

    const scene = new GauriGardenScene(container, {
      onTimelineChange: (t) => setTimelineT(t),
      onModeChange: () => {
        // Controls stay in default auto-tour / natural drag behavior
      },
      onPortraitChange: (index) => setActivePortrait(index),
      onContextLost: (lost) => setContextLost(lost),
      onRippleSound: () => audio.playRippleChime(),
    });
    sceneRef.current = scene;

    // Default experience: auto tour playing, auto-cycle on
    scene.setMode('cinema');
    scene.setPlaying(true);
    scene.setAutoCycle(true);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNoteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.removeEventListener('keydown', onKeyDown);
      scene.dispose();
      audio.dispose();
      sceneRef.current = null;
      audioRef.current = null;
    };
  }, []);

  const handleToggleNote = useCallback(() => {
    setNoteOpen((prev) => !prev);
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#060612]">
      {/* Dedicated isolated WebGL canvas container */}
      <div
        ref={mountRef}
        className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Graceful fallback if WebGL context is temporarily lost */}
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

      {/* Minimal unobstructed HUD Overlay */}
      <GardenOverlay
        timelineT={timelineT}
        activePortrait={activePortrait}
        noteOpen={noteOpen}
        onToggleNote={handleToggleNote}
      />
    </main>
  );
}
