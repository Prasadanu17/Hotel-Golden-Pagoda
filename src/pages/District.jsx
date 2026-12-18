import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { imageSet, districts, places } from "../data/data";
import PageHero from "../components/PageHero";
import SectionNav from "../components/SectionNav";
import Icon, { ArrowFlat } from "../components/Icon";
import { BookLink } from "../components/Booking";
import catIcon from "../components/catIcon";
import usePageMeta from "../hooks/usePageMeta";

export default function District() {
  const { slug } = useParams();
  const d = districts.find(x => x.slug === slug);
  if (!d) return <Navigate to="/explore" replace />;
  return <DistrictPage key={d.slug} d={d} />;
}

const pad2 = n => String(n).padStart(2, "0");

function DistrictPage({ d }) {
  const spots = places.filter(p => p.d === d.slug);
  const cats = [...new Set(spots.flatMap(p => p.cats))];
  const [cat, setCat] = useState("");
  const shown = spots.filter(p => !cat || p.cats.includes(cat));
  const navItems = useMemo(() => [
    ["overview", "Overview"],
    ["places", `Places (${spots.length})`],
    ["plan", "Routes & Permits"],
    ["tips", "Travel Tips"],
    ["all-districts", "All 6 Districts"],
  ], [d.slug, spots.length]);

  usePageMeta({
    title: `${d.name} District, ${d.region} — Complete Guide & Places to Visit | Hotel Golden Pagoda`,
    description: `Complete guide to ${d.name} district (${d.region}) from M.G. Marg, Gangtok: ${spots.length} attractions, road distances, best seasons, itineraries, permit rules and travel tips.`,
    path: `/explore/${d.slug}`,
    og: { image: imageSet(d.hero || d.photo).src },
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Explore Sikkim", path: "/explore" }, { name: d.name }],
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: `${d.name} District, Sikkim`,
      description: d.intro,
      url: `https://www.hotelgoldenpagoda.com/explore/${d.slug}`,
    },
  });

  return (
    <main id="main">
      <PageHero
        img={d.hero || d.photo} alt={`${d.name} district, Sikkim`}
        crumbs={[{ to: "/explore", label: "Explore Sikkim" }, { label: d.name }]}
        eyebrow={d.region} lead={d.intro}
      >{d.name} <em>District</em></PageHero>

      <section style={{ paddingBottom: 34 }}>
        <div className="container">
          <div className="facts-bar">
            <div><span>Headquarters</span><b>{d.hq}</b></div>
            <div><span>From our hotel</span><b>{d.distance}</b></div>
            <div><span>Altitude</span><b>{d.altitude}</b></div>
            <div><span>Best for</span><b>{d.bestFor}</b></div>
          </div>
        </div>
      </section>

      <SectionNav items={navItems} label={`${d.name} guide sections`} />

      <section className="section" id="overview" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split" style={{ marginBottom: 30 }}>
            <div>
              <span className="eyebrow">District Overview · {d.region}</span>
              <h2>Inside <em className="accent">{d.name} District.</em></h2>
            </div>
            <Link className="btn btn-ghost" to="/live-conditions">Check Weather &amp; Roads <ArrowFlat /></Link>
          </div>
          <p className="lead" style={{ maxWidth: 880, color: "var(--ink-2)" }}>{d.overview}</p>

          <div className="dist-meta-strip">
            <div className="dist-meta-box"><span>Drive Time</span><b>{d.travelTime}</b></div>
            <div className="dist-meta-box"><span>Best Season</span><b>{d.bestSeasonShort}</b></div>
            <div className="dist-meta-box"><span>Ideal Stay</span><b>{d.stayPlanShort}</b></div>
            <div className="dist-meta-box"><span>Permit Status</span><span className={`pill ${d.permitTone}`} style={{ marginTop: 4 }}>{d.permitBadge}</span></div>
          </div>

          <div className="grid g4">
            {d.highlights.map(([ic, title, desc], i) => (
              <div className={`value reveal d${i + 1}`} key={title}>
                <div className="ic"><Icon name={ic} /></div>
                <h3>{title}</h3>
                <p style={{ fontSize: ".95rem", color: "var(--ink-2)", margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand" id="places" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Places to visit · {spots.length} Curated Spots</span><h2>Discover <em className="accent">{d.name}</em></h2></div>
            <Link className="link-arrow" to="/explore#places">Search all {places.length} Sikkim places <ArrowFlat /></Link>
          </div>
          <div className="chips" style={{ margin: "0 0 40px" }}>
            <button className={`chip${cat === "" ? " active" : ""}`} onClick={() => setCat("")}>All places <span className="n">{spots.length}</span></button>
            {cats.map(c => <button key={c} className={`chip${cat === c ? " active" : ""}`} onClick={() => setCat(c)}><Icon name={catIcon[c]} />{c}</button>)}
          </div>
          <div className="places" key={cat}>
            {shown.map((p, i) => (
              <article className="place" style={{ animationDelay: `${Math.min(i, 8) * 40}ms`, ...(i >= 6 ? { contentVisibility: "auto", containIntrinsicSize: "360px 420px" } : {}) }} key={p.name}>
                <div className="media zoom">
                  <div className="cats">{p.cats.slice(0, 2).map(c => <span key={c}>{c}</span>)}</div>
                  <img {...imageSet(p.photo)} loading="lazy" decoding="async" sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 30vw" alt={`${p.name}, ${d.name}, Sikkim`} />
                </div>
                <div className="body">
                  <span className="loc">{pad2(i + 1)} / {pad2(shown.length)}</span>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  {p.permit && <span className="pill req" style={{ alignSelf: "flex-start", marginBottom: 12 }}>{p.permit}</span>}
                  <div className="facts">
                    <span><Icon name="car" />{p.dist}</span>
                    <span><Icon name="clock" />{p.time}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="plan" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div>
              <span className="eyebrow">Routes, Seasons &amp; Permits</span>
              <h2>Planning your <em className="accent">{d.name} trip.</em></h2>
            </div>
            <Link className="link-arrow" to="/contact">Plan With Our Travel Desk <ArrowFlat /></Link>
          </div>
          <div className="grid g2">
            <div className="guide-card reveal d1">
              <span className="km">{d.stayPlanShort}</span>
              <div className="ic"><Icon name="compass" /></div>
              <h3>Suggested Itinerary</h3>
              <p style={{ fontSize: ".98rem", color: "var(--ink-2)", marginBottom: 14, fontWeight: 500 }}>{d.stayPlan}</p>
              <ul>{d.itinerary.map((step, k) => <li key={k}>{step}</li>)}</ul>
            </div>
            <div className="guide-card reveal d2">
              <span className="km">{d.distance.split(" (")[0]}</span>
              <div className="ic"><Icon name="car" /></div>
              <h3>Getting There from M.G. Marg</h3>
              <p style={{ fontSize: ".98rem", color: "var(--ink-2)", marginBottom: 14, fontWeight: 500 }}>{d.travelTime}</p>
              <p style={{ fontSize: "1rem", color: "var(--ink-2)", margin: 0 }}>{d.howToReach}</p>
            </div>
            <div className="guide-card reveal d1">
              <span className="km">{d.hq}</span>
              <div className="ic"><Icon name="mountain" /></div>
              <h3>Best Season &amp; Climate</h3>
              <p style={{ fontSize: ".98rem", color: "var(--ink-2)", marginBottom: 14, fontWeight: 500 }}>{d.bestSeasonShort}</p>
              <p style={{ fontSize: "1rem", color: "var(--ink-2)", margin: 0 }}>{d.bestSeason}</p>
            </div>
            <div className="guide-card reveal d2">
              <div className="ic"><Icon name="shield" /></div>
              <h3>Permits &amp; Entry Rules</h3>
              <p style={{ marginBottom: 14 }}><span className={`pill ${d.permitTone}`}>{d.permitBadge}</span></p>
              <p style={{ fontSize: "1rem", color: "var(--ink-2)", marginBottom: 16 }}>{d.permit}</p>
              <Link className="link-arrow" to="/explore#documents">See Full Sikkim Permit Table <ArrowFlat /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand" id="tips" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head center">
            <span className="eyebrow">Good to Know</span>
            <h2>Practical tips for <em className="accent">{d.name}</em></h2>
          </div>
          <div className="tips two">
            {d.tips.map(([h, p], i) => (
              <div className={`tip reveal d${(i % 2) + 1}`} key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ink tight" id="all-districts" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head center" style={{ marginBottom: 34 }}><span className="eyebrow">All 6 districts</span><h2>Keep exploring Sikkim</h2></div>
          <div className="d-switch">
            {districts.map(x => (
              <Link key={x.slug} to={`/explore/${x.slug}`} className={x.slug === d.slug ? "current" : ""}>
                <img {...imageSet(x.photo)} loading="lazy" decoding="async" sizes="(max-width: 700px) 45vw, 160px" alt="" />{x.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="cta-band reveal">
            <img {...imageSet("/hotel/facade/IMG_6882.webp")} loading="lazy" decoding="async" sizes="100vw" alt="" />
            <div className="row">
              <div><span className="eyebrow" style={{ color: "var(--gold-l)" }}>Start from M.G. Marg</span><h2>Make Gangtok your base camp.</h2><p>Our travel desk plans permits, cabs and day trips across all six districts.</p></div>
              <div className="actions"><BookLink className="btn btn-gold">Book Your Stay</BookLink><Link className="btn btn-light" to="/contact">Plan a Trip</Link></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
