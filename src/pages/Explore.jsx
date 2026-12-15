import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { P, districts, places, categories, festivals, distOf } from "../data/data";
import PageHero from "../components/PageHero";
import SectionNav from "../components/SectionNav";
import Icon, { ArrowFlat } from "../components/Icon";
import Faq from "../components/Faq";
import { DistrictCards } from "../components/Cards";
import catIcon from "../components/catIcon";
import usePageMeta from "../hooks/usePageMeta";

/* Wrap case-insensitive matches of q in <mark> */
function Highlight({ text, q }) {
  if (!q) return text;
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig");
  return text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

function PlaceCard({ p, q }) {
  const d = distOf(p.d);
  return (
    <article className="place">
      <div className="media">
        <div className="cats">{p.cats.slice(0, 2).map(c => <span key={c}>{c}</span>)}</div>
        <img loading="lazy" src={P(p.photo, 800, 560)} alt={`${p.name}, ${d.name} district, Sikkim`} />
      </div>
      <div className="body">
        <Link className="loc" to={`/explore/${d.slug}`}><Icon name="pin" />{d.name} · {d.region}</Link>
        <h3><Highlight text={p.name} q={q} /></h3>
        <p><Highlight text={p.desc} q={q} /></p>
        <div className="facts"><span><Icon name="car" />{p.dist}</span><span><Icon name="clock" />{p.time}</span></div>
      </div>
    </article>
  );
}

/* Search box + district select + category chips + results */
function PlaceSearch() {
  const [params] = useSearchParams();
  const [input, setInput] = useState(params.get("q") || "");
  const [district, setDistrict] = useState("");
  const [cat, setCat] = useState(params.get("cat") || "");

  useEffect(() => {
    if (params.get("q") || params.get("cat")) {
      document.getElementById("places")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [params]);

  const q = input.trim().toLowerCase();
  const res = places.filter(p => (!cat || p.cats.includes(cat)) && (!district || p.d === district) &&
    (!q || (p.name + " " + p.desc + " " + p.cats.join(" ") + " " + distOf(p.d).name).toLowerCase().includes(q)));
  const count = c => places.filter(p => p.cats.includes(c)).length;
  const reset = () => { setInput(""); setDistrict(""); setCat(""); };
  const runKey = `${cat}|${district}|${q}`; // cards fade in again whenever the filter changes

  return (
    <section className="section bg-sand" id="places" style={{ scrollMarginTop: 136 }}>
      <div className="container">
        <div className="sec-head split">
          <div><span className="eyebrow">Places to Visit</span><h2>Explore across <em className="accent">all of Sikkim.</em></h2></div>
          <p className="lead">Filter by district, interest or keyword — from high-altitude lakes to quiet monastery trails.</p>
        </div>
        <div className="search-panel" style={{ marginTop: 0 }}>
          <div className="search-input">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
            <input type="search" placeholder="Search places — e.g. lake, monastery, Pelling…" aria-label="Search places in Sikkim" value={input} onChange={e => setInput(e.target.value)} />
            <select aria-label="Filter by district" value={district} onChange={e => setDistrict(e.target.value)}>
              <option value="">All 6 districts</option>
              {districts.map(d => <option key={d.slug} value={d.slug}>{d.name}</option>)}
            </select>
          </div>
          <div className="chips" role="group" aria-label="Filter by category">
            <button className={`chip${cat === "" ? " active" : ""}`} onClick={() => setCat("")}>All <span className="n">{places.length}</span></button>
            {categories.map(c => (
              <button key={c} className={`chip${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>
                <Icon name={catIcon[c]} />{c} <span className="n">{count(c)}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="result-meta">
          <span>Showing <b style={{ color: "var(--ink)" }}>{res.length}</b> of {places.length} places
            {cat && <> in <b style={{ color: "var(--maroon)" }}>{cat}</b></>}{district && ` · ${distOf(district).name}`}</span>
          {(q || cat || district) && <button className="chip" onClick={reset}>Clear filters ✕</button>}
        </div>
        <div className="places">
          {res.length
            ? res.map(p => <PlaceCard key={`${runKey}-${p.d}-${p.name}`} p={p} q={input.trim()} />)
            : <div className="empty"><Icon name="search" /><h3>No places found</h3><p>Try a different keyword or clear the filters.</p></div>}
        </div>
      </div>
    </section>
  );
}

const SUBNAV = [
  ["districts", "6 Districts"],
  ["places", "Places"],
  ["seasons", "Seasons"],
  ["festivals", "Festivals"],
  ["itineraries", "Itineraries"],
  ["getting-here", "Transport"],
  ["flavours", "Food & Culture"],
  ["documents", "Permits"],
  ["tips", "Tips"],
  ["faq", "FAQ"],
];

const SEASONS = [
  {
    ic: "leaf",
    season: "Spring · Mar – May",
    temp: "12 °C – 22 °C",
    best: "Yumthang, Barsey, Shingba, Gangtok",
    desc: "Rhododendrons, primulas and orchids burst into bloom across Barsey, Shingba and the Orchidarium. Pleasant mornings in Gangtok and lively festivals like Saga Dawa."
  },
  {
    ic: "view",
    season: "Monsoon · Jun – Sep",
    temp: "15 °C – 23 °C",
    best: "Temi Tea Garden, Namchi, Gangtok",
    desc: "Lush emerald slopes, misty afternoons and waterfalls at full flow. Roads can see rain delays along NH-10 — check Live Conditions and keep flexible plans."
  },
  {
    ic: "mountain",
    season: "Autumn · Oct – Mid-Dec",
    temp: "8 °C – 18 °C",
    best: "All 6 districts · Kangchenjunga views",
    desc: "Peak visibility with crisp blue skies and golden sunrise views over Mt. Kangchenjunga. M.G. Marg glows with Dasain, Tihar lights and the Winter Carnival."
  },
  {
    ic: "snow",
    season: "Winter · Mid-Dec – Feb",
    temp: "3 °C – 12 °C",
    best: "Tsomgo, Nathu La, Zuluk, Lachung",
    desc: "Fresh snowfall blankets Tsomgo Lake, Zuluk, Yumthang and Zero Point, while Gangtok enjoys bright sunny afternoons and cosy heated rooms at our hotel."
  }
];

const ITINERARIES = [
  {
    km: "1 Day",
    ic: "compass",
    h: "Gangtok City & Monasteries",
    lead: "Ideal arrival or easy sightseeing day starting right from M.G. Marg.",
    items: [
      "Morning sunrise at Tashi View Point (≈ 8 km) & Enchey Monastery (≈ 3 km).",
      "Midday stroll through the Orchidarium (≈ 1.5 km) & Namgyal Institute of Tibetology (≈ 2.5 km).",
      "Afternoon Deorali Ropeway (≈ 2 km) & Banjhakri Falls (≈ 7 km).",
      "Evening cafés, shopping and dinner along M.G. Marg at your doorstep."
    ]
  },
  {
    km: "2–3 Days",
    ic: "mountain",
    h: "High Passes & Rumtek Circuit",
    lead: "Combine Gangtok's flagship high-altitude border excursion with heritage.",
    items: [
      "Day 1: Local Gangtok sights plus Rumtek Monastery (≈ 24 km) across the valley.",
      "Day 2: Early 7 am departure to Tsomgo Lake (≈ 39 km) & Nathu La Pass (≈ 56 km, Indian nationals with permit).",
      "Optional add-on: Continue past Kupup Lake (≈ 64 km) or Menmecho Lake (≈ 60 km) in Pakyong district.",
      "Return each evening to hot showers and rooftop dining at Hotel Golden Pagoda."
    ]
  },
  {
    km: "4–5 Days",
    ic: "car",
    h: "Gangtok + North Sikkim Snow Loop",
    lead: "Leave extra luggage at our hotel and travel light up the North Sikkim Highway.",
    items: [
      "Day 1–2: Gangtok sights & Tsomgo Lake / Nathu La.",
      "Day 3: Drive via Mangan (≈ 68 km), Singhik (≈ 72 km) & Naga Falls (≈ 82 km) to Lachung (≈ 120 km).",
      "Day 4: Yumthang Valley (≈ 144 km), Shingba Sanctuary & Zero Point (≈ 167 km); return or stay Lachen.",
      "Optional 2-night North extension for Gurudongmar Lake (≈ 175 km · 5,430 m)."
    ]
  },
  {
    km: "6–7 Days",
    ic: "cal",
    h: "Grand East, South & West Circuit",
    lead: "See tea gardens, giant statues, monasteries and Kangchenjunga sunrises.",
    items: [
      "Day 1–2: Gangtok, M.G. Marg, Rumtek & Tsomgo Lake / Nathu La.",
      "Day 3: Drive via Temi Tea Garden (≈ 47 km) to Ravangla Buddha Park (≈ 65 km) & Char Dham (≈ 78 km).",
      "Day 4–5: Westward to Pemayangtse (≈ 113 km), Rabdentse, Pelling Skywalk (≈ 117 km) & Khecheopalri (≈ 142 km).",
      "Day 6: Historic Yuksom (≈ 123 km) or quiet Soreng ridges (≈ 100 km) before returning via Melli/NH-10."
    ]
  }
];

const FLAVOURS = [
  {
    tag: "Sikkimese & Tibetan Kitchen",
    name: "Momos, Thukpa & Gundruk",
    desc: "Hand-folded steamed momos with fiery red-chilli dallay sauce, comforting thukpa noodle soup, phagshapa and fermented gundruk greens.",
    where: "Served fresh at our Rooftop Restaurant & along M.G. Marg"
  },
  {
    tag: "Tea & Mountain Brews",
    name: "Temi Tea & Traditional Tongba",
    desc: "Sikkim's single organic estate at Temi produces delicate floral first-flush teas; evenings bring warm millet tongba and local craft brews.",
    where: "Temi Tea Garden · Gangtok cafés & rooftop bar"
  },
  {
    tag: "Markets & Handicrafts",
    name: "Lal Bazaar & Thangka Art",
    desc: "Browse organic cardamom, churpi (hard mountain cheese), hand-woven Lepcha bags, prayer flags and bamboo crafts five minutes below M.G. Marg.",
    where: "Lal Bazaar (Kanchanjunga Shopping Complex) · 5 min walk"
  },
  {
    tag: "Responsible Mountain Travel",
    name: "Plastic-Free & Clean Sikkim",
    desc: "Single-use plastic water bottles are strictly prohibited in North Sikkim, Tsomgo and Lachung — carry a reusable steel or insulated bottle.",
    where: "Statewide · M.G. Marg is litter-free & smoke-free"
  }
];

const GUIDES = [
  { km: "124 km", ic: "plane", h: "By Air", items: [<><b>Bagdogra (IXB)</b> — main airport, 4–5 hrs by road.</>, <><b>Pakyong (PYG)</b> — 30 km, limited flights.</>, "Helicopter service Bagdogra–Gangtok (weather permitting)."] },
  { km: "120 km", ic: "train", h: "By Rail", items: [<><b>New Jalpaiguri (NJP)</b> — nearest major railhead.</>, "Pre-paid & shared taxis available outside the station.", "Allow 4–5 hrs to Gangtok."] },
  { km: "NH-10", ic: "car", h: "By Road", items: ["NH-10 via Sevoke, Teesta Bazaar & Rangpo.", "Shared jeeps from Siliguri SNT & Tenzing Norgay bus stand.", <>Check <Link to="/live-conditions" style={{ color: "var(--maroon)" }}>live road status</Link> in monsoon.</>] },
  { km: "Local", ic: "bus", h: "In Gangtok", items: ["M.G. Marg is pedestrian-only — explore on foot.", "Local taxis for sightseeing; day tours via registered operators.", "Ropeway from Deorali (≈ 2 km) for city views."] },
];

const DOCS = [
  ["Gangtok & most of Sikkim", [["ok", "No permit"], " Photo ID"], [["req", "Restricted Area Permit"]], "RAP/ILP at Rangpo or Melli check-post, Sikkim Tourism offices, or online with an e-visa."],
  ["Tsomgo Lake & Baba Mandir", [["req", "Protected Area Permit"]], [["warn", "PAP (groups via agent)"]], "Through a registered travel agent, usually a day in advance. Our travel desk can assist."],
  ["Nathu La Pass", [["req", "Permit · select days"]], [["req", "Not permitted"]], "Registered agent, photo ID & 2 photographs. Subject to weather and army clearance."],
  ["North Sikkim (Lachung, Yumthang, Lachen, Gurudongmar)", [["req", "Protected Area Permit"]], [["warn", "PAP — Gurudongmar not permitted"]], "Registered agent with a local permitted vehicle; travel in groups."],
  ["Zuluk & Old Silk Route", [["req", "Permit from Rongli"]], [["req", "Restricted"]], "Via registered agent / Rongli SDM office, with local vehicle."],
  ["Goecha La / Dzongri trek", [["req", "Trek permit"]], [["req", "Trek permit + RAP"]], "From Yuksom with a registered trekking agency and guide."],
];
const Pills = ({ v }) => v.map((x, i) => (typeof x === "string" ? x : <span key={i} className={`pill ${x[0]}`}>{x[1]}</span>));

const TIPS = [
  ["Pack in layers", "Gangtok can be warm at noon and chilly by night; high passes are freezing year-round. Bring a warm jacket, gloves and sunglasses."],
  ["Start early", "Mountain weather clears in the morning and clouds roll in by afternoon. Leave for Tsomgo and viewpoints at dawn."],
  ["Carry cash", "ATMs and card machines are scarce in North Sikkim and on the Silk Route. Withdraw cash in Gangtok."],
  ["Acclimatise", "Ascend gradually to places above 3,500 m, drink plenty of water and avoid alcohol on high-altitude days."],
  ["Respect M.G. Marg rules", "No littering, spitting or smoking on the promenade — fines apply. Sikkim is also strict about plastic use."],
  ["Monastery etiquette", "Walk clockwise around stupas and prayer wheels, dress modestly and ask before photographing monks."],
  ["Plan for monsoon", "June–September can bring landslides. Keep buffer days and check our live roads page."],
  ["Use local taxis", "Outside vehicles are restricted in some areas; book permitted local taxis through a registered operator."],
  ["Taste Sikkim", "Try momos, thukpa, gundruk, sel roti, churpi and a cup of Temi tea — our rooftop serves them all."],
];

const STAY_TICKS = [
  "Stay on M.G. Marg to walk to restaurants, shops and taxi stands.",
  "Keep your Gangtok room when you head north — leave extra luggage with us.",
  "Book early for Oct–Dec and Mar–May peak seasons.",
];

export default function Explore() {
  usePageMeta({
    title: "Explore Sikkim — Gangtok & 6 Districts Travel Guide | Hotel Golden Pagoda",
    description: "A complete guide to Gangtok and Sikkim from M.G. Marg: 6 districts, 42 places to visit, best seasons, itineraries, festivals, permits, local food, transport and FAQs.",
    path: "/explore",
  });
  return (
    <main id="main">
      <PageHero
        img="/westSikkimPhoto/Base-Camp.webp"
        alt="Prayer flags against snow-capped peaks in Sikkim"
        crumbs={[{ label: "Explore Sikkim" }]}
        eyebrow="The Golden Pagoda Guide"
        lead="Six districts, one small Himalayan state — from sacred lakes at 5,000 m to tea gardens, orchid conservatories and Lepcha villages. Start your journey on M.G. Marg."
      >Explore Gangtok <em>&amp; all of Sikkim.</em></PageHero>

      <section style={{ paddingBottom: 34 }}>
        <div className="container">
          <div className="facts-bar">
            <div><span>Regions covered</span><b>6 Districts</b></div>
            <div><span>Curated guide</span><b>{places.length} Attractions</b></div>
            <div><span>Hotel base</span><b>1,650 m · M.G. Marg</b></div>
            <div><span>Trip planning</span><b>Permits &amp; Travel Desk</b></div>
          </div>
        </div>
      </section>

      <SectionNav items={SUBNAV} label="Guide sections" />

      <section className="section" id="districts" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">All 6 Districts</span><h2>Choose your <em className="accent">corner of Sikkim.</em></h2></div>
            <p className="lead">Each district has its own landscapes, people and festivals. Tap a district card or read the full district-wise breakdown below for distances, seasons, routes and permits.</p>
          </div>
          <DistrictCards />

          <div className="sec-head split" style={{ marginTop: 72, marginBottom: 34 }}>
            <div><span className="eyebrow">District-Wise Full Directory</span><h3>All 6 districts at a <em className="accent">glance.</em></h3></div>
            <p className="lead">Quick taxi distances, best season, and must-see stops from Hotel Golden Pagoda.</p>
          </div>
          <div className="dist-dir">
            {districts.map((d, i) => {
              const dPlaces = places.filter(p => p.d === d.slug);
              const top = dPlaces.slice(0, 4);
              const more = dPlaces.length - top.length;
              return (
                <article className={`dist-card reveal d${(i % 2) + 1}`} key={d.slug}>
                  <div className="dist-top">
                    <div>
                      <span className="dist-reg">{d.region}</span>
                      <h3>{d.name} District</h3>
                    </div>
                    <span className={`pill ${d.permitTone}`}>{d.permitBadge}</span>
                  </div>
                  <p className="dist-best"><b>Best for:</b> {d.bestFor}</p>
                  <div className="dist-specs">
                    <div><span>By Taxi</span><b>{d.distance}</b></div>
                    <div><span>Drive Time</span><b>{d.travelTime}</b></div>
                    <div><span>Ideal Stay</span><b>{d.stayPlanShort}</b></div>
                    <div><span>Best Season</span><b>{d.bestSeasonShort}</b></div>
                  </div>
                  <div className="dist-spots">
                    <span>Top highlights</span>
                    <div className="dist-tags">
                      {top.map(p => <span key={p.name}>{p.name}</span>)}
                      {more > 0 && <span className="more">+{more} more</span>}
                    </div>
                  </div>
                  <div className="dist-foot">
                    <Link className="link-arrow" to={`/explore/${d.slug}`}>
                      Explore {d.name} ({dPlaces.length} places) <ArrowFlat />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <PlaceSearch />

      <section className="section" id="seasons" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Best Time to Visit</span><h2>Four seasons in <em className="accent">the Himalaya.</em></h2></div>
            <p className="lead">Every month brings a different Sikkim — from spring rhododendrons and winter snow to crystal-clear autumn horizons.</p>
          </div>
          <div className="grid g4">
            {SEASONS.map((s, i) => (
              <div className={`value season-card reveal d${i + 1}`} key={s.season}>
                <div className="ic"><Icon name={s.ic} /></div>
                <span className="season-temp">{s.temp}</span>
                <h3>{s.season}</h3>
                <p style={{ fontSize: ".92rem", color: "var(--muted)" }}>{s.desc}</p>
                <div className="season-best"><b>Best for:</b> {s.best}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ink" id="festivals" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Festivals &amp; Events</span><h2>A calendar full of <em style={{ color: "var(--gold-l)" }}>colour.</em></h2></div>
            <p className="lead" style={{ color: "rgba(255,255,255,.7)" }}>Buddhist, Hindu, Lepcha and Limboo traditions make Sikkim one of India's most festive states. Lunar dates change every year — ask our front desk for this year's dates.</p>
          </div>
          <div className="fest-wrap">
            {festivals.map((f, i) => (
              <div className={`fest reveal d${(i % 4) + 1}`} key={f.name}><span className="m">{f.m}</span><h3>{f.name}</h3><p>{f.desc}</p><span className="where"><Icon name="pin" />{f.where}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand" id="itineraries" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Sample Routes</span><h2>Suggested trips from <em className="accent">M.G. Marg.</em></h2></div>
            <Link className="btn btn-ghost" to="/contact">Plan With Our Travel Desk <ArrowFlat /></Link>
          </div>
          <div className="grid g2">
            {ITINERARIES.map((it, i) => (
              <div className={`guide-card reveal d${(i % 2) + 1}`} key={it.h}>
                <span className="km">{it.km}</span>
                <div className="ic"><Icon name={it.ic} /></div>
                <h3>{it.h}</h3>
                <p style={{ fontSize: ".94rem", color: "var(--ink-2)", marginBottom: 14 }}>{it.lead}</p>
                <ul>{it.items.map((step, k) => <li key={k}>{step}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="getting-here" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Accommodation &amp; Transportation</span><h2>Getting here &amp; <em className="accent">getting around.</em></h2></div>
            <p className="lead">Gangtok has no railway station and a small airport, so most journeys end with a scenic drive along the Teesta river.</p>
          </div>
          <div className="grid g4">
            {GUIDES.map((g, i) => (
              <div className={`guide-card reveal d${i + 1}`} key={g.h}>
                <span className="km">{g.km}</span><div className="ic"><Icon name={g.ic} /></div><h3>{g.h}</h3>
                <ul>{g.items.map((it, k) => <li key={k}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="split" style={{ marginTop: 80 }}>
            <div className="media reveal" style={{ aspectRatio: "16/11", borderRadius: "var(--r-l)" }}><img loading="lazy" src="/hotel/queen/IMG_7222.webp" alt="Sunny guest room overlooking Gangtok at Hotel Golden Pagoda" /></div>
            <div className="reveal d2">
              <span className="eyebrow">Where to stay</span>
              <h3 style={{ fontSize: "clamp(1.8rem,3vw,2.4rem)" }}>Base yourself in Gangtok, branch out from there.</h3>
              <p>Most visitors spend 2–3 nights in Gangtok for local sightseeing, Tsomgo Lake and Nathu La, then overnight in Lachung or Lachen for North Sikkim, and Pelling or Ravangla for the west and south.</p>
              <ul className="ticks" style={{ listStyle: "none", padding: 0, margin: "20px 0 28px" }}>
                {STAY_TICKS.map(t => (
                  <li key={t} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                    <span style={{ width: 18, color: "var(--maroon)", flex: "none" }}><Icon name="check" /></span>{t}
                  </li>
                ))}
              </ul>
              <Link className="btn" to="/rooms">See Our Rooms</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-ink" id="flavours" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Local Life</span><h2>Flavours, markets &amp; <em style={{ color: "var(--gold-l)" }}>mountain etiquette.</em></h2></div>
            <p className="lead" style={{ color: "rgba(255,255,255,.72)" }}>From steaming momos and Temi first-flush tea to plastic-free Himalayan valleys — a quick primer on living like a local in Sikkim.</p>
          </div>
          <div className="fest-wrap">
            {FLAVOURS.map((f, i) => (
              <div className={`fest reveal d${(i % 4) + 1}`} key={f.name}>
                <span className="m">{f.tag}</span>
                <h3>{f.name}</h3>
                <p>{f.desc}</p>
                <span className="where"><Icon name="pin" />{f.where}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand" id="documents" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Documents Guidelines</span><h2>Permits &amp; papers, <em className="accent">simplified.</em></h2></div>
            <p className="lead">Parts of Sikkim border China, Nepal and Bhutan, so some areas need permits. Carry an original photo ID (Voter ID, Passport or Driving Licence) and passport-size photographs.</p>
          </div>
          <table className="doc-table reveal">
            <thead><tr><th>Destination</th><th>Indian nationals</th><th>Foreign nationals</th><th>How to get it</th></tr></thead>
            <tbody>
              {DOCS.map(([dest, indian, foreign, how]) => (
                <tr key={dest}><td>{dest}</td><td><Pills v={indian} /></td><td><Pills v={foreign} /></td><td>{how}</td></tr>
              ))}
            </tbody>
          </table>
          <div className="alert-strip" style={{ marginTop: 24, marginBottom: 0 }}>
            <Icon name="info" />
            <div>
              <b>Important ID note for Protected Area Permits</b>
              <p>PAN cards are not accepted at army/police permit check-posts, and Aadhaar alone is often declined for Nathu La and North Sikkim. Carry your original Passport, Voter ID, or Driving Licence (plus birth certificate/school ID for children) and 2–4 passport-size photos, submitted at least 24 hours in advance.</p>
            </div>
          </div>
          <p style={{ fontSize: ".85rem", color: "var(--muted)", marginTop: 16 }}>Rules change periodically — please confirm the latest requirements with Sikkim Tourism or our travel desk before travelling.</p>
        </div>
      </section>

      <section className="section" id="tips" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head center"><span className="eyebrow">Smart Tips</span><h2>Travel like a local</h2></div>
          <div className="tips">
            {TIPS.map(([h, p], i) => <div className={`tip reveal d${(i % 3) + 1}`} key={h}><h3>{h}</h3><p>{p}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section bg-sand" id="faq" style={{ scrollMarginTop: 136 }}>
        <div className="container">
          <div className="sec-head center"><span className="eyebrow">Frequently Asked Questions</span><h2>Good to know before you go</h2></div>
          <Faq />
        </div>
      </section>
    </main>
  );
}
