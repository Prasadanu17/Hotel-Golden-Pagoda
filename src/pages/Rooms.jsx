import { Link } from "react-router-dom";
import { imageSet, rooms } from "../data/data";
import PageHero from "../components/PageHero";
import Carousel from "../components/Carousel";
import Icon from "../components/Icon";
import { BookingBar, BookLink } from "../components/Booking";
import usePageMeta from "../hooks/usePageMeta";

function RoomShowcase({ r, i }) {
  return (
    <article className={`room-show ${i % 2 ? "rev" : ""}`} id={r.slug}>
      <Carousel className="reveal" images={r.photos.map((p, k) => ({ ...imageSet(p), alt: `${r.name} photo ${k + 1}` }))} />
      <div className="reveal d1">
        <span className="num">0{i + 1}</span>
        <span className="eyebrow">{r.tag}</span>
        <h2 style={{ fontSize: "clamp(2rem,3.4vw,2.9rem)" }}>{r.name}</h2>
        <p className="lead" style={{ fontSize: "1.05rem" }}>{r.short}</p>
        <div className="room-card" style={{ boxShadow: "none", background: "none" }}>
          <div className="meta" style={{ margin: "16px 0 0" }}>
            <span><Icon name="size" />{r.size}</span><span><Icon name="bed" />{r.bed}</span>
            <span><Icon name="user" />{r.guests}</span><span><Icon name="eye" />{r.view}</span>
          </div>
        </div>
        <ul className="ticks">{r.facilities.slice(0, 6).map(f => <li key={f}><Icon name="check" />{f}</li>)}</ul>
        <div className="actions">
          <BookLink className="btn">Book This Room <Icon name="arrow" /></BookLink>
          <Link className="link-arrow" to={`/rooms/${r.slug}`}>Room Details <Icon name="arrow" /></Link>
        </div>
      </div>
    </article>
  );
}

const STANDARD = [
  ["wifi", "Free Wi-Fi", "Fast, complimentary internet throughout."],
  ["heater", "Room Heater", "Cosy warmth on chilly Himalayan nights."],
  ["tv", "Smart LED TV", "Satellite channels and streaming-ready."],
  ["service", "Room Service", "Hot meals and Sikkimese tea brought straight to your door."],
];

export default function Rooms() {
  usePageMeta({
    title: "Rooms & Suites | Hotel Golden Pagoda, MG Marg Gangtok",
    description: "Explore the King Large, King, Queen and Standard rooms at Hotel Golden Pagoda on M.G. Marg, Gangtok. Book direct for the best rates.",
    path: "/rooms",
    og: { image: "/hotel/king-large/IMG_4832-1200.webp" },
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Rooms & Suites" }],
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Rooms & Suites at Hotel Golden Pagoda",
      itemListElement: rooms.map((rm, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: rm.name,
        url: `https://www.hotelgoldenpagoda.com/rooms/${rm.slug}`,
      })),
    },
  });
  return (
    <main id="main">
      <PageHero
        img="/hotel/king-large/IMG_4832.webp"
        alt="King Large room at Hotel Golden Pagoda"
        crumbs={[{ label: "Rooms" }]}
        eyebrow="Rooms & Suites"
        lead="Every room is a calm, heated, Wi-Fi-connected retreat just above the bustle of M.G. Marg."
      >Four ways to <em>stay beautifully.</em></PageHero>

      <BookingBar cta="Check Availability" />

      <section className="section">
        <div className="container">{rooms.map((r, i) => <RoomShowcase key={r.slug} r={r} i={i} />)}</div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head center"><span className="eyebrow">In every room</span><h2>Comforts as standard</h2></div>
          <div className="amenities reveal">
            {STANDARD.map(([ic, h, p]) => <div className="amenity" key={h}><div className="ic"><Icon name={ic} /></div><h3>{h}</h3><p>{p}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="cta-band reveal">
            <img {...imageSet("/hotel/queen/IMG_7029.webp")} loading="lazy" decoding="async" sizes="100vw" alt="" />
            <div className="row">
              <div><span className="eyebrow" style={{ color: "var(--gold-l)" }}>Group or long stay?</span><h2>Let us tailor your stay.</h2><p>Families, groups, corporate stays and honeymoon packages — talk to our reservations team.</p></div>
              <div className="actions"><Link className="btn btn-gold" to="/contact">Send an Enquiry</Link></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
