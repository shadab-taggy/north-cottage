"use client";
import { useEffect } from "react";
import { altOf, img } from "@/lib/data";

type Props = { ids: string[]; index: number | null; onChange: (i: number | null) => void };

export default function Lightbox({ ids, index, onChange }: Props) {
  const open = index !== null;
  useEffect(() => {
    if (!open) return;
    const go = (i: number) => onChange((i + ids.length) % ids.length);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onChange(null); }
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "ArrowRight") go(index + 1);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, index, ids, onChange]);

  const go = (i: number) => onChange((i + ids.length) % ids.length);
  const id = open ? ids[index] : null;
  return (
    <div className={`lb${open ? " open" : ""}`} onClick={(e) => e.target === e.currentTarget && onChange(null)}>
      <button className="x" aria-label="Close" onClick={() => onChange(null)}>×</button>
      <button className="p" aria-label="Previous" onClick={() => open && go(index - 1)}>‹</button>
      {id && <img src={img(id)} alt={altOf[id] ?? ""} />}
      <button className="n" aria-label="Next" onClick={() => open && go(index + 1)}>›</button>
      {open && <div className="c">{index + 1} / {ids.length}</div>}
    </div>
  );
}
