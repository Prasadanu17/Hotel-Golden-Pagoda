import { useMemo } from "react";

const charWeight = ch => {
  if (ch === " " || ch === "·" || ch === ".") return 0.56;
  if (ch === "I" || ch === "J" || ch === "1") return 0.62;
  if (ch === "M" || ch === "W") return 1.3;
  if ("GOQDHN".includes(ch)) return 1.08;
  return 0.94;
};

/* Rotating circular text badge used on the Home and About collages */
export default function BadgeCircle({ text }) {
  const ring = useMemo(() => {
    const normalized = text.trimEnd() + " ";
    const chars = Array.from(normalized);
    const weights = chars.map(charWeight);
    const total = weights.reduce((sum, w) => sum + w, 0) || 1;
    let cursor = 0;
    return chars.map((ch, i) => {
      const angle = ((cursor + weights[i] / 2) / total) * 360;
      cursor += weights[i];
      return { ch, angle: +angle.toFixed(2) };
    });
  }, [text]);

  const isLong = text.length > 34;

  return (
    <div className={`badge-circle${isLong ? " is-long" : ""}`}>
      <div className="badge-ring" aria-hidden="true">
        {ring.map(({ ch, angle }, i) => (
          <span
            key={i}
            className="badge-char"
            style={{ transform: `translateX(-50%) rotate(${angle}deg)` }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </div>
      <b>★</b>
    </div>
  );
}
