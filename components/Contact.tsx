"use client";
import { useEffect, useState } from "react";
import { Arrow } from "./icons";
import { CO_EVENT } from "./CoLink";
import { ADDRESS, COMPANY_NAMES, PHONE } from "./data";

export default function Contact({ names = COMPANY_NAMES as readonly string[] }: { names?: readonly string[] }) {
  const [co, setCo] = useState("MBS Group");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("co");
    if (fromUrl && names.includes(fromUrl)) setCo(fromUrl);
    const onCo = (e: Event) => setCo((e as CustomEvent<string>).detail);
    window.addEventListener(CO_EVENT, onCo);
    return () => window.removeEventListener(CO_EVENT, onCo);
  }, [names]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello ${co}, my name is ${name.trim()}. ${msg.trim()}`;
    window.location.href = `https://wa.me/${PHONE.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap cgrid">
        <div>
          <h2>Let&apos;s build<br />something together</h2>
          <p>Tell us which company you need and what you have in mind. Your message opens in WhatsApp, ready to send.</p>
          <dl>
            <div><dt>Call</dt><dd><a href={`tel:${PHONE.tel}`}>{PHONE.display}</a></dd></div>
            <div><dt>Visit</dt><dd className="addr">{ADDRESS.lines.map((l) => <span key={l}>{l}</span>)}</dd></div>
          </dl>
        </div>
        <form id="form" onSubmit={submit}>
          <label htmlFor="nm">Your name</label>
          <input id="nm" name="nm" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="co">Company</label>
          <select id="co" name="co" value={co} onChange={(e) => setCo(e.target.value)}>
            {["MBS Group", ...names].map((n) => <option key={n}>{n}</option>)}
          </select>
          <label htmlFor="ms">How can we help?</label>
          <textarea id="ms" name="ms" rows={4} required value={msg} onChange={(e) => setMsg(e.target.value)} />
          <button className="btn" type="submit">Continue in WhatsApp <Arrow /></button>
        </form>
      </div>
    </section>
  );
}
