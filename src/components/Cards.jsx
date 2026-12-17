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
