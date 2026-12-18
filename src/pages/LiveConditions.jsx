import { useCallback, useEffect, useState } from "react";
import { liveLocations as L, roads } from "../data/data";
import PageHero from "../components/PageHero";
import Icon from "../components/Icon";
import usePageMeta from "../hooks/usePageMeta";

/* =========================================================
   Live Disaster, Weather & Road Conditions
   Weather: Open-Meteo (free, CORS-enabled, no key).
   Rain-alert levels follow IMD 24-hr rainfall categories.
   ========================================================= */
const W = {
  sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  part: '<path d="M8 3v1.5M3.2 5.2l1 1M2 10h1.5M12.8 5.2l-1 1"/><path d="M5.3 11.5A3.5 3.5 0 1 1 11.6 8"/><path d="M17.5 21H9a4 4 0 1 1 .9-7.9A5 5 0 0 1 19.6 14 3.5 3.5 0 0 1 17.5 21z"/>',
  cloud: '<path d="M17.5 19H8a5 5 0 1 1 1.3-9.8A6 6 0 0 1 20.8 12 3.5 3.5 0 0 1 17.5 19z"/>',
  fog: '<path d="M4 14h16M3 18h14M7 22h12"/><path d="M17.5 10H8a4 4 0 0 1 9.6-2.5"/>',
  rain: '<path d="M17.5 15H8a5 5 0 1 1 1.3-9.8A6 6 0 0 1 20.8 8 3.5 3.5 0 0 1 17.5 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  snow: '<path d="M17.5 14H8a5 5 0 1 1 1.3-9.8A6 6 0 0 1 20.8 7 3.5 3.5 0 0 1 17.5 14z"/><path d="M8 18h.01M12 18h.01M16 18h.01M10 21h.01M14 21h.01"/>',
  storm: '<path d="M17.5 14H8a5 5 0 1 1 1.3-9.8A6 6 0 0 1 20.8 7 3.5 3.5 0 0 1 17.5 14z"/><path d="M13 14l-3 4h4l-3 4"/>',
};
const WxIcon = ({ k }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" dangerouslySetInnerHTML={{ __html: W[k] }} />;

const wmo = c => {
  if (c === 0) return ["Clear sky", "sun"];
  if (c <= 2) return ["Partly cloudy", "part"];
  if (c === 3) return ["Overcast", "cloud"];
  if (c === 45 || c === 48) return ["Fog", "fog"];
  if (c >= 51 && c <= 57) return ["Drizzle", "rain"];
  if ((c >= 61 && c <= 67) || (c >= 80 && c <= 82)) return [c >= 65 || c === 82 ? "Heavy rain" : "Rain", "rain"];
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return ["Snow", "snow"];
  if (c >= 95) return ["Thunderstorm", "storm"];
  return ["—", "cloud"];
};

// IMD 24-hr rainfall categories (mm)
const rainLevel = mm => mm >= 204.5 ? 3 : mm >= 115.6 ? 2 : mm >= 64.5 ? 1 : 0;

function RiskChip({ mm, snow }) {
  const lv = rainLevel(mm);
  if (lv >= 2) return <span className="risk high">Very heavy rain risk</span>;
  if (lv === 1) return <span className="risk mod">Heavy rain risk</span>;
  if (snow >= 5) return <span className="risk mod">Snowfall {Math.round(snow)} cm</span>;
  return <span className="risk low">Normal</span>;
}

const day = s => new Date(s + "T00:00").toLocaleDateString("en-IN", { weekday: "short" });

function buildAdvisory(data) {
  const issues = [];
  data.forEach((d, i) => {
    const maxRain = Math.max(...d.daily.precipitation_sum.slice(0, 3));
    const maxSnow = Math.max(...d.daily.snowfall_sum.slice(0, 3));
    const lv = rainLevel(maxRain);
    if (lv) issues.push({ lv: lv + 1, t: `${["", "Heavy", "Very heavy", "Extremely heavy"][lv]} rainfall (${Math.round(maxRain)} mm) forecast at ${L[i].name}`, s: "Landslide and road-block risk — keep buffer time and check official bulletins." });
    if (maxSnow >= 5) issues.push({ lv: 1, t: `Snowfall of ~${Math.round(maxSnow)} cm forecast at ${L[i].name}`, s: "High-altitude roads and permits may be suspended; carry warm gear and confirm with your operator." });
    if (d.current.weather_code >= 95) issues.push({ lv: 2, t: `Thunderstorm activity now at ${L[i].name}`, s: "Avoid exposed ridges and river banks until it passes." });
  });
  return issues.sort((a, b) => b.lv - a.lv);
}

function Alerts({ state, data }) {
  if (state === "loading" && !data) {
    return (
      <div className="alert-strip"><Icon name="info" /><div><b className="skeleton">Loading advisory</b><p className="skeleton">Checking rainfall and snowfall forecasts across Sikkim…</p></div></div>
    );
  }
  if (state === "error") {
    return (
      <div className="alert-strip"><Icon name="info" /><div><b>We couldn't reach the live weather service right now.</b><p>Please try again shortly, or check the official IMD Gangtok and SSDMA bulletins linked below.</p></div></div>
    );
  }
  const issues = buildAdvisory(data);
  const cls = ["green", "", "orange", "red", "red"];
  return (
    <>
      {issues.length
        ? issues.slice(0, 4).map((x, i) => <div key={i} className={`alert-strip ${cls[x.lv]}`}><Icon name="alert" /><div><b>{x.t}</b><p>{x.s}</p></div></div>)
        : <div className="alert-strip green"><Icon name="check" /><div><b>No significant weather risk forecast across Sikkim for the next 72 hours.</b><p>Conditions look favourable for sightseeing. Official alerts from IMD and SSDMA always take precedence — see links below.</p></div></div>}
      <p style={{ fontSize: ".8rem", color: "var(--muted)", margin: "-14px 0 0" }}>Automated advisory based on forecast rainfall (IMD categories) and snowfall. Not an official warning.</p>
    </>
  );
}

function WeatherCard({ l, d }) {
  const c = d.current, dl = d.daily, [label, icon] = wmo(c.weather_code);
  const rainToday = dl.precipitation_sum[0], snowToday = dl.snowfall_sum[0];
  return (
    <article className={`wx ${l.feature ? "feature" : ""}`}>
      <div className="top-row"><div><h3>{l.name}</h3><span className="sub">{l.sub}</span></div><span className="wico"><WxIcon k={icon} /></span></div>
      <div className="temp">{Math.round(c.temperature_2m)}°</div>
      <div className="cond">{label} · feels {Math.round(c.apparent_temperature)}°</div>
      <RiskChip mm={rainToday} snow={snowToday} />
      <div className="mini">
        <div><span>Hi / Lo</span><b>{Math.round(dl.temperature_2m_max[0])}° / {Math.round(dl.temperature_2m_min[0])}°</b></div>
        <div><span>Rain</span><b>{rainToday.toFixed(1)} mm</b></div>
        <div><span>Wind</span><b>{Math.round(c.wind_speed_10m)} km/h</b></div>
      </div>
    </article>
  );
}

function FiveDayOutlook({ dl }) {
  return (
    <div className="wx-outlook">
      <div className="wx-outlook-head">
        <div>
          <span className="sub">5-Day Outlook</span>
          <h3>Gangtok · M.G. Marg</h3>
        </div>
        <span>Daily highs &amp; lows</span>
      </div>
      <div className="wx-outlook-grid">
        {dl.time.map((t, k) => {
          const [cond, icon] = wmo(dl.weather_code[k]);
          return (
            <div key={t}>
              <b>{k ? day(t) : "Today"}</b>
              <WxIcon k={icon} />
              <small>{cond}</small>
              <span>{Math.round(dl.temperature_2m_max[k])}° / {Math.round(dl.temperature_2m_min[k])}°</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const ROAD_LABEL = { open: "Open", caution: "Caution", closed: "Closed" };

const SOURCES = [
  ["https://mausam.imd.gov.in/gangtok/", "IMD — Met Centre Gangtok", "District forecasts, nowcasts & colour-coded weather warnings for Sikkim.", "India Meteorological Department ↗"],
  ["https://sachet.ndma.gov.in/", "NDMA SACHET", "National common-alerting platform for live disaster alerts by state.", "National Disaster Mgmt. Authority ↗"],
  ["https://ssdma.nic.in/", "Sikkim SDMA", "State disaster-management advisories, landslide and flood updates.", "Govt. of Sikkim ↗"],
  ["https://sikkimtourism.gov.in/", "Sikkim Tourism", "Permit information and official travel notices for visitors.", "Dept. of Tourism ↗"],
];
const HELPLINES = [["112", "National emergency"], ["108", "Ambulance"], ["1070", "State disaster control room"], ["1077", "District disaster control room"]];

const CACHE_KEY = "hgp_live_wx_v1";
const CACHE_TTL_MS = 5 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;

function readWeatherCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() - parsed.ts > CACHE_TTL_MS || !Array.isArray(parsed.data)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export default function LiveConditions() {
  usePageMeta({
    title: "Live Weather, Disaster Alerts & Road Conditions in Sikkim | Hotel Golden Pagoda",
    description: "Live weather forecasts for Gangtok, Tsomgo, Nathu La, Lachung and all 6 Sikkim districts, plus disaster alerts and road conditions from official sources.",
    path: "/live-conditions",
    og: { image: "/mangan/Kala-Patthar-1200.webp" },
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Live Conditions" }],
  });

  const [state, setState] = useState("loading"); // loading | ok | error
  const [data, setData] = useState(null);
  const [updated, setUpdated] = useState("Fetching live data…");

  const load = useCallback(async (signal, force = false) => {
    if (!force) {
      const cached = readWeatherCache();
      if (cached) {
        setData(cached.data);
        setState("ok");
        setUpdated("Live · updated " + new Date(cached.ts).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) + " IST");
        return;
      }
    }
    const url = "https://api.open-meteo.com/v1/forecast?" + new URLSearchParams({
      latitude: L.map(l => l.lat).join(","), longitude: L.map(l => l.lon).join(","),
      current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,precipitation",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,snowfall_sum",
      timezone: "Asia/Kolkata", forecast_days: "5",
    });
    setUpdated("Fetching live data…");
    const timeoutCtrl = new AbortController();
    const timer = setTimeout(() => timeoutCtrl.abort(), FETCH_TIMEOUT_MS);
    const onParentAbort = () => timeoutCtrl.abort();
    signal?.addEventListener("abort", onParentAbort, { once: true });
    try {
      const res = await fetch(url, { signal: timeoutCtrl.signal });
      if (!res.ok) throw new Error(res.status);
      let json = await res.json();
      if (!Array.isArray(json)) json = [json];
      const ts = Date.now();
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts, data: json })); } catch {}
      setData(json); setState("ok");
      setUpdated("Live · updated " + new Date(ts).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) + " IST");
    } catch (e) {
      if (signal?.aborted) return;
      setState("error"); setData(null);
      setUpdated("Live data unavailable");
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onParentAbort);
    }
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    load(ctrl.signal);
    const t = setInterval(() => load(ctrl.signal, true), 15 * 60 * 1000);
    return () => { ctrl.abort(); clearInterval(t); };
  }, [load]);

  return (
    <main id="main">
      <PageHero
        img="/mangan/Kala-Patthar.webp"
        alt="Snow-capped Himalayan peaks above the clouds in Sikkim"
        style={{ minHeight: "clamp(400px,58vh,560px)" }}
        crumbs={[{ label: "Live Conditions" }]}
        eyebrow="Live · Updated every 15 minutes"
        lead="Plan your Sikkim days with live forecasts and links to official IMD and disaster-management bulletins."
      >Weather, alerts &amp; <em>road conditions.</em></PageHero>

      <section className="section" style={{ paddingTop: 60 }}>
        <div className="container">
          <div className="live-head">
            <div><span className="eyebrow">Disaster &amp; Weather Alerts</span><h2 style={{ margin: 0 }}>Today's advisory</h2></div>
            <div className="live-status"><i /><span>{updated}</span>
              <button className="chip" style={{ padding: "6px 12px", marginLeft: 6 }} aria-label="Refresh data" onClick={() => load(undefined, true)}>
                <span style={{ width: 14, display: "inline-flex" }}><Icon name="refresh" /></span>Refresh
              </button>
            </div>
          </div>
          <div><Alerts state={state} data={data} /></div>

          <div className="sec-head split" style={{ margin: "70px 0 30px" }}>
            <div><span className="eyebrow">Weather Forecast</span><h2 style={{ margin: 0 }}>Across Sikkim</h2></div>
            <p className="lead" style={{ fontSize: ".95rem" }}>Current conditions and 5-day outlook for key towns and high-altitude passes.</p>
          </div>
          <div className="wx-grid">{state === "ok" && data.map((d, i) => <WeatherCard key={L[i].name} l={L[i]} d={d} />)}</div>
          {state === "ok" && data?.[0]?.daily && <FiveDayOutlook dl={data[0].daily} />}
          <p style={{ fontSize: ".8rem", color: "var(--muted)", marginTop: 18 }}>Forecast data: Open-Meteo (national weather-model blend). For official warnings always refer to the <a href="https://mausam.imd.gov.in/gangtok/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--maroon)", textDecoration: "underline", textUnderlineOffset: "3px" }}>IMD Meteorological Centre, Gangtok</a>.</p>
        </div>
      </section>

      <section className="section bg-sand" id="roads">
        <div className="container">
          <div className="sec-head split">
            <div><span className="eyebrow">Road Conditions</span><h2>Major routes from Gangtok</h2></div>
            <p className="lead" style={{ fontSize: ".95rem" }}>Status compiled by our travel desk from Sikkim Police, BRO and district administration bulletins. <b>{roads.updated}</b></p>
          </div>
          <table className="road-table reveal">
            <thead><tr><th>Route</th><th>Via</th><th>Status</th><th>Advisory</th></tr></thead>
            <tbody>
              {roads.list.map(r => (
                <tr key={r.route}><td><b>{r.route}</b></td><td>{r.via}</td><td><span className={`st ${r.status}`}>{ROAD_LABEL[r.status]}</span></td><td>{r.note}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head center"><span className="eyebrow">Official Sources</span><h2>Government-certified updates</h2><p className="lead">For authoritative warnings, always check these official channels before travelling to high-altitude areas.</p></div>
          <div className="source-grid">
            {SOURCES.map(([href, b, span, em], i) => (
              <a key={b} className={`source reveal d${i + 1}`} href={href} target="_blank" rel="noopener noreferrer"><b>{b}</b><span>{span}</span><em>{em}</em></a>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ink tight">
        <div className="container">
          <div className="sec-head center" style={{ marginBottom: 36 }}><span className="eyebrow">Emergency Helplines</span><h2>Save these numbers</h2></div>
          <div className="helplines">
            {HELPLINES.map(([n, t]) => <div className="helpline" key={n}><b>{n}</b><span>{t}</span></div>)}
          </div>
        </div>
      </section>
    </main>
  );
}
