"use client";
import { useState } from "react";
import { img, photos } from "@/lib/data";
import Lightbox from "./Lightbox";

const ids = photos.map((p) => p.id);

export default function Gallery() {
  const [i, setI] = useState<number | null>(null);
  return (
    <>
      <div className="grid">
        {photos.map((p, n) => (
          <button key={p.id} onClick={() => setI(n)}>
            <img src={img(p.id)} alt={p.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <Lightbox ids={ids} index={i} onChange={setI} />
    </>
  );
}
