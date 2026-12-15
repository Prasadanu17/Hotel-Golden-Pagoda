import { useEffect } from "react";

/* Gentle vertical parallax on an <img> inside a positioned band */
export default function useParallax(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const run = () => {
      const r = el.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      el.style.transform = `translateY(${p * -60}px)`;
    };
    const onScroll = () => requestAnimationFrame(run);
    addEventListener("scroll", onScroll, { passive: true });
    run();
    return () => removeEventListener("scroll", onScroll);
  }, [ref]);
}
