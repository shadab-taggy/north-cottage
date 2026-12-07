"use client";
import { useEffect, useState } from "react";
import { altOf, img, spaces } from "@/lib/data";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";

export default function Spaces() {
  const [key, setKey] = useState<string | null>(null);
  const [i, setI] = useState<number | null>(null);
  const space = spaces.find((s) => s.key === key);

  useEffect(() => {
    document.body.style.overflow = space ? "hidden" : "";
    if (!space) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setKey(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [space]);

  return (
    <>
      <div className="spaces">
        {spaces.map((s) => (
          <Reveal
            key={s.key}
            className="space"
            role="button"
            tabIndex={0}
            onClick={() => setKey(s.key)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setKey(s.key); }
            }}
          >
            <img src={img(s.cover)} alt={altOf[s.cover]} loading="lazy" />
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="more">View {s.ids.length} photos</span>
            </div>
          </Reveal>
        ))}
      </div>

      <div className={`gm${space ? " open" : ""}`}>
        <div className="top">
          <div className="wrap">
            <h3>{space?.title}</h3>
            <button className="gx" onClick={() => setKey(null)}>Close ✕</button>
          </div>
        </div>
        <div className="wrap">
          <div className="gg">
            {space?.ids.map((id, n) => (
              <button key={id} onClick={() => setI(n)}>
                <img src={img(id)} alt={altOf[id] ?? ""} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <Lightbox ids={space?.ids ?? []} index={space ? i : null} onChange={setI} />
    </>
  );
}
