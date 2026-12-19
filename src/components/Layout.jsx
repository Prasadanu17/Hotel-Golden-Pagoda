import { Suspense, useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigationType } from "react-router-dom";
import { config as C, rooms, districts, imageSet } from "../data/data";
import Icon from "./Icon";
import { BookLink } from "./Booking";
import { ToastProvider } from "./Toast";
import useScrolled from "../hooks/useScrolled";

const NAV = [
  { k: "home", t: "Home", to: "/" },
  { k: "about", t: "About Us", to: "/about" },
  { k: "rooms", t: "Rooms", to: "/rooms" },
  { k: "explore", t: "Explore Sikkim", to: "/explore" },
  { k: "contact", t: "Contact Us", to: "/contact" },
  { k: "live", t: "Live Conditions", to: "/live-conditions", live: true },
];

const prefetched = new Set();
const ROUTE_PREFETCH = {
  "/about": () => import("../pages/About"),
  "/rooms": () => import("../pages/Rooms"),
  "/explore": () => import("../pages/Explore"),
  "/contact": () => import("../pages/Contact"),
  "/live-conditions": () => import("../pages/LiveConditions"),
};
const prefetchRoute = to => {
  if (prefetched.has(to) || !ROUTE_PREFETCH[to]) return;
  prefetched.add(to);
  ROUTE_PREFETCH[to]().catch(() => prefetched.delete(to));
};

const sectionOf = path => {
  if (path === "/") return "home";
  if (path.startsWith("/live")) return "live";
  return path.split("/")[1];
};

const Brand = () => (
  <>
    <span className="brand-mark">
      <img src="/logo.webp" width="256" height="181" alt="" aria-hidden="true" />
    </span>
    <span><span className="brand-name">Hotel Golden Pagoda</span><span className="brand-sub">M.G. Marg · Gangtok</span></span>
  </>
);

/* New page → jump to top (or to the #anchor). Back/forward keeps the browser's own restore. */
function ScrollManager() {
  const { key, hash } = useLocation();
  const type = useNavigationType();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; if (!hash) return; }
    if (type === "POP") return;
    if (hash) {
      const t = setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* .reveal → .in when scrolled into view */
function useRevealOnScroll(dep) {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    }), { threshold: .08, rootMargin: "0px 0px -20px 0px" });
    const observeAll = () => {
      document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
    };
    observeAll();
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [dep]);
}

/* Broken images fade out instead of showing the browser's broken-image icon */
function useImageFallback() {
  useEffect(() => {
    const h = e => { if (e.target.tagName === "IMG") e.target.classList.add("broken"); };
    document.addEventListener("error", h, true);
    return () => document.removeEventListener("error", h, true);
  }, []);
}

/* true while the Home hero is still covering the viewport */
function useOnHero(active) {
  const [onHero, setOnHero] = useState(active);
  useEffect(() => {
    if (!active) { setOnHero(false); return; }
    const update = () => {
      const hero = document.querySelector(".hero");
      setOnHero(!!hero && hero.getBoundingClientRect().bottom > 120);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [active]);
  return onHero;
}

export default function Layout() {
  const { pathname } = useLocation();
  const section = sectionOf(pathname);
  const [menu, setMenu] = useState(false);
  const drawerRef = useRef(null);
  const scrolled = useScrolled(40);
  const showTop = useScrolled(700);
  const showMobileBook = useScrolled(500);
  const hideWa = useOnHero(section === "home");

  useRevealOnScroll(pathname);
  useImageFallback();

  // Add a responsive image hint as soon as the route changes. The district
  // route chunk is lazy-loaded, so its hero <img> otherwise appears too late
  // for the browser to discover the LCP resource from the document shell.
  useEffect(() => {
    const slug = pathname.match(/^\/explore\/([^/]+)$/)?.[1];
    const district = districts.find(item => item.slug === slug);
    const hero = district && imageSet(district.hero || district.photo);
    if (!hero?.src) return;
    const preloadHref = new URL(hero.src, document.baseURI).href;
    const alreadyPreloaded = [...document.querySelectorAll('link[rel="preload"][as="image"]')]
      .some(link => link.href === preloadHref && link.imageSrcset === (hero.srcSet || "") && link.imageSizes === (hero.srcSet ? "100vw" : ""));
    if (alreadyPreloaded) return;

    const preload = document.createElement("link");
    preload.rel = "preload";
    preload.as = "image";
    preload.href = hero.src;
    preload.setAttribute("fetchpriority", "high");
    if (hero.srcSet) {
      preload.imageSrcset = hero.srcSet;
      preload.imageSizes = "100vw";
    }
    document.head.append(preload);
    return () => preload.remove();
  }, [pathname]);

  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    document.body.classList.toggle("menu-open", menu);
    const drawer = drawerRef.current;
    if (drawer) {
      if (!menu && drawer.contains(document.activeElement)) {
        document.activeElement.blur();
      }
      drawer.inert = !menu;
    }
    return () => document.body.classList.remove("menu-open");
  }, [menu]);

  return (
    <ToastProvider>
      <ScrollManager />
      <a className="skip" href="#main">Skip to content</a>

      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="container">
          <Link className="brand" to="/" aria-label="Hotel Golden Pagoda — Home"><Brand /></Link>
          <nav className="nav" aria-label="Primary">
            {NAV.map(n => (
              <Link
                key={n.k}
                className={`nav-link ${section === n.k ? "active" : ""}`}
                to={n.to}
                onMouseEnter={() => prefetchRoute(n.to)}
                onFocus={() => prefetchRoute(n.to)}
                onTouchStart={() => prefetchRoute(n.to)}
              >
                {n.live && <i className="live-dot" />}{n.t}
              </Link>
            ))}
          </nav>
          <div className="header-cta">
            <a className="header-phone" href={`tel:${C.phoneHref}`} aria-label={`Call ${C.phone}`} title={`Call ${C.phone}`}><Icon name="phone" /><span className="phone-num">{C.phone}</span></a>
            <BookLink className="btn btn-sm">Book Now</BookLink>
            <button className="burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(m => !m)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className="drawer" ref={drawerRef}>
        {NAV.map((n, i) => (
          <Link key={n.k} className="d-link" style={{ transitionDelay: `${.15 + i * .06}s` }} to={n.to} onTouchStart={() => prefetchRoute(n.to)} onFocus={() => prefetchRoute(n.to)}>
            <small>0{i + 1}</small>{n.t}
          </Link>
        ))}
        <div className="d-foot">
          <a href={`tel:${C.phoneHref}`}>{C.phone}</a>
          <a href={`tel:${C.landlineHref}`}>{C.landline}</a>
          <a href={`mailto:${C.email}`}>{C.email}</a>
          <span>{C.address}</span>
        </div>
        <BookLink className="btn btn-gold" style={{ marginTop: 30, alignSelf: "flex-start" }}>Book Your Stay <Icon name="arrow" /></BookLink>
      </div>

      <Suspense fallback={<main id="main" style={{ minHeight: "100vh" }} />}>
        <Outlet />
      </Suspense>

      <Footer />

      <div className="fab">
        <button className={`top${showTop ? " show" : ""}`} aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}><Icon name="up" /></button>
        <a className={`wa${hideWa ? " hide" : ""}`} href={`https://wa.me/${C.whatsapp}?text=${encodeURIComponent("Hello Hotel Golden Pagoda, I'd like to enquire about a stay.")}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" aria-hidden={hideWa || undefined} tabIndex={hideWa ? -1 : undefined}><Icon name="whatsapp" /></a>
      </div>

      <div className={`mobile-book${showMobileBook ? " show" : ""}`}>
        <a className="call" href={`tel:${C.phoneHref}`} aria-label="Call hotel"><Icon name="phone" /></a>
        <BookLink className="btn">Book Now <Icon name="arrow" /></BookLink>
      </div>
    </ToastProvider>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="f-top">
          <div>
            <Link className="brand" to="/" aria-label="Hotel Golden Pagoda — Home"><Brand /></Link>
            <p style={{ maxWidth: 340 }}>A warm Sikkimese welcome in the heart of Gangtok — steps from M.G. Marg's cafés, monasteries and mountain views.</p>
            <div className="socials">
              {[
                [C.socials.instagram, "Instagram", "insta"],
                [C.socials.facebook, "Facebook", "fb"],
                [C.socials.tripadvisor, "Tripadvisor", "ta"],
                [C.socials.google, "Google reviews", "g"],
              ].map(([url, label, ic]) => (
                url && url !== "#"
                  ? <a key={ic} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon name={ic} /></a>
                  : <span key={ic} aria-label={label} title={`${label} — coming soon`} style={{ opacity: 0.7 }}><Icon name={ic} /></span>
              ))}
            </div>
          </div>
          <div><h3>The Hotel</h3><ul>
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/rooms">Rooms &amp; Suites</Link></li>
            {rooms.map(r => <li key={r.slug}><Link to={`/rooms/${r.slug}`}>{r.name}</Link></li>)}
            <li><Link to="/#amenities">Amenities</Link></li>
          </ul></div>
          <div><h3>Explore</h3><ul>
            <li><Link to="/explore">Explore Sikkim</Link></li>
            {districts.map(d => <li key={d.slug}><Link to={`/explore/${d.slug}`}>{d.name}</Link></li>)}
            <li><Link to="/live-conditions">Live Weather &amp; Roads</Link></li>
          </ul></div>
          <div><h3>Get in Touch</h3><ul className="f-contact">
            <li><Icon name="pin" /><span>{C.address}</span></li>
            <li><Icon name="phone" /><span className="f-phones"><a href={`tel:${C.phoneHref}`}>{C.phone}</a><a href={`tel:${C.landlineHref}`}>{C.landline}</a></span></li>
            <li><Icon name="mail" /><a href={`mailto:${C.email}`}>{C.email}</a></li>
          </ul>
          <BookLink className="btn btn-gold btn-sm" style={{ marginTop: 14 }}>Check Availability</BookLink></div>
        </div>
        <div className="f-bottom">
          <span>© {new Date().getFullYear()} Hotel Golden Pagoda, M.G. Marg, Gangtok. All rights reserved.</span>
          <nav><Link to="/contact#privacy">Privacy Policy</Link><Link to="/contact#terms">Terms &amp; Conditions</Link><a href="/sitemap.xml">Sitemap</a></nav>
        </div>
        <div className="f-big" aria-hidden="true">Hotel Golden Pagoda</div>
      </div>
    </footer>
  );
}
