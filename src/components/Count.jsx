import { useEffect, useRef, useState } from "react";

/* Number that counts up from 0 the first time it scrolls into view */
export default function Count({ end, suffix = "" }) {
  const ref = useRef(null);
  const fmt = v => (end % 1 ? v.toFixed(1) : Math.round(v)) + suffix;
  const [text, setText] = useState(fmt(end));

  useEffect(() => {
    const el = ref.current;
    let raf;
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      const dur = 1600, t0 = performance.now();
      const step = t => {
        const p = Math.min(1, (t - t0) / dur);
        setText(fmt(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [end, suffix]); // eslint-disable-line react-hooks/exhaustive-deps

  return <b ref={ref}>{text}</b>;
}
