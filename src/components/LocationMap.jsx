import { Fragment, useEffect, useState } from "react";
import { config as C } from "../data/data";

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

const mapFullUrl = k => k === 0
  ? `https://maps.google.com/maps?q=${encodeURIComponent(C.mapQuery)}&z=16`
  : `https://maps.google.com/maps?saddr=${encodeURIComponent(C.mapQuery)}&daddr=${encodeURIComponent(SPOTS[k].q + ", Sikkim")}`;

function useIsMobileMap() {
  const query = "(max-width: 1100px)";
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = e => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

/* Interactive location map: pick a landmark to see the route from the hotel */
export default function LocationMap() {
  const [active, setActive] = useState(0);
  const isMobile = useIsMobileMap();

  return (
    <div className="map-wrap reveal">
      <div className="map-side">
        <h3>Hotel Golden Pagoda</h3>
        <p className="hint">M.G. Marg, Gangtok 737101 · Walk &amp; taxi distances</p>
        <div className="map-list">
          {SPOTS.map((s, k) => (
            <Fragment key={s.n}>
              <button className={`place-btn ${k === active ? "active" : ""}`} onClick={() => setActive(k)}>
                <span><b>{s.n}</b><small>{s.s}</small></span>
                <span className="km">
                  {s.km === "0" ? "★" : <>{s.km}<small className="km-mode">{s.mode}</small></>}
                </span>
              </button>
              {isMobile && k === active && (
                <div className="map-inline-frame">
                  <iframe
                    title={`Google Map showing route to ${s.n}`}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src={mapSrc(k)}
                  />
                  <a
                    className="map-open-btn"
                    href={mapFullUrl(k)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open full screen map for ${s.n}`}
                  >
                    Open Full Map ↗
                  </a>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
      {!isMobile && (
        <div className="map-frame">
          <iframe
            title={`Google Map showing ${SPOTS[active].n}`}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={mapSrc(active)}
          />
        </div>
      )}
    </div>
  );
}

export function LocationSection({ className = "section", id }) {
  return (
    <section className={className} id={id}>
      <div className="container map-container">
        <div className="sec-head split">
          <div><span className="eyebrow">Interactive Location Map</span><h2>Everything is <em className="accent">close by.</em></h2></div>
          <p className="lead">Tap a landmark to see the route from our hotel. Time estimates are on foot (by walk), and km distances are by taxi / road.</p>
        </div>
        <LocationMap />
      </div>
    </section>
  );
}
