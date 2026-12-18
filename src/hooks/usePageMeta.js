import { useEffect } from "react";

const SITE = "https://www.hotelgoldenpagoda.com";
const DEFAULT_OG_IMAGE = `${SITE}/hotel/facade/IMG_6882-1920.webp`;

const absUrl = url => {
  if (!url) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE}${url.startsWith("/") ? url : `/${url}`}`;
};

/* Per-page <title>, meta description, canonical, robots, Open Graph, Twitter Card, and JSON-LD.
   Everything added is cleaned up when the route unmounts. */
export default function usePageMeta({
  title,
  description,
  path = "/",
  keywords,
  robots = "index, follow",
  og,
  breadcrumbs,
  jsonLd,
}) {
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

    const canonicalUrl = `${SITE}${path === "/" ? "/" : path}`;
    const ogTitle = og?.title || title;
    const ogDesc = og?.description || description;
    const ogImage = absUrl(og?.image);

    document.querySelectorAll('meta[name="description"]').forEach(n => n.remove());
    add("meta", { name: "description", content: description });
    add("meta", { name: "robots", content: robots });
    add("link", { rel: "canonical", href: canonicalUrl });
    if (keywords) add("meta", { name: "keywords", content: keywords });

    // Open Graph
    add("meta", { property: "og:type", content: og?.type || "website" });
    add("meta", { property: "og:site_name", content: "Hotel Golden Pagoda" });
    add("meta", { property: "og:title", content: ogTitle });
    add("meta", { property: "og:description", content: ogDesc });
    add("meta", { property: "og:url", content: canonicalUrl });
    add("meta", { property: "og:image", content: ogImage });

    // Twitter / X Card
    add("meta", { name: "twitter:card", content: "summary_large_image" });
    add("meta", { name: "twitter:title", content: ogTitle });
    add("meta", { name: "twitter:description", content: ogDesc });
    add("meta", { name: "twitter:image", content: ogImage });

    // JSON-LD: page schema + optional BreadcrumbList
    const schemas = [];
    if (jsonLd) schemas.push(jsonLd);
    if (breadcrumbs?.length) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: b.name,
          item: b.path ? `${SITE}${b.path}` : canonicalUrl,
        })),
      });
    }
    schemas.forEach(schema => {
      const s = add("script", { type: "application/ld+json" });
      s.textContent = JSON.stringify(schema);
    });

    return () => added.forEach(el => el.remove());
  }, [title, description, path, keywords, robots, og, breadcrumbs, jsonLd]);
}
