import { useEffect, useState } from "react";

/* true once the page has scrolled past `offset` px */
export default function useScrolled(offset) {
  const [on, setOn] = useState(() => typeof window !== "undefined" && window.scrollY > offset);
  useEffect(() => {
    const f = () => setOn(window.scrollY > offset);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [offset]);
  return on;
}
