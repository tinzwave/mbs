"use client";
import { useState } from "react";
import { Icon } from "./ui";

const MAX = 4 * 1024 * 1024;

/** Photo picker with a preview, and a size check before upload (the server limit is 4 MB). */
export default function ImageField({ label, current, required }: { label: string; current?: string; required?: boolean }) {
  const [preview, setPreview] = useState(current);
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  return (
    <div className="a-field">
      <span className="a-label">{label}{required && <i> *</i>}</span>
      <label className={`a-drop${preview ? " has" : ""}`}>
        {preview
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={preview} alt="" />
          : <span className="a-dropempty"><Icon name="image" size={26} /><b>Choose a photo</b></span>}
        <input
          name="image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" required={required}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            if (f.size > MAX) { setErr("This photo is larger than 4 MB. Please choose a smaller one."); e.target.value = ""; return; }
            setErr("");
            setName(f.name);
            setPreview(URL.createObjectURL(f));
          }}
        />
      </label>
      <small className="a-hint">{name ? <>Selected: {name}. </> : preview ? "Click the photo to replace it. " : ""}JPG, PNG or WebP, up to 4 MB. Landscape photos look best.</small>
      {err && <p className="a-error">{err}</p>}
    </div>
  );
}
