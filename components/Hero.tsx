"use client";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./icons";
import { SHORT_NAMES, reducedMotion } from "./data";

const LEN = 4; // seconds of hero video per company

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const chaps = useRef<(HTMLButtonElement | null)[]>([]);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = video.current!;
    v.muted = true; // React doesn't render `muted` during SSR; set it before playing
    if (reducedMotion()) v.pause();
    else v.play().catch(() => {});
    setPaused(v.paused);

    // The company index follows the video. Updated directly on the DOM to avoid 60fps re-renders.
    let raf = 0;
    const paint = () => {
      const t = v.currentTime, k = Math.min(6, Math.floor((t + 0.25) / LEN));
      chaps.current.forEach((c, i) => {
        if (!c) return;
        c.classList.toggle("on", i === k);
        const fill = i < k ? 1 : i === k ? Math.min(1, Math.max(0, t - k * LEN) / LEN) : 0;
        c.querySelector("i")!.style.transform = `scaleX(${fill})`;
      });
      raf = requestAnimationFrame(paint);
    };
    paint();
    return () => cancelAnimationFrame(raf);
  }, []);

  const toggle = () => {
    const v = video.current!;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section className="hero" id="top">
      <video
        ref={video}
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-poster.jpg"
        src="/videos/hero.mp4"
        aria-hidden="true"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      />
      <div className="shade"></div>
      <div className="wrap hcopy">
        <h1>One vision.<br />Many solutions.<br /><em>Endless impact.</em></h1>
        <p>MBS Group of Companies is seven businesses working from Port Harcourt to transform lives across Africa.</p>
        <div className="row">
          <a className="btn" href="#companies">Explore our companies <Arrow /></a>
          <a className="btn ghost" href="#contact">Talk to us</a>
        </div>
      </div>
      <div className="chaps wrap" aria-label="Companies shown in the video">
        {SHORT_NAMES.map((name, i) => (
          <button
            key={name}
            ref={(el) => { chaps.current[i] = el; }}
            className="chap"
            type="button"
            onClick={() => { video.current!.currentTime = i * LEN + 0.3; }}
          >
            <span className="bar"><i></i></span>
            <span>{name}</span>
          </button>
        ))}
        <button id="pause" type="button" className={paused ? "p" : undefined} aria-label={paused ? "Play video" : "Pause video"} onClick={toggle}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path className="pz" d="M8 5v14M16 5v14" />
            <path className="pl" d="M8 5l11 7-11 7z" />
          </svg>
        </button>
      </div>
    </section>
  );
}
