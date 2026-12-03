"use client";
import { useRef, useState } from "react";

export type Clip = { src: string; poster: string; title: string; wide?: boolean };

/** Video tiles that preview on hover and open full size in a lightbox. */
export default function MediaGallery({ clips }: { clips: Clip[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<Clip | null>(null);

  const open = (c: Clip) => { setCurrent(c); dialog.current?.showModal(); };
  const close = () => { dialog.current?.close(); };
  const preview = (v: HTMLVideoElement | null, on: boolean) => {
    if (!v || window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    if (on) { v.muted = true; v.play().catch(() => {}); } else v.pause();
  };

  return (
    <>
      <div className="mgrid">
        {clips.map((c) => (
          <button
            key={c.src}
            type="button"
            className={`mtile${c.wide ? " wide" : ""}`}
            onClick={() => open(c)}
            onMouseEnter={(e) => preview(e.currentTarget.querySelector("video"), true)}
            onMouseLeave={(e) => preview(e.currentTarget.querySelector("video"), false)}
            onFocus={(e) => preview(e.currentTarget.querySelector("video"), true)}
            onBlur={(e) => preview(e.currentTarget.querySelector("video"), false)}
          >
            <video muted loop playsInline preload="none" poster={c.poster} src={c.src} aria-hidden="true" />
            <span className="cap">
              <i><svg viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0l12 7-12 7z" /></svg></i>
              <span>{c.title}<span className="sr"> (play video)</span></span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lb"
        aria-label={current?.title}
        onClose={() => setCurrent(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <>
            <button className="x" type="button" aria-label="Close video" onClick={close}>×</button>
            <video key={current.src} src={current.src} poster={current.poster} controls autoPlay playsInline loop />
            <p>{current.title}</p>
          </>
        )}
      </dialog>
    </>
  );
}
