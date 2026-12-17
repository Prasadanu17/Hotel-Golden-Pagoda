import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { P, imageSet, rooms, districts } from "../data/data";
import Icon from "./Icon";
import { BookLink } from "./Booking";

export function RoomCard({ r, i }) {
  const url = `/rooms/${r.slug}`;
  return (
    <article className={`room-card reveal d${i + 1}`}>
      <Link className="media zoom" to={url}>
        <span className="tag">{r.tag}</span>
        <img {...imageSet(r.photos[0])} loading="lazy" decoding="async" sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 30vw" alt={`${r.name} at Hotel Golden Pagoda, M.G. Marg Gangtok`} />
      </Link>
      <div className="body">
        <div className="meta">
          <span><Icon name="size" />{r.size}</span>
          <span><Icon name="user" />{r.guests.split(" +")[0]}</span>
          <span><Icon name="eye" />{r.view.split(" /")[0]}</span>
        </div>
        <h3><Link to={url}>{r.name}</Link></h3>
        <p>{r.short}</p>
        <div className="foot">
          <Link className="link-arrow" to={url} aria-label={`View ${r.name}`}>View Room <Icon name="arrow" /></Link>
          <BookLink className="btn btn-sm" aria-label={`Book ${r.name}`}>Book</BookLink>
        </div>
      </div>
    </article>
  );
}

/* All rooms, or every room except `skip` */
export const RoomCards = ({ skip }) => rooms.filter(r => r.slug !== skip).map((r, i) => <RoomCard key={r.slug} r={r} i={i} />);

export function RoomSlider() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(rooms.length > 1);

  const syncState = () => {
    const el = trackRef.current;
    if (!el || !el.children.length) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);

    const origin = el.scrollLeft + el.children[0].offsetLeft;
    let best = 0;
    let bestDist = Infinity;
    for (let k = 0; k < el.children.length; k++) {
      const dist = Math.abs(el.children[k].offsetLeft - origin);
      if (dist < bestDist) {
        bestDist = dist;
        best = k;
      }
    }
    setActive(best);
  };

  useEffect(() => {
    syncState();
    addEventListener("resize", syncState);
    return () => removeEventListener("resize", syncState);
  }, []);

  const scrollToIndex = idx => {
    const el = trackRef.current;
    if (!el || !el.children.length) return;
    const clamped = Math.max(0, Math.min(rooms.length - 1, idx));
    const card = el.children[clamped];
    const base = el.children[0].offsetLeft;
    el.scrollTo({ left: card.offsetLeft - base, behavior: "smooth" });
  };

  return (
    <div className="rooms-slider" role="region" aria-roledescription="carousel" aria-label="Rooms and Suites">
      <div className="rooms-track" ref={trackRef} onScroll={syncState}>
        {rooms.map((r, i) => <RoomCard key={r.slug} r={r} i={i} />)}
      </div>
      <div className="rooms-nav">
        <button
          type="button"
          className="rooms-arr"
          aria-label="Previous room"
          disabled={!canPrev}
          onClick={() => scrollToIndex(active - 1)}
        >
          <Icon name="left" />
        </button>
        <div className="rooms-dots">
          {rooms.map((r, k) => (
            <button
              type="button"
              key={r.slug}
              aria-label={`View ${r.name}`}
              className={k === active ? "active" : ""}
              onClick={() => scrollToIndex(k)}
            />
          ))}
        </div>
        <button
          type="button"
          className="rooms-arr"
          aria-label="Next room"
          disabled={!canNext}
          onClick={() => scrollToIndex(active + 1)}
        >
          <Icon name="right" />
        </button>
      </div>
    </div>
  );
}

export const DistrictCards = () => (
  <div className="dest-grid">
    {districts.map((d, i) => (
      <Link key={d.slug} className={`dest reveal d${(i % 2) + 1}`} to={`/explore/${d.slug}`}>
        <img {...imageSet(d.photo)} loading={i < 3 ? "eager" : "lazy"} decoding="async" sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 30vw" alt={`${d.name} district, ${d.region}`} />
        <span className="arrow"><Icon name="arrow" /></span>
        <div className="in">
          <small>{d.region} · {d.distance}</small>
          <h3>{d.name}</h3>
          <p>{d.bestFor} — {d.intro.split(". ")[0]}.</p>
        </div>
      </Link>
    ))}
  </div>
);
