import Nav from "@/components/Nav";
import Gallery from "@/components/Gallery";
import Spaces from "@/components/Spaces";
import Booking from "@/components/Booking";
import Reveal from "@/components/Reveal";
import { amenities, img } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Nav />

      <header className="hero" id="top">
        <img src={img("01")} alt="North Cottage glowing at dusk, surrounded by bamboo and greenery" />
        <div className="wrap">
          <div className="eyebrow" style={{ color: "#fff", opacity: 0.85 }}>Bowness-on-Windermere · Lake District</div>
          <h1>North Cottage</h1>
          <p>A beautifully renovated retreat with a very special history — once owned by Beatrix Potter.</p>
          <div className="cta">
            <a className="btn" style={{ background: "#fff", color: "var(--ink)" }} href="#book">Check availability</a>
            <a className="btn ghost" href="#gallery">View photos</a>
          </div>
        </div>
      </header>

      <div className="facts">
        <div className="wrap">
          {[["8", "Guests"], ["4", "Bedrooms"], ["5", "Beds"], ["3", "Floors"]].map(([n, l]) => (
            <div className="fact" key={l}><b>{n}</b><span>{l}</span></div>
          ))}
        </div>
      </div>

      <section id="about">
        <div className="wrap about">
          <Reveal>
            <div className="eyebrow">The cottage</div>
            <h2>Traditional character, fresh modern interiors</h2>
            <p>Welcome to North Cottage, a beautifully renovated Lake District retreat with a very special history – this charming property was once owned by Beatrix Potter.</p>
            <p>Thoughtfully restored and stylishly furnished throughout, North Cottage combines its traditional character with fresh, modern interiors to create a comfortable and welcoming home for families and groups. Set across three floors, there’s plenty of space to relax, spend time together and enjoy everything the Lake District has to offer.</p>
            <div className="quote">Self check-in with a private key safe — arrive whenever suits you.</div>
          </Reveal>
          <Reveal className="img"><img src={img("09")} alt="Slate stone wall with wood-burning stove" loading="lazy" /></Reveal>
        </div>
      </section>

      <section className="gallery" id="gallery">
        <div className="wrap">
          <div className="eyebrow">Gallery</div>
          <h2>A look inside &amp; out</h2>
          <Gallery />
        </div>
      </section>

      <section id="spaces">
        <div className="wrap">
          <div className="eyebrow">Spaces</div>
          <h2>Room to gather</h2>
          <Spaces />
        </div>
      </section>

      <section className="amen" id="amenities">
        <div className="wrap">
          <div className="eyebrow">Amenities</div>
          <h2>What this place offers</h2>
          <ul>{amenities.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </section>

      <section id="location">
        <div className="wrap loc">
          <div>
            <div className="eyebrow">Location</div>
            <h2>Bowness-on-Windermere</h2>
            <p>Set in the heart of the Lake District in Cumbria, England — with the lake, fell walks, cafés and the village of Bowness close by.</p>
            <p>Free parking is available on site, and keys are collected from a key safe using a code sent before arrival.</p>
          </div>
          <div className="map">
            <iframe loading="lazy" title="Map of Bowness-on-Windermere" src="https://www.openstreetmap.org/export/embed.html?bbox=-2.95%2C54.34%2C-2.89%2C54.37&layer=mapnik&marker=54.3524%2C-2.9211" />
          </div>
        </div>
      </section>

      <section className="book" id="book">
        <div className="wrap">
          <div className="eyebrow">Reserve</div>
          <h2>Plan your stay</h2>
          <Booking />
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} North Cottage · Bowness-on-Windermere, Cumbria</span>
          <span>Sleeps 8 · Self check-in · Pets welcome</span>
        </div>
      </footer>
    </>
  );
}
