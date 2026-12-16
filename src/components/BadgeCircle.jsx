import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

const CIRCUMFERENCE = 2 * Math.PI * 38; // 238.76 SVG units for r=38
const TARGET_SPAN = CIRCUMFERENCE - 6.8; // Leave one space gap before loop wraps back to start

/* Rotating circular text badge used on the Home and About collages */
export default function BadgeCircle({ text }) {
  const pathId = useId();
  const textRef = useRef(null);
  const len = text.length;
  const fontSize = len > 34 ? 8.0 : len > 30 ? 8.8 : 9.2;
  const [spacing, setSpacing] = useState(() => (len > 34 ? 2.0 : len > 30 ? 2.3 : 2.6));

  const fit = () => {
    const el = textRef.current;
    if (!el || typeof el.getComputedTextLength !== "function") return;
    const measured = el.getComputedTextLength();
    if (!measured) return;
    setSpacing(prev => {
      const next = Math.min(3.6, Math.max(0.8, +(prev + (TARGET_SPAN - measured) / Math.max(1, len - 1)).toFixed(2)));
      return Math.abs(next - prev) < 0.03 ? prev : next;
    });
  };

  useLayoutEffect(fit, [text]);
  useEffect(() => {
    let alive = true;
    document.fonts?.ready?.then(() => { if (alive) fit(); });
    return () => { alive = false; };
  }, [text]);

  return (
    <div className="badge-circle">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><path id={pathId} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
        <text ref={textRef} fontSize={fontSize} letterSpacing={spacing} fill="#F1E8DB" fontFamily="Jost, sans-serif">
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      <b>★</b>
    </div>
  );
}
