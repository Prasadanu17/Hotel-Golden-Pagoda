import { Link } from "react-router-dom";
import { imageSet } from "../data/data";
import PageHero from "../components/PageHero";
import BadgeCircle from "../components/BadgeCircle";
import Icon from "../components/Icon";
import Count from "../components/Count";
import { BookLink } from "../components/Booking";
import { LocationSection } from "../components/LocationMap";
import usePageMeta from "../hooks/usePageMeta";

const AMENITIES = [
  ["service", "Room Service", "Hot meals and Sikkimese tea brought straight to your door."],
  ["dining", "All-Day Dining", "Indian, Sikkimese, Tibetan and continental favourites from breakfast to dinner."],
  ["rooftop", "Rooftop Restaurant & Bar", "Sundowners and dinner with views over Gangtok's twinkling ridges."],
  ["wifi", "Free Wi-Fi", "Complimentary high-speed internet in every room and public area."],
  ["desk", "Travel Desk", "Permits, taxis and sightseeing for Tsomgo, Nathu La & North Sikkim."],
  ["heater", "Heated Comfort", "Room heaters, thick duvets and hot water for cosy winter nights."],
  ["power", "Power Backup", "Uninterrupted power so your stay never skips a beat."],
  ["laundry", "Laundry & Porter", "Laundry and luggage help along the pedestrian promenade."],
];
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
    og: { image: "/hotel/facade/IMG_6854-1200.webp" },
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "About Us" }],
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
            <p>Set directly on M.G. Marg, Gangtok's elegant, pedestrian-only promenade, our hotel puts the city's cafés, bookshops, boutiques and evening buzz at your doorstep — while our <Link to="/rooms" style={{ color: "var(--maroon)", textDecoration: "underline" }}>rooms and suites</Link> remain a quiet, comfortable retreat when the day is done.</p>
            <p>Our name pays tribute to the pagoda-roofed monasteries that crown Sikkim's hills, and to the golden light that falls on Kangchenjunga at dawn. Our team — many of them born and raised in Sikkim — share that heritage with every guest: from the khada scarf welcome to insider tips in our <Link to="/explore" style={{ color: "var(--maroon)", textDecoration: "underline" }}>Explore Sikkim travel guide</Link>.</p>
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

      {/* ===== AMENITIES ===== */}
      <section className="section" id="amenities">
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Amenities</span><h2>Everything you need,<br /><em className="accent">nothing you don't.</em></h2></div>
            <p className="lead">Thoughtful comforts designed for mountain travellers — from a hot cup of tea on arrival to a rooftop table at sunset.</p>
          </div>
          <div className="amenities reveal">
            {AMENITIES.map(([ic, h, p]) => (
              <div className="amenity" key={h}><div className="ic"><Icon name={ic} /></div><h3>{h}</h3><p>{p}</p></div>
            ))}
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

      <LocationSection id="location" />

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
