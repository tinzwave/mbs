"use client";
import Pic from "./Pic";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./icons";
import Link from "next/link";
import { COMPANIES, reducedMotion } from "./data";

export default function Companies() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver((e) => setSeen(e[0].isIntersecting), { threshold: 0.1 });
    io.observe(wrap.current!);
    return () => io.disconnect();
  }, []);

  // Only the open panel's video plays, and only while the panels are on screen.
  useEffect(() => {
    const calm = reducedMotion();
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (seen && !calm && i === active) { v.muted = true; v.play().catch(() => {}); }
      else v.pause();
    });
  }, [active, seen]);

  return (
    <section className="companies" id="companies">
      <div className="wrap head">
        <h2>Seven companies,<br />one name behind them</h2>
        <p>Choose a company to see what it does.</p>
      </div>
      <div className="panels" ref={wrap}>
        {COMPANIES.map((c, i) => (
          <article key={c.id} className={`panel${i === active ? " on" : ""}`}>
            <div className="media">
              {c.media.type === "img" ? (
                <Pic src={c.media.src} sizes="(max-width: 900px) 100vw, 60vw" />
              ) : (
                <video
                  ref={(el) => { videos.current[i] = el; }}
                  muted loop playsInline preload="none"
                  poster={c.media.poster} src={c.media.src} aria-hidden="true"
                />
              )}
            </div>
            <h3>
              <button className="ptab" type="button" aria-expanded={i === active} aria-controls={`p-${c.id}`} onClick={() => setActive(i)}>
                <span>{c.name}</span>
              </button>
            </h3>
            <div className="pbody" id={`p-${c.id}`}>
              <p className="ptag">{c.tag}</p>
              <ul>{c.services.map((s) => <li key={s}>{s}</li>)}</ul>
              <Link className="link" href={`/companies/${c.id}`}>Explore {c.name} <Arrow /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
