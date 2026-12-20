import { Fragment, useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { config as C } from "../data/data";

const HOTEL_COORDS = [27.3289, 88.6122];

const SPOTS = [
  { n: "Hotel Golden Pagoda", s: "Our home on M.G. Marg", km: "0", mode: "", q: C.mapQuery, coords: HOTEL_COORDS },
  { n: "M.G. Marg Promenade", s: "Shopping · cafés · evening walks", km: "0 min", mode: "By walk", q: "MG Marg, Gangtok", coords: [27.3304, 88.6126] },
  { n: "Lal Bazaar", s: "Local market & handicrafts", km: "5 min", mode: "By walk", q: "Lal Bazaar, Gangtok", coords: [27.325, 88.61] },
  { n: "Ropeway (Deorali)", s: "Aerial views of Gangtok", km: "2 km", mode: "By taxi", q: "Gangtok Ropeway Deorali", coords: [27.3178, 88.6067] },
  { n: "Namgyal Institute of Tibetology", s: "Museum & library", km: "2.5 km", mode: "By taxi", q: "Namgyal Institute of Tibetology", coords: [27.3158, 88.6049] },
  { n: "Enchey Monastery", s: "200-year-old monastery", km: "3 km", mode: "By taxi", q: "Enchey Monastery Gangtok", coords: [27.3358, 88.6192] },
  { n: "Hanuman Tok", s: "Temple & viewpoint", km: "9 km", mode: "By taxi", q: "Hanuman Tok Gangtok", coords: [27.3478, 88.6286] },
  { n: "Tashi View Point", s: "Kangchenjunga sunrise", km: "8 km", mode: "By taxi", q: "Tashi View Point Gangtok", coords: [27.3703, 88.6156] },
  { n: "Rumtek Monastery", s: "Seat of the Karmapa", km: "24 km", mode: "By taxi", q: "Rumtek Monastery", coords: [27.2886, 88.5614] },
  { n: "Pakyong Airport", s: "Nearest airport", km: "30 km", mode: "By taxi", q: "Pakyong Airport", coords: [27.2325, 88.5883] },
  { n: "Bagdogra Airport", s: "Major airport", km: "124 km", mode: "By taxi", q: "Bagdogra Airport", coords: [26.6811, 88.3286] },
  { n: "NJP Railway Station", s: "Nearest railhead", km: "120 km", mode: "By taxi", q: "New Jalpaiguri Railway Station", coords: [26.6825, 88.4439] },
];

const routeCache = new Map();

const mapFullUrl = k => k === 0
  ? `https://maps.google.com/maps?q=${encodeURIComponent(C.mapQuery)}&z=16`
  : `https://maps.google.com/maps?saddr=${encodeURIComponent(C.mapQuery)}&daddr=${encodeURIComponent(SPOTS[k].q + ", Sikkim")}`;

const hotelIcon = L.divIcon({
  className: "gp-pin-wrap",
  html: '<span class="gp-pin gp-pin-hotel">★</span>',
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  popupAnchor: [0, -14],
});

const destIcon = L.divIcon({
  className: "gp-pin-wrap",
  html: '<span class="gp-pin gp-pin-dest"></span>',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
  popupAnchor: [0, -10],
});

function useIsMobileMap() {
  const query = "(max-width: 1100px)";
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = e => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

function LeafletMap({ active }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const map = L.map(el, {
      center: HOTEL_COORDS,
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
    }).addTo(map);

    const layer = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerRef.current = layer;

    const fixSize = () => map.invalidateSize({ animate: false });
    const ro = new ResizeObserver(fixSize);
    ro.observe(el);
    const raf = requestAnimationFrame(fixSize);
    const timer = setTimeout(fixSize, 150);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return undefined;

    layer.clearLayers();
    const spot = SPOTS[active];
    const hotelMarker = L.marker(HOTEL_COORDS, { icon: hotelIcon })
      .bindPopup("<strong>Hotel Golden Pagoda</strong><br />M.G. Marg, Gangtok")
      .addTo(layer);

    if (active === 0) {
      map.setView(HOTEL_COORDS, 16, { animate: false });
      hotelMarker.bindTooltip("Hotel Golden Pagoda", { direction: "top", offset: [0, -14] });
      return undefined;
    }

    L.marker(spot.coords, { icon: destIcon })
      .bindPopup(`<strong>${spot.n}</strong><br />${spot.km} · ${spot.mode}`)
      .addTo(layer);

    const drawRoute = (coords, dashed = false) => {
      if (dashed) {
        return L.polyline(coords, {
          color: "#7B1E2B",
          weight: 3,
          opacity: 0.65,
          dashArray: "6 7",
        }).addTo(layer);
      }
      L.polyline(coords, {
        color: "#ffffff",
        weight: 7,
        opacity: 0.85,
        lineJoin: "round",
        lineCap: "round",
      }).addTo(layer);
      return L.polyline(coords, {
        color: "#7B1E2B",
        weight: 4,
        opacity: 0.95,
        lineJoin: "round",
        lineCap: "round",
      }).addTo(layer);
    };

    const fallbackBounds = L.latLngBounds([HOTEL_COORDS, spot.coords]);
    map.fitBounds(fallbackBounds, { padding: [46, 46], maxZoom: 16, animate: false });

    const cached = routeCache.get(active);
    if (cached) {
      const line = drawRoute(cached);
      map.fitBounds(line.getBounds(), { padding: [42, 42], maxZoom: 16, animate: false });
      return undefined;
    }

    const fallbackLine = drawRoute([HOTEL_COORDS, spot.coords], true);
    const controller = new AbortController();
    const url = `https://router.project-osrm.org/route/v1/driving/${HOTEL_COORDS[1]},${HOTEL_COORDS[0]};${spot.coords[1]},${spot.coords[0]}?overview=full&geometries=geojson`;

    fetch(url, { signal: controller.signal })
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        const raw = data?.routes?.[0]?.geometry?.coordinates;
        if (!raw || raw.length < 2) return;
        const coords = raw.map(([lng, lat]) => [lat, lng]);
        routeCache.set(active, coords);
        if (controller.signal.aborted) return;
        layer.removeLayer(fallbackLine);
        const line = drawRoute(coords);
        map.fitBounds(line.getBounds(), { padding: [42, 42], maxZoom: 16, animate: false });
      })
      .catch(() => {
        /* Keep dashed fallback line if routing endpoint is unavailable */
      });

    return () => controller.abort();
  }, [active]);

  return (
    <>
      <div
        ref={containerRef}
        className="gp-leaflet-map"
        role="region"
        aria-label={`Interactive map showing route to ${SPOTS[active].n}`}
      />
      <a
        className="map-open-btn"
        href={mapFullUrl(active)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full screen map for ${SPOTS[active].n}`}
      >
        Open Full Map ↗
      </a>
    </>
  );
}

/* Interactive location map: pick a landmark to see the route from the hotel */
export default function LocationMap() {
  const [active, setActive] = useState(0);
  const isMobile = useIsMobileMap();

  return (
    <div className="map-wrap reveal">
      <div className="map-side">
        <h3>Hotel Golden Pagoda</h3>
        <p className="hint">M.G. Marg, Gangtok 737101 · Walk &amp; taxi distances</p>
        <div className="map-list">
          {SPOTS.map((s, k) => (
            <Fragment key={s.n}>
              <button className={`place-btn ${k === active ? "active" : ""}`} onClick={() => setActive(k)}>
                <span><b>{s.n}</b><small>{s.s}</small></span>
                <span className="km">
                  {s.km === "0" ? "★" : <>{s.km}<small className="km-mode">{s.mode}</small></>}
                </span>
              </button>
              {isMobile && k === active && (
                <div className="map-inline-frame">
                  <LeafletMap active={k} />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
      {!isMobile && (
        <div className="map-frame">
          <LeafletMap active={active} />
        </div>
      )}
    </div>
  );
}

export function LocationSection({ className = "section", id }) {
  return (
    <section className={className} id={id}>
      <div className="container map-container">
        <div className="sec-head split">
          <div><span className="eyebrow">Interactive Location Map</span><h2>Everything is <em className="accent">close by.</em></h2></div>
          <p className="lead">Tap a landmark to see the route from our hotel. Time estimates are on foot (by walk), and km distances are by taxi / road.</p>
        </div>
        <LocationMap />
      </div>
    </section>
  );
}
