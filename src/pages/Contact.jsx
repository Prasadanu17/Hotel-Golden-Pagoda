import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { config as C } from "../data/data";
import PageHero from "../components/PageHero";
import Icon, { ArrowFlat } from "../components/Icon";
import { useToast } from "../components/Toast";
import usePageMeta from "../hooks/usePageMeta";

const MAP_SRC = "https://maps.google.com/maps?q=Hotel%20Golden%20Pagoda%2C%20MG%20Marg%2C%20Gangtok%2C%20Sikkim&z=16&output=embed";

function EnquiryForm() {
  const toast = useToast();
  const form = useRef(null);
  const [err, setErr] = useState({});

  const onSubmit = e => {
    e.preventDefault();
    const f = form.current, bad = {};
    f.querySelectorAll("[required]").forEach(inp => {
      bad[inp.name] = inp.type === "checkbox" ? !inp.checked
        : !inp.value.trim() || (inp.type === "email" && !/^\S+@\S+\.\S+$/.test(inp.value));
    });
    setErr(bad);
    if (Object.values(bad).some(Boolean)) { toast("Please fill in the highlighted fields."); return; }
    const d = Object.fromEntries(new FormData(f));
    const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nEnquiry: ${d.topic}\nDates: ${d.dates || "-"}\n\n${d.message}`;
    location.href = `mailto:${C.email}?subject=${encodeURIComponent("Website enquiry — " + d.topic)}&body=${encodeURIComponent(body)}`;
    toast("Thank you! Your email app has opened with your enquiry ready to send.");
    f.reset();
  };

  return (
    <form className="form" ref={form} onSubmit={onSubmit} noValidate>
      <div className={`field${err.name ? " err" : ""}`}><input id="f-name" name="name" placeholder=" " required autoComplete="name" /><label htmlFor="f-name">Full name *</label></div>
      <div className={`field${err.phone ? " err" : ""}`}><input id="f-phone" name="phone" type="tel" placeholder=" " required autoComplete="tel" /><label htmlFor="f-phone">Phone / WhatsApp *</label></div>
      <div className={`field${err.email ? " err" : ""}`}><input id="f-email" name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor="f-email">Email address *</label></div>
      <div className="field"><select id="f-topic" name="topic"><option>Room reservation</option><option>Group / corporate stay</option><option>Rooftop restaurant table</option><option>Sightseeing &amp; permits</option><option>Other</option></select><label htmlFor="f-topic">Enquiry type</label></div>
      <div className="field full"><input id="f-dates" name="dates" placeholder=" " /><label htmlFor="f-dates">Travel dates (optional)</label></div>
      <div className={`field full${err.message ? " err" : ""}`}><textarea id="f-msg" name="message" placeholder=" " required /><label htmlFor="f-msg">Your message *</label></div>
      <label className={`check full${err.consent ? " err" : ""}`}><input type="checkbox" name="consent" required />I agree to the <Link to="#privacy">Privacy Policy</Link> and consent to being contacted about my enquiry.</label>
      <div className="full"><button className="btn" type="submit">Send Enquiry <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" /></svg></button></div>
    </form>
  );
}

/* Privacy / Terms tabs — opened by #privacy / #terms in the URL */
function Policies() {
  const { hash } = useLocation();
  const fromHash = h => (h === "#terms" ? "terms" : h === "#privacy" ? "privacy" : null);
  const [tab, setTab] = useState(() => fromHash(hash) || "privacy");

  useEffect(() => {
    const t = fromHash(hash);
    if (!t) return;
    setTab(t);
    const id = requestAnimationFrame(() => document.getElementById(t)?.scrollIntoView());
    return () => cancelAnimationFrame(id);
  }, [hash]);

  return (
    <section className="section bg-sand" id="policies">
      <div className="container narrow" style={{ maxWidth: 960 }}>
        <div className="center"><span className="eyebrow">Policies</span><h2>Privacy Policy &amp; Terms</h2>
          <div className="tabs">
            <button className={tab === "privacy" ? "active" : ""} onClick={() => setTab("privacy")}>Privacy Policy</button>
            <button className={tab === "terms" ? "active" : ""} onClick={() => setTab("terms")}>Terms &amp; Conditions</button>
          </div></div>
        {/* Sample policy text — replace with the final Privacy Policy & Terms supplied by Hotel Golden Pagoda */}
        <div className={`legal tab-panel${tab === "privacy" ? " active" : ""}`} id="privacy">
          <h3>Privacy Policy</h3>
          <p><em>Last updated: {new Date().getFullYear()}</em></p>
          <p>Hotel Golden Pagoda ("we", "us") respects your privacy. This policy explains what information we collect through this website and how we use it.</p>
          <h3>Information we collect</h3>
          <ul><li>Details you provide in enquiry forms, email, phone or WhatsApp — such as your name, phone number, email address and travel dates.</li><li>Basic, anonymous technical data (browser type, pages visited) used to improve the website.</li></ul>
          <h3>How we use it</h3>
          <ul><li>To respond to your enquiries and manage reservations.</li><li>To share information about your stay and, with your consent, occasional offers.</li><li>To comply with legal requirements, including guest registration rules in India.</li></ul>
          <h3>Online bookings</h3>
          <p>Room bookings are completed on our secure booking engine provided by our property-management partner. Payment details are processed by that partner and are never stored on this website.</p>
          <h3>Sharing &amp; security</h3>
          <p>We do not sell your personal data. We share it only with service providers who help us operate (such as our booking engine) or where required by law. This website is served over an encrypted HTTPS (SSL/TLS) connection.</p>
          <h3>Your rights</h3>
          <p>You may ask us to access, correct or delete your personal information at any time by writing to <a href={`mailto:${C.email}`} style={{ color: "var(--maroon)", textDecoration: "underline", textUnderlineOffset: "3px" }}>{C.email}</a>.</p>
        </div>
        <div className={`legal tab-panel${tab === "terms" ? " active" : ""}`} id="terms">
          <h3>Terms &amp; Conditions</h3>
          <ul>
            <li>Check-in from 12:00 noon; check-out until 11:00 am. Early check-in / late check-out subject to availability.</li>
            <li>A valid government photo ID is mandatory for all guests at check-in. Foreign nationals must present passport, visa and Sikkim RAP.</li>
            <li>Room rates, availability, payment and cancellation terms are as shown on the booking engine at the time of reservation.</li>
            <li>Smoking is not permitted in rooms or on M.G. Marg. Outside food may be restricted in public areas.</li>
            <li>Guests are responsible for any damage to hotel property during their stay.</li>
            <li>The hotel is not liable for delays or changes to travel plans caused by weather, landslides or permit restrictions.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  usePageMeta({
    title: "Contact Us | Hotel Golden Pagoda, MG Marg Gangtok",
    description: "Contact Hotel Golden Pagoda on M.G. Marg, Gangtok — address, phone, email, WhatsApp, map and enquiry form. Read our Privacy Policy and Terms.",
    path: "/contact",
    og: { image: "/hotel/facade/IMG_6866-1200.webp" },
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Contact Us" }],
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact Hotel Golden Pagoda",
      url: "https://www.hotelgoldenpagoda.com/contact",
      mainEntity: {
        "@type": "Hotel",
        name: C.name,
        telephone: C.phone,
        email: C.email,
        address: { "@type": "PostalAddress", streetAddress: "M.G. Marg", addressLocality: "Gangtok", addressRegion: "Sikkim", postalCode: "737101", addressCountry: "IN" },
      },
    },
  });
  return (
    <main id="main">
      <PageHero
        img="/hotel/facade/IMG_6866.webp"
        alt="Hotel Golden Pagoda on M.G. Marg, Gangtok"
        containerStyle={{ paddingBottom: 130 }}
        crumbs={[{ label: "Contact Us" }]}
        eyebrow="Contact Us"
        lead="Reservations, group stays, table bookings or travel help — our team is happy to help."
      >We'd love to <em>hear from you.</em></PageHero>

      <section>
        <div className="container">
          <div className="contact-cards">
            <div className="c-card reveal d1"><div className="ic"><Icon name="pin" /></div><h2>Visit</h2><p>Hotel Golden Pagoda<br />M.G. Marg, Gangtok<br />Sikkim 737101</p></div>
            <div className="c-card reveal d2"><div className="ic"><Icon name="phone" /></div><h2>Call</h2><p className="f-phones"><a href={`tel:${C.phoneHref}`}>{C.phone}</a><a href={`tel:${C.landlineHref}`}>{C.landline}</a></p><p>Front desk</p></div>
            <div className="c-card reveal d3"><div className="ic"><Icon name="mail" /></div><h2>Email</h2><a href={`mailto:${C.email}`}>{C.email}</a></div>
            <div className="c-card reveal d4"><div className="ic"><Icon name="whatsapp" /></div><h2>WhatsApp</h2><a href={`https://wa.me/${C.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat with reservations</a></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="reveal">
            <span className="eyebrow">Send an Enquiry</span>
            <h2>Plan your stay <em className="accent">with us.</em></h2>
            <p className="lead" style={{ marginBottom: 34 }}>Tell us a little about your trip and we'll get back with the best options.</p>
            <EnquiryForm />
          </div>
          <div className="reveal d2">
            <div className="map-embed"><iframe title="Google Map — Hotel Golden Pagoda, M.G. Marg, Gangtok" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={MAP_SRC} /></div>
            <div className="guide-card" style={{ marginTop: 24 }}>
              <h3>Getting to us</h3>
              <ul>
                <li>M.G. Marg is pedestrian-only; taxis drop guests at the nearest point a short walk away.</li>
                <li>Call us on arrival and our staff will meet you to help with luggage.</li>
                <li>Airport &amp; NJP station pickups can be arranged on request.</li>
              </ul>
              <a className="link-arrow" style={{ marginTop: 16 }} href="https://www.google.com/maps/dir/?api=1&destination=Hotel%20Golden%20Pagoda%2C%20MG%20Marg%2C%20Gangtok" target="_blank" rel="noopener noreferrer">Get Directions <ArrowFlat /></a>
            </div>
          </div>
        </div>
      </section>

      <Policies />
    </main>
  );
}
