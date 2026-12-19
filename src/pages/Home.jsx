import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import BadgeCircle from "../components/BadgeCircle";
import DiningFeature from "../components/DiningFeature";
import Icon, { ArrowFlat } from "../components/Icon";
import Count from "../components/Count";
import Testimonials from "../components/Testimonials";
import { LocationSection } from "../components/LocationMap";
import { BookingBar, BookLink } from "../components/Booking";
import { RoomSlider, DistrictCards } from "../components/Cards";
import { config as C, imageSet, photos } from "../data/data";
import usePageMeta from "../hooks/usePageMeta";

const OG_IMAGE = "/hotel/facade/IMG_6882-1920.webp";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Hotel Golden Pagoda",
  description: "Boutique hotel located on M.G. Marg in the heart of Gangtok, Sikkim.",
  url: "https://www.hotelgoldenpagoda.com/",
  image: "https://www.hotelgoldenpagoda.com/hotel/facade/IMG_6882-1920.webp",
  telephone: C.phone,
  email: C.email,
  address: { "@type": "PostalAddress", streetAddress: "M.G. Marg", addressLocality: "Gangtok", addressRegion: "Sikkim", postalCode: "737101", addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: 27.3289, longitude: 88.6122 },
  checkinTime: "12:00", checkoutTime: "11:00",
  amenityFeature: ["Free Wi-Fi", "Room service", "All-day dining restaurant", "Rooftop restaurant & bar", "Front desk"]
    .map(name => ({ "@type": "LocationFeatureSpecification", name, value: true })),
};
const OG = { title: "Hotel Golden Pagoda — On M.G. Marg, Gangtok", description: "Stay in the heart of Gangtok, steps from M.G. Marg.", image: OG_IMAGE };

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

const WHY_MG_MARG = [
  ["pin", "Prime location", "Right on the promenade — the most walkable address in Gangtok, close to the taxi stands and ropeway."],
  ["leaf", "Clean & green", "M.G. Marg is a litter-free, spit-free and smoke-free zone — a calm, pedestrian-friendly place to stay."],
  ["dining", "Food at your door", "From our rooftop to the cafés below, the city's best momos, thukpa and bakeries are minutes away."],
  ["desk", "Local know-how", "Our travel desk handles permits, cabs and day trips to Tsomgo, Nathu La, Rumtek and the north."],
];

export default function Home() {
  usePageMeta({
    title: "Hotel Golden Pagoda | Hotel on MG Marg, Gangtok, Sikkim",
    description: "Hotel Golden Pagoda — a boutique hotel right on M.G. Marg, Gangtok. Comfortable rooms, rooftop restaurant & bar, all-day dining and free Wi-Fi. Book direct for the best rates.",
    keywords: "hotel on MG Marg Gangtok, hotel near MG Marg, hotel in Gangtok, Sikkim hotel, Golden Pagoda Gangtok",
    path: "/", og: OG, jsonLd: JSON_LD,
  });

  return (
    <main id="main">
      <Hero />

      <BookingBar cta="Book Now">
        <div className="booking-note">
          <span><Icon name="shield" />Best rate when you book direct</span>
          <span><Icon name="tag" />No booking fees</span>
          <span><Icon name="clock" />Instant confirmation</span>
        </div>
      </BookingBar>

      {/* ===== INTRO ===== */}
      <section className="section home-intro">
        <div className="container split">
          <div className="collage reveal">
            <div className="media main"><img {...imageSet(photos.hotelExterior)} loading="lazy" decoding="async" sizes="(max-width: 600px) 85vw, 480px" alt="Exterior facade of Hotel Golden Pagoda on M.G. Marg, Gangtok" /></div>
            <div className="media sub"><img {...imageSet("/gangtok/mg-marg.webp")} loading="lazy" decoding="async" sizes="(max-width: 600px) 48vw, 280px" alt="M.G. Marg pedestrian promenade in Gangtok" /></div>
            <BadgeCircle text="ON M.G. MARG · GANGTOK · SIKKIM ·" />
          </div>
          <div className="reveal d2">
            <span className="eyebrow">Our Story</span>
            <h2>The address everyone in Gangtok <em className="accent">already knows.</em></h2>
            <p className="lead">Hotel Golden Pagoda sits on M.G. Marg — Gangtok's beloved, pedestrian-only boulevard. Step out for coffee, souvenirs and evening strolls; step back in to calm rooms, unhurried service and the flavours of Sikkim.</p>
            <p>We are a family-run hotel built on old-fashioned Himalayan hospitality: we remember your name, arrange your permits and point you to the momo stall the locals love.</p>
            <div className="stats">
              <div className="stat"><b>On</b><span>M.G. Marg itself</span></div>
              <div className="stat"><Count end={4} /><span>room categories</span></div>
              <div className="stat"><b>Dining</b><span>rooftop &amp; view</span></div>
            </div>
            <p style={{ marginTop: 30 }}><Link className="link-arrow" to="/about">Discover our story <ArrowFlat /></Link></p>
          </div>
        </div>
      </section>

      {/* ===== WHY M.G. MARG ===== */}
      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head center"><span className="eyebrow">Why M.G. Marg</span><h2>The perfect base for <em className="accent">every Gangtok story.</em></h2>
            <p className="lead">M.G. Marg is more than a street — it's Gangtok's living room. Staying here means you never need a taxi for an evening out.</p></div>
          <div className="grid g4">
            {WHY_MG_MARG.map(([ic, h, p], i) => (
              <div className={`value reveal d${i + 1}`} key={h}><div className="ic"><Icon name={ic} /></div><h3>{h}</h3><p>{p}</p></div>
            ))}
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

      {/* ===== ROOMS PREVIEW ===== */}
      <section className="section">
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Rooms &amp; Suites</span><h2>Rest well, <em className="accent">wake inspired.</em></h2></div>
            <Link className="btn btn-ghost" to="/rooms">View All Rooms</Link>
          </div>
          <RoomSlider />
        </div>
      </section>

      {/* ===== DINING FEATURE ===== */}
      <DiningFeature />

      {/* ===== EXPLORE TEASER ===== */}
      <section className="section">
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Explore Sikkim</span><h2>Six districts.<br /><em className="accent">Endless stories.</em></h2></div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <Link className="btn btn-ghost" to="/explore" style={{ marginBottom: 18, alignSelf: "flex-end" }}>Explore Sikkim <ArrowFlat /></Link>
              <p className="lead">Monasteries, glacial lakes, tea gardens and the Old Silk Route — our guide to every corner of Sikkim begins at your hotel door.</p>
            </div>
          </div>
          <DistrictCards />
          <div className="center" style={{ marginTop: 50 }}><Link className="btn" to="/explore">Open the Sikkim Guide <ArrowFlat /></Link></div>
        </div>
      </section>

      {/* ===== LOCATION MAP ===== */}
      <LocationSection className="section bg-sand" />

      {/* ===== TESTIMONIALS ===== */}
      <section className="section bg-ink">
        <div className="container narrow center" style={{ maxWidth: 1000 }}>
          <span className="eyebrow">Guest Stories</span>
          <h2 style={{ marginBottom: 50 }}>Words from our guests</h2>
          {/* Placeholder reviews: replace with genuine guest reviews supplied by the hotel (src/data/data.js) */}
          <Testimonials />
        </div>
      </section>

      {/* ===== LIVE CONDITIONS TEASER + CTA ===== */}
      <section className="section tight">
        <div className="container">
          <div className="cta-band reveal">
            <img {...imageSet("/gangtok/nathula-pass.webp")} loading="lazy" decoding="async" alt="" />
            <div className="row">
              <div>
                <span className="eyebrow" style={{ color: "var(--gold-l)" }}>Plan with confidence</span>
                <h2>Check live weather &amp; road conditions before you travel.</h2>
                <p>Real-time forecasts for Gangtok, Tsomgo, Nathu La and North Sikkim — plus official disaster alerts and road updates.</p>
              </div>
              <div className="actions"><Link className="btn btn-gold" to="/live-conditions">Live Conditions</Link><BookLink className="btn btn-light">Book Your Stay</BookLink></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
