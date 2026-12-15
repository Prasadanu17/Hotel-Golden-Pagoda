import { useEffect } from "react";

const SITE = "https://www.hotelgoldenpagoda.com";

/* Per-page <title>, meta description, canonical, optional Open Graph / keywords / JSON-LD.
   Everything it adds is removed again when the page unmounts. */
export default function usePageMeta({ title, description, path = "/", keywords, og, jsonLd }) {
  useEffect(() => {
    document.title = title;
    const added = [];
    const add = (tag, attrs) => {
      const el = document.createElement(tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      document.head.appendChild(el);
      added.push(el);
      return el;
    };
    add("meta", { name: "description", content: description });
    add("link", { rel: "canonical", href: SITE + path });
    if (keywords) add("meta", { name: "keywords", content: keywords });
    if (og) {
      add("meta", { property: "og:type", content: "website" });
      add("meta", { property: "og:title", content: og.title });
      add("meta", { property: "og:description", content: og.description });
      add("meta", { property: "og:image", content: og.image });
    }
    if (jsonLd) {
      const s = add("script", { type: "application/ld+json" });
      s.textContent = JSON.stringify(jsonLd, null, 2);
    }
    return () => added.forEach(el => el.remove());
  }, [title, description, path, keywords, og, jsonLd]);
}
