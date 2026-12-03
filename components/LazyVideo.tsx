"use client";
import { useEffect, useRef } from "react";
import { reducedMotion } from "./data";

/** Muted looping background video that only plays while on screen. */
export default function LazyVideo({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    v.muted = true;
    const io = new IntersectionObserver((e) => {
      if (e[0].isIntersecting && !reducedMotion()) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} className={className} muted loop playsInline preload="none" poster={poster} src={src} aria-hidden="true" />;
}
