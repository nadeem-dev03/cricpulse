"use client";

import { useRef, useState } from "react";

/**
 * Homepage hero background video. Short crowd-atmosphere clip from a
 * real stadium (Wikimedia Commons, CC BY-SA 4.0 — see
 * public/videos/VIDEO_CREDITS.md). Autoplay is muted by browser rules;
 * the button lets the visitor hear the crowd noise.
 */
export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [soundOn, setSoundOn] = useState(false);

  function toggleSound() {
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = !next;
    setSoundOn(next);
    if (next) void v.play();
  }

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/cricket-hero.mp4"
        poster="/images/stadium-night.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-900/85 via-navy-900/65 to-navy-900/40"
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={toggleSound}
        className="absolute bottom-4 right-4 z-10 rounded-full border border-white/40 bg-navy-900/60 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-navy-900/80"
      >
        {soundOn ? "Sound on" : "Sound off"}
      </button>
    </>
  );
}
