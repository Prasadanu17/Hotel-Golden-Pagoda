import { useState } from "react";
import { Link } from "react-router-dom";
import { config as C, imageSet } from "../data/data";
import PageHero from "../components/PageHero";
import BadgeCircle from "../components/BadgeCircle";
import Icon from "../components/Icon";
import Count from "../components/Count";
import { BookLink } from "../components/Booking";
import usePageMeta from "../hooks/usePageMeta";

const SPOTS = [
  { n: "Hotel Golden Pagoda", s: "Our home on M.G. Marg", km: "0", mode: "", q: C.mapQuery },
  { n: "M.G. Marg Promenade", s: "Shopping · cafés · evening walks", km: "0 min", mode: "By walk", q: "MG Marg, Gangtok" },
  { n: "Lal Bazaar", s: "Local market & handicrafts", km: "5 min", mode: "By walk", q: "Lal Bazaar, Gangtok" },
  { n: "Ropeway (Deorali)", s: "Aerial views of Gangtok", km: "2 km", mode: "By taxi", q: "Gangtok Ropeway Deorali" },
  { n: "Namgyal Institute of Tibetology", s: "Museum & library", km: "2.5 km", mode: "By taxi", q: "Namgyal Institute of Tibetology" },
  { n: "Enchey Monastery", s: "200-year-old monastery", km: "3 km", mode: "By taxi", q: "Enchey Monastery Gangtok" },
  { n: "Hanuman Tok", s: "Temple & viewpoint", km: "9 km", mode: "By taxi", q: "Hanuman Tok Gangtok" },
  { n: "Tashi View Point", s: "Kangchenjunga sunrise", km: "8 km", mode: "By taxi", q: "Tashi View Point Gangtok" },
  { n: "Rumtek Monastery", s: "Seat of the Karmapa", km: "24 km", mode: "By taxi", q: "Rumtek Monastery" },
  { n: "Pakyong Airport", s: "Nearest airport", km: "30 km", mode: "By taxi", q: "Pakyong Airport" },
  { n: "Bagdogra Airport", s: "Major airport", km: "124 km", mode: "By taxi", q: "Bagdogra Airport" },
  { n: "NJP Railway Station", s: "Nearest railhead", km: "120 km", mode: "By taxi", q: "New Jalpaiguri Railway Station" },
];

const mapSrc = k => k === 0
  ? `https://maps.google.com/maps?q=${encodeURIComponent(C.mapQuery)}&z=16&output=embed`
  : `https://maps.google.com/maps?saddr=${encodeURIComponent(C.mapQuery)}&daddr=${encodeURIComponent(SPOTS[k].q + ", Sikkim")}&output=embed`;

/* Interactive location map: pick a landmark to see the route from the hotel */
function LocationMap() {
  const [active, setActive] = useState(0);
  return (
    <div className="map-wrap reveal">
      <div className="map-side">
        <h3>Hotel Golden Pagoda</h3>
        <p className="hint">M.G. Marg, Gangtok 737101 · Walk &amp; taxi distances</p>
        <div className="map-list">
          {SPOTS.map((s, k) => (
            <button key={s.n} className={`place-btn ${k === active ? "active" : ""}`} onClick={() => setActive(k)}>
              <span><b>{s.n}</b><small>{s.s}</small></span>
              <span className="km">
                {s.km === "0" ? "★" : <>{s.km}<small className="km-mode">{s.mode}</small></>}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="map-frame">
        <iframe title="Map showing Hotel Golden Pagoda on M.G. Marg, Gangtok" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={mapSrc(active)} />
      </div>
    </div>
  );
}

const VALUES = [
  ["pin", "Prime location", "Right on the promenade — the most walkable address in Gangtok, close to the taxi stands and ropeway."],
  ["leaf", "Clean & green", "M.G. Marg is a litter-free, spit-free and smoke-free zone — a calm, pedestrian-friendly place to stay."],
  ["dining", "Food at your door", "From our rooftop to the cafés below, the city's best momos, thukpa and bakeries are minutes away."],
  ["desk", "Local know-how", "Our travel desk handles permits, cabs and day trips to Tsomgo, Nathu La, Rumtek and the north."],
];
const PROMISE = [
  ["Arrive", "A warm khada welcome, hot tea and help with your luggage along the promenade."],
  ["Rest", "Spotless rooms, heaters and thick duvets for deep, quiet mountain sleep."],
  ["Explore", "Permits, cabs and routes planned by locals who know every hairpin bend."],
  ["Return", "A rooftop dinner under the stars — and a promise to see you again."],
];

export default function About() {
  usePageMeta({
    title: "About Us | Hotel Golden Pagoda — Hotel on MG Marg, Gangtok",
    description: "Discover Hotel Golden Pagoda — a family-run hotel in a prime location on M.G. Marg, Gangtok. Explore our story and our interactive location map of nearby attractions.",
    path: "/about",
  });
  return (
    <main id="main">
      <PageHero
        img="/hotel/facade/IMG_6854.webp"
        alt="Hotel Golden Pagoda building on M.G. Marg, Gangtok"
        crumbs={[{ label: "About Us" }]}
        eyebrow="About Hotel Golden Pagoda"
        lead="A family-run hotel where Sikkimese warmth meets the city's most loved address."
      >Rooted in Gangtok, <em>right on M.G. Marg.</em></PageHero>

      <section className="section">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Our Story</span>
            <h2>A golden welcome at the <em className="accent">heart of the city.</em></h2>
            <p className="lead">Hotel Golden Pagoda was born from a simple idea — that the best way to discover Gangtok is to live in the middle of it.</p>
            <p>Set directly on M.G. Marg, Gangtok's elegant, pedestrian-only promenade, our hotel puts the city's cafés, bookshops, boutiques and evening buzz at your doorstep — while our rooms remain a quiet, comfortable retreat when the day is done.</p>
            <p>Our name pays tribute to the pagoda-roofed monasteries that crown Sikkim's hills, and to the golden light that falls on Kangchenjunga at dawn. Our team — many of them born and raised in Sikkim — share that heritage with every guest: from the khada scarf welcome to insider tips on the best sunrise point.</p>
            <div className="stats">
              <div className="stat"><b>0 m</b><span>from M.G. Marg</span></div>
              <div className="stat"><Count end={124} suffix=" km" /><span>from Bagdogra</span></div>
              <div className="stat"><Count end={30} suffix=" km" /><span>from Pakyong Airport</span></div>
            </div>
          </div>
          <div className="collage reveal d2">
            <div className="media main"><img {...imageSet("/hotel/facade/IMG_6863.webp")} loading="lazy" decoding="async" sizes="(max-width: 768px) 92vw, 560px" alt="Hotel Golden Pagoda facade on M.G. Marg, Gangtok" /></div>
            <div className="media sub"><img {...imageSet("/hotel/king/IMG_7078.webp")} loading="lazy" decoding="async" sizes="(max-width: 768px) 70vw, 320px" alt="Sunlit seating corner and tea station in a King room" /></div>
            <BadgeCircle text="FAMILY RUN · SIKKIMESE HOSPITALITY ·" />
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head center"><span className="eyebrow">Why M.G. Marg</span><h2>The perfect base for <em className="accent">every Gangtok story.</em></h2>
            <p className="lead">M.G. Marg is more than a street — it's Gangtok's living room. Staying here means you never need a taxi for an evening out.</p></div>
          <div className="grid g4">
            {VALUES.map(([ic, h, p], i) => (
              <div className={`value reveal d${i + 1}`} key={h}><div className="ic"><Icon name={ic} /></div><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="location">
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Interactive Location Map</span><h2>Everything is <em className="accent">close by.</em></h2></div>
            <p className="lead">Tap a landmark to see the route from our hotel. Time estimates are on foot (by walk), and km distances are by taxi / road.</p>
          </div>
          <LocationMap />
        </div>
      </section>

      <section className="section bg-ink">
        <div className="container">
          <div className="sec-head center"><span className="eyebrow">Our Promise</span><h2>Hospitality, the Sikkimese way</h2></div>
          <div className="timeline">
            {PROMISE.map(([h, p], i) => (
              <div className={`tl reveal d${i + 1}`} key={h}><b>{h}</b><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="cta-band reveal">
            <img {...imageSet("/hotel/facade/IMG_6866.webp")} loading="lazy" decoding="async" sizes="100vw" alt="" />
            <div className="row">
              <div><span className="eyebrow" style={{ color: "var(--gold-l)" }}>Your stay awaits</span><h2>Stay at the centre of it all.</h2><p>Book direct for our best available rates and a little extra Sikkimese warmth.</p></div>
              <div className="actions"><BookLink className="btn btn-gold">Book Now</BookLink><Link className="btn btn-light" to="/rooms">View Rooms</Link></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
