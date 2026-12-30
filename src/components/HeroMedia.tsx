"use client";

import { useEffect, useRef, useState } from "react";

const assets = {
  hero: {
    webm: "/video/hero-bg.webm", mp4: "/video/hero-bg.mp4",
    poster: "/picture/hero-start.webp",
    alt: "The purple ZURFRK mascot outside the footwear store",
    width: 1280, height: 720, label: "hero",
  },
  design: {
    webm: "/video/features-bg.webm", mp4: "/video/features-bg.mp4",
    poster: "/picture/features-poster.webp",
    alt: "Skateboarder wearing casual footwear in motion",
    width: 1080, height: 608, label: "features",
  },
};

export default function HeroMedia({ variant = "hero" }: { variant?: keyof typeof assets }) {
  const asset = assets[variant];
  const video = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    // Both sources exist in the initial HTML. No reduced-motion, save-data
    // or intersection condition can hide them or prevent the native request.
    const resume = () => {
      if (document.hidden || manuallyPaused.current || element.error) return;
      element.defaultMuted = true;
      element.muted = true;
      if (!element.paused) {
        setPlaying(true);
        return;
      }
      void element.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };

    resume();
    document.addEventListener("visibilitychange", resume);

    // Safari and some mobile browsers defer off-screen autoplay. This is
    // a recovery attempt when Features enters view, not a load/play gate.
    const observer = variant === "design" && typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => { if (entry.isIntersecting) resume(); }, { threshold: 0.05 })
      : null;
    observer?.observe(element);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", resume);
    };
  }, [variant]);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    if (!element.paused) {
      manuallyPaused.current = true;
      element.pause();
      return;
    }
    manuallyPaused.current = false;
    if (element.error || element.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      setFailed(false);
      element.load();
    }
    element.defaultMuted = true;
    element.muted = true;
    void element.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  return (
    <div className={`scene-media scene-media--${variant}`}>
      <img
        src={asset.poster}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        className="scene-poster"
        loading={variant === "hero" ? "eager" : "lazy"}
        fetchPriority={variant === "hero" ? "high" : "auto"}
      />
      <video
        ref={video}
        className={failed ? "scene-video media-failed" : "scene-video"}
        autoPlay
        muted
        loop
        playsInline
        preload={variant === "hero" ? "auto" : "metadata"}
        poster={asset.poster}
        aria-hidden="true"
        onPlaying={() => { setFailed(false); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        onError={() => { setFailed(true); setPlaying(false); }}
      >
        <source src={asset.webm} type='video/webm; codecs="vp9"' />
        <source src={asset.mp4} type="video/mp4" />
      </video>
      {/* No visible playback button in the normal design. Keyboard users
          can still pause or resume the moving background when focused. */}
      <button
        className="video-toggle keyboard-video-toggle"
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} ${asset.label} video`}
      >
        <span aria-hidden="true" className={playing ? "pause-symbol" : "play-symbol"} />
      </button>
    </div>
  );
}
