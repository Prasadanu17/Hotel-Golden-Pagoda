import { useEffect, useState } from "react";
import { testimonials as T } from "../data/data";
import Icon from "./Icon";

export default function Testimonials() {
  const [{ i, tick }, setState] = useState({ i: 0, tick: 0 });
  const go = k => setState(s => ({ i: (k + T.length) % T.length, tick: s.tick + 1 }));
  useEffect(() => {
    const t = setTimeout(() => go(i + 1), 7000);
    return () => clearTimeout(t);
  }, [i, tick]);

  return (
    <>
      <div className="testi-wrap">
        <div className="testi-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {T.map((t, k) => (
            <div className="testi" key={k}>
              <div className="stars">{Array.from({ length: t.r }, (_, s) => <Icon key={s} name="star" />)}</div>
              <blockquote>“{t.q}”</blockquote>
              <div className="who"><div className="av">{t.s[0]}</div><div><b>{t.n}</b><span>{t.s}</span></div></div>
            </div>
          ))}
        </div>
      </div>
      <div className="testi-nav">
        <button className="arr" aria-label="Previous review" onClick={() => go(i - 1)}><Icon name="left" /></button>
        <div className="testi-dots">
          {T.map((_, k) => <button key={k} aria-label={`Review ${k + 1}`} className={k === i ? "active" : ""} onClick={() => go(k)} />)}
        </div>
        <button className="arr" aria-label="Next review" onClick={() => go(i + 1)}><Icon name="right" /></button>
      </div>
    </>
  );
}
