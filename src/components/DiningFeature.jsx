import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { diningSlides } from "../data/data";
import { imageSet } from "../data/data";

const SLIDE_INTERVAL_MS = 5000;

/** Rooftop dining band with an automated full-bleed background carousel of the hotel exterior and rooms. */
export default function DiningFeature() {
  // `tick` forces the progress indicator animation and timer to restart on manual click
  const [{ i, tick }, setState] = useState({ i: 0, tick: 0 });
  const [warm, setWarm] = useState(false);
  const go = n => {
    setWarm(true);
    setState(s => ({ i: (n + diningSlides.length) % diningSlides.length, tick: s.tick + 1 }));
  };

  useEffect(() => {
    const t = setTimeout(() => setWarm(true), 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (diningSlides.length < 2) return undefined;
    const t = setTimeout(() => go(i + 1), SLIDE_INTERVAL_MS);
    return () => clearTimeout(t);
  }, [i, tick]);

  return (
    <section className="feature-band" aria-label="Rooftop Restaurant and Bar">
      {diningSlides.map((s, n) => {
        if (n !== 0 && !warm && n !== i) return null;
        return (
          <div key={n} className={`feature-bg${n === i ? " active" : ""}`}>
            <img
              loading={n === 0 ? "lazy" : "eager"}
              decoding="async"
              {...imageSet(s.src)}
              srcSet={s.sm ? `${s.sm} 800w, ${s.src} 1440w` : imageSet(s.src).srcSet}
              sizes="100vw"
              alt={s.alt}
            />
          </div>
        );
      })}
      <div className="container feature-content">
        <div className="reveal">
          <span className="eyebrow">Rooftop Restaurant &amp; Bar</span>
          <h2>Dinner with a view of the <em style={{ color: "var(--gold-l)" }}>whole of Gangtok.</em></h2>
          <p>From steaming thukpa and hand-folded momos to tandoor classics and continental plates — paired with local brews and the city lights beneath you.</p>
          <div className="hours">
            <div><b>7 – 10:30 am</b><span>Breakfast</span></div>
            <div><b>12 – 3 pm</b><span>Lunch</span></div>
            <div><b>7 – 10:30 pm</b><span>Dinner &amp; Bar</span></div>
          </div>
          <Link className="btn btn-gold" to="/contact">Reserve a Table</Link>
        </div>
      </div>
      {diningSlides.length > 1 && (
        <div className="feature-dots" aria-label="Background slides">
          {diningSlides.map((s, n) => (
            <button
              key={n}
              type="button"
              aria-label={`Slide ${n + 1}: ${s.alt}`}
              aria-pressed={n === i}
              className={n === i ? "active" : ""}
              onClick={() => go(n)}
            >
              <i key={n === i ? `on-${tick}` : "off"} />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
