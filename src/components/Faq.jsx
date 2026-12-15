import { useState } from "react";
import { faq } from "../data/data";

/* Single-open accordion; first question starts open */
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {faq.map((f, k) => (
        <div key={k} className={`faq-item${open === k ? " open" : ""}`}>
          <button className="faq-q" aria-expanded={open === k} onClick={() => setOpen(open === k ? -1 : k)}>
            {f.q}<span className="pm" />
          </button>
          <div className="faq-a"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}
