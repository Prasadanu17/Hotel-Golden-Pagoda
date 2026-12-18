import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookLink } from "./Booking";
import { ArrowFlat } from "./Icon";
import { imageSet } from "../data/data";

const SLIDES = [
  { src: "/hotel/facade/IMG_6882.webp", sm: "/hotel/facade/IMG_6882-sm.webp", w: 1440, h: 1080, alt: "Hotel Golden Pagoda on the M.G. Marg promenade, Gangtok", priority: true },
  { src: "/mangan/Kala-Patthar.webp", sm: "/mangan/Kala-Patthar-sm.webp", w: 1200, h: 841, alt: "Snow-capped Himalayan peaks above the clouds in Sikkim" },
  { src: "/hotel/king-large/IMG_4827.webp", sm: "/hotel/king-large/IMG_4827-sm.webp", w: 1440, h: 1080, alt: "King Large guest room at Hotel Golden Pagoda" },
  { src: "/hotel/king-large/IMG_4832.webp", sm: "/hotel/king-large/IMG_4832-400.webp", w: 1440, h: 1080, alt: "Sunlit King Large guest room at Hotel Golden Pagoda" },
];

export default function Hero() {
  // `tick` changes on every slide change so the progress bar animation restarts
  const [{ i, tick }, setState] = useState({ i: 0, tick: 0 });
  const [warm, setWarm] = useState(false);
  const go = n => {
    setWarm(true);
    setState(s => ({ i: (n + SLIDES.length) % SLIDES.length, tick: s.tick + 1 }));
  };

  // Defer secondary hero slide images so initial FCP/LCP downloads only slide 1
  useEffect(() => {
    const t = setTimeout(() => setWarm(true), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => go(i + 1), 6000);
    return () => clearTimeout(t);
  }, [i, tick]);

  return (
    <section className="hero" aria-label="Welcome">
      {SLIDES.map((s, n) => {
        if (n !== 0 && !warm && n !== i) return null;
        return (
          <div key={n} className={`hero-slide${n === i ? " active" : ""}`}>
            <img
              {...imageSet(s.src)}
              sizes="100vw"
              width={s.w}
              height={s.h}
              alt={s.alt}
              fetchpriority={s.priority ? "high" : undefined}
              loading={s.priority ? "eager" : "lazy"}
              decoding="async"
            />
          </div>
        );
      })}
      <div className="container hero-content">
        <span className="eyebrow">Welcome to Gangtok, Sikkim</span>
        <h1><span className="hero-line">Wake up on <em>M.G. Marg</em>,</span><br />with the Himalayas.</h1>
        <p className="lead">A warm Sikkimese welcome at the very heart of Gangtok — where mountain mornings, monastery bells and the city's favourite promenade are just outside your door.</p>
        <div className="hero-actions">
          <BookLink className="btn btn-gold">Book Now <ArrowFlat /></BookLink>
          <Link to="/rooms" className="btn btn-light">Explore Rooms</Link>
        </div>
      </div>
      <div className="hero-dots" aria-label="Slides">
        {SLIDES.map((_, n) => (
          <button key={n} aria-label={`Slide ${n + 1}`} className={n === i ? "active" : ""} onClick={() => go(n)}>
            <i key={n === i ? `on-${tick}` : "off"} />
          </button>
        ))}
      </div>
    </section>
  );
}
