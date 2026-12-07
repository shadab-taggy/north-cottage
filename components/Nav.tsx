"use client";
import { useEffect, useState } from "react";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={solid ? "solid" : ""}>
      <div className="wrap">
        <a className="logo" href="#top">North Cottage</a>
        <ul>
          <li><a href="#about">The Cottage</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#amenities">Amenities</a></li>
          <li><a href="#location">Location</a></li>
          <li><a className="btn" href="#book">Book</a></li>
        </ul>
      </div>
    </nav>
  );
}
