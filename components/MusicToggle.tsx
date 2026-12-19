"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/music/background.mp3";
const VOLUME = 0.35;

// Navbar button that plays/pauses a looping background track.
// Always starts paused: browsers block autoplay with sound, and surprise audio is rude.
export default function MusicToggle() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  // remembers whether we paused because the tab was hidden, so we can resume
  const pausedByHide = useRef(false);

  useEffect(() => {
    const onVisibility = () => {
      const el = audio.current;
      if (!el) return;
      if (document.hidden && !el.paused) {
        pausedByHide.current = true;
        el.pause();
      } else if (!document.hidden && pausedByHide.current) {
        pausedByHide.current = false;
        el.play().catch(() => setPlaying(false));
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const toggle = async () => {
    const el = audio.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
      return;
    }
    el.volume = VOLUME;
    setPlaying(true);
    try {
      await el.play();
    } catch {
      // file missing or playback blocked
      setPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audio}
        src={SRC}
        loop
        preload="none"
        // keep the button in sync when playback changes outside our control
        // (OS media keys, headphones unplugged, load error)
        onPlay={() => setPlaying(true)}
        onPause={() => {
          if (!pausedByHide.current) setPlaying(false);
        }}
        onError={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        aria-pressed={playing}
        title={playing ? "Pause music" : "Play music"}
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-surface transition-colors hover:bg-surface-2"
      >
        {playing ? (
          // playing: bouncing equaliser bars
          <span className="flex h-4 items-end gap-[3px]" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="eq-bar is-playing w-[3px] origin-bottom rounded-full bg-fg"
                style={{ animationDelay: `${i * -0.25}s` }}
              />
            ))}
          </span>
        ) : (
          // paused: a music note, so the button reads as "music" at a glance
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-fg" aria-hidden>
            <path d="M9 17.5a3.5 3.5 0 1 1-2-3.16V5.6a1 1 0 0 1 .76-.97l10-2.5A1 1 0 0 1 19 3.1V15.5a3.5 3.5 0 1 1-2-3.16V7.28l-8 2V17.5Z" />
          </svg>
        )}
      </button>
    </>
  );
}
