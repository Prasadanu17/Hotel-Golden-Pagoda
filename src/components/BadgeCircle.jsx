/* Rotating circular text badge used on the Home and About collages */
export default function BadgeCircle({ text }) {
  return (
    <div className="badge-circle">
      <svg viewBox="0 0 100 100">
        <defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
        <text fontSize="9.5" letterSpacing="3" fill="#F1E8DB" fontFamily="Jost"><textPath href="#c">{text}</textPath></text>
      </svg>
      <b>★</b>
    </div>
  );
}
