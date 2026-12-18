import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { P, imageSet, config as C, rooms, amenityLabels } from "../data/data";
import PageHero from "../components/PageHero";
import Carousel from "../components/Carousel";
import Icon from "../components/Icon";
import { ReserveForm } from "../components/Booking";
import { RoomCards } from "../components/Cards";
import usePageMeta from "../hooks/usePageMeta";

export default function RoomDetail() {
  const { slug } = useParams();
  const r = rooms.find(x => x.slug === slug);
  if (!r) return <Navigate to="/rooms" replace />;
  return <Room key={r.slug} r={r} />;
}

function Room({ r }) {
  const [idx, setIdx] = useState(0);
  usePageMeta({
    title: `${r.name} | Hotel Golden Pagoda, MG Marg Gangtok`,
    description: `${r.name} at Hotel Golden Pagoda on M.G. Marg, Gangtok — room size, facilities, amenities and high-resolution photos. Book direct for the best rate.`,
    path: `/rooms/${r.slug}`,
    og: { image: imageSet(r.photos[0]).src },
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Rooms", path: "/rooms" }, { name: r.name }],
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "HotelRoom",
      name: r.name,
      description: r.long,
      url: `https://www.hotelgoldenpagoda.com/rooms/${r.slug}`,
      bed: { "@type": "BedDetails", typeOfBed: r.bed },
      amenityFeature: r.amenities.map(a => ({
        "@type": "LocationFeatureSpecification",
        name: amenityLabels[a],
        value: true,
      })),
    },
  });
  return (
    <main id="main">
      <PageHero
        img={r.photos[0]} alt={r.name}
        style={{ minHeight: "clamp(400px,58vh,560px)" }}
        crumbs={[{ to: "/rooms", label: "Rooms" }, { label: r.name }]}
        eyebrow={r.tag}
      >{r.name}</PageHero>

      <section className="section">
        <div className="container room-detail">
          <div>
            <Carousel className="gallery-main" index={idx} onChange={setIdx}
              images={r.photos.map((p, k) => ({ ...imageSet(p), alt: `${r.name} — high resolution photo ${k + 1}` }))} />
            <div className="thumbs" style={{ gridTemplateColumns: `repeat(${r.photos.length}, 1fr)` }}>
              {r.photos.map((p, k) => (
                <button key={k} className={k === idx ? "active" : ""} aria-label={`Show photo ${k + 1}`} onClick={() => setIdx(k)}>
                  <img {...imageSet(p)} loading="lazy" decoding="async" sizes="80px" alt="" />
                </button>
              ))}
            </div>
            <div className="spec-row">
              <div className="spec"><Icon name="size" /><b>{r.size}</b><span>Room size</span></div>
              <div className="spec"><Icon name="bed" /><b>{r.bed}</b><span>Bedding</span></div>
              <div className="spec"><Icon name="user" /><b>{r.guests.split(" +")[0]}</b><span>Occupancy</span></div>
              <div className="spec"><Icon name="eye" /><b>{r.view.split(" /")[0]}</b><span>View</span></div>
            </div>
            <span className="eyebrow">About this room</span>
            <h2 style={{ fontSize: "clamp(1.9rem,3vw,2.6rem)" }}>Designed for slow mornings &amp; mountain nights</h2>
            <p className="lead" style={{ maxWidth: "none" }}>{r.long}</p>
            <h3 style={{ marginTop: 40 }}>In-room amenities</h3>
            <ul className="amen-list">
              {r.amenities.map(a => <li key={a}><Icon name={a === "phone" ? "phoneI" : a} />{amenityLabels[a]}</li>)}
            </ul>
            <h3>Facilities &amp; services</h3>
            <ul className="ticks" style={{ listStyle: "none", padding: 0, columns: 2, margin: "20px 0 40px" }}>
              {r.facilities.map(f => (
                <li key={f} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12, breakInside: "avoid" }}><Icon name="check" />{f}</li>
              ))}
            </ul>
            <h3>Good to know</h3>
            <ul className="policy-list">
              <li><span>Check-in</span><b>From 12:00 noon</b></li>
              <li><span>Check-out</span><b>Until 11:00 am</b></li>
              <li><span>Maximum occupancy</span><b>{r.guests}</b></li>
              <li><span>Children</span><b>Welcome · extra bed on request</b></li>
              <li><span>Smoking</span><b>Non-smoking room</b></li>
            </ul>
          </div>
          <aside className="book-box">
            <span className="eyebrow">Reserve</span>
            <h3>{r.name}</h3>
            <p style={{ fontSize: ".9rem", color: "var(--muted)" }}>Best rates guaranteed when you book direct.</p>
            <ReserveForm />
            <hr style={{ border: 0, borderTop: "1px solid var(--line)", margin: "22px 0" }} />
            <p style={{ fontSize: ".9rem", margin: 0 }}>Prefer to talk? <a href={`tel:${C.phoneHref}`} style={{ color: "var(--maroon)" }}>{C.phone}</a> · <a href={`tel:${C.landlineHref}`} style={{ color: "var(--maroon)" }}>{C.landline}</a></p>
          </aside>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="sec-head split"><div><span className="eyebrow">You may also like</span><h2>Other rooms</h2></div><Link className="btn btn-ghost" to="/rooms">All Rooms</Link></div>
          <div className="grid g3"><RoomCards skip={r.slug} /></div>
        </div>
      </section>
    </main>
  );
}
