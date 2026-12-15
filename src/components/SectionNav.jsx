import { useEffect, useRef, useState } from "react";

/* Sticky section nav that highlights the section currently in view */
export default function SectionNav({ items, label = "Page sections" }) {
  const [active, setActive] = useState(items[0]?.[0] || "");
  const row = useRef(null);

  useEffect(() => {
    setActive(items[0]?.[0] || "");
    const io = new IntersectionObserver(
      es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    const a = row.current?.querySelector(".active");
    if (a) row.current.scrollTo({ left: a.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="subnav" aria-label={label}>
      <div className="container" ref={row}>
        {items.map(([id, text]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>{text}</a>
        ))}
      </div>
    </nav>
  );
}
