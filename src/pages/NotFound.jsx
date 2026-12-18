import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { ArrowFlat } from "../components/Icon";
import usePageMeta from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({
    title: "Page Not Found | Hotel Golden Pagoda, Gangtok",
    description: "The requested page could not be found. Explore rooms, M.G. Marg hotel details, or Sikkim travel guides at Hotel Golden Pagoda.",
    path: "/404",
    robots: "noindex, follow",
  });

  return (
    <main id="main">
      <PageHero
        img="/hotel/facade/IMG_6882.webp"
        alt="Hotel Golden Pagoda on M.G. Marg, Gangtok"
        crumbs={[{ label: "404" }]}
        eyebrow="Page Not Found"
        lead="The page you're looking for may have moved or the link may be outdated."
      >We couldn&apos;t find <em>that page.</em></PageHero>

      <section className="section">
        <div className="container center" style={{ maxWidth: 680 }}>
          <h2 style={{ marginBottom: 14 }}>Continue exploring Hotel Golden Pagoda</h2>
          <p className="lead" style={{ marginBottom: 32 }}>Choose one of our main sections below to browse rooms, check local distances, or plan your Sikkim itinerary.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <Link className="btn" to="/">Return Home <ArrowFlat /></Link>
            <Link className="btn btn-ghost" to="/rooms">Browse Rooms</Link>
            <Link className="btn btn-ghost" to="/explore">Explore Sikkim</Link>
            <Link className="btn btn-ghost" to="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
