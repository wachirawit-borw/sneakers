"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export default function Carousel({ children }: { children: ReactNode }) {
  const slides = Children.toArray(children);
  const size = slides.length;
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && !document.hidden), { threshold: 0.25 });
    observer.observe(node);
    const onVisibility = () => { if (document.hidden) setVisible(false); else { observer.unobserve(node); observer.observe(node); } };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!visible || paused || hovered || focused || reduceMotion || size < 2) return;
    const timer = window.setTimeout(() => setActive(index => (index + 1) % size), 3000);
    return () => window.clearTimeout(timer);
  }, [active, visible, paused, hovered, focused, reduceMotion, size]);

  const advance = (step: number) => setActive(index => (index + step + size) % size);
  const position = (index: number) => {
    const offset = (index - active + size) % size;
    const signed = offset > size / 2 ? offset - size : offset;
    return signed < -2 ? "far-left" : signed > 2 ? "far-right" : String(signed);
  };

  return (
    <div className="carousel" ref={root} role="region" aria-roledescription="carousel" aria-label="Footwear collection">
      <div id="collection-track" className="carousel-track" tabIndex={0}
        aria-label="Use left and right arrow keys or swipe to change looks"
        onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); advance(event.key === "ArrowLeft" ? -1 : 1); } }}
        onPointerDown={event => { if (event.pointerType !== "mouse") touch.current = { x: event.clientX, y: event.clientY }; }}
        onPointerUp={event => {
          if (!touch.current) return;
          const dx = event.clientX - touch.current.x;
          const dy = event.clientY - touch.current.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) advance(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
        onPointerCancel={() => { touch.current = null; }}>
        {slides.map((slide, index) => (
          <div className="cover-slide" data-position={position(index)} key={index} aria-hidden={index !== active}>
            {slide}
          </div>
        ))}
      </div>
      <div className="carousel-bottom">
        <button className="slide-arrow" type="button" onClick={() => advance(-1)} aria-label="Previous look" aria-controls="collection-track">←</button>
        <div className="carousel-status">
          <span className="slide-count" aria-live={paused || reduceMotion ? "polite" : "off"}>{String(active + 1).padStart(2, "0")} <span>/</span> {String(size).padStart(2, "0")}</span>
          <button type="button" className="carousel-pause" onClick={() => setPaused(value => !value)} aria-label={paused ? "Resume automatic slideshow" : "Pause automatic slideshow"} disabled={reduceMotion}>
            <span aria-hidden="true" className={paused || reduceMotion ? "play-symbol" : "pause-symbol"} />
          </button>
        </div>
        <button className="slide-arrow" type="button" onClick={() => advance(1)} aria-label="Next look" aria-controls="collection-track">→</button>
      </div>
    </div>
  );
}
