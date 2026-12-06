"use client";
import { useState } from "react";

const MAX = 4 * 1024 * 1024;

/** File input with a preview, and a size check before upload (the server limit is 4 MB). */
export default function ImageField({ label, current, required }: { label: string; current?: string; required?: boolean }) {
  const [preview, setPreview] = useState(current);
  const [err, setErr] = useState("");
  return (
    <div className="adm-img">
      <label htmlFor="image">{label}{required ? " *" : ""}</label>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {preview && <img src={preview} alt="" />}
      <input
        id="image" name="image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" required={required}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          if (f.size > MAX) { setErr("This photo is larger than 4 MB. Please choose a smaller one."); e.target.value = ""; return; }
          setErr("");
          setPreview(URL.createObjectURL(f));
        }}
      />
      <small>{current ? "Choose a new file only if you want to replace the photo. " : ""}JPG, PNG or WebP, up to 4 MB. Wide (landscape) photos look best.</small>
      {err && <p className="formerr">{err}</p>}
    </div>
  );
}
