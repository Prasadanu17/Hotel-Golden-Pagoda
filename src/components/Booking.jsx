import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { config as C } from "../data/data";
import Icon from "./Icon";

/* ---------- eZee booking-engine redirect with date carry-over ---------- */
const pad = n => String(n).padStart(2, "0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

function bookingUrl(ci, co, adults) {
  const b = C.booking, u = new URL(b.url);
  if (ci) u.searchParams.set(b.checkInParam, ci);
  if (co) u.searchParams.set(b.checkOutParam, co);
  if (adults) u.searchParams.set(b.adultsParam, adults);
  return u.toString();
}

const BookingCtx = createContext(null);

/* Every "Book Now" button calls book(): it uses the dates from whichever booking
   form is currently on the page, or opens the bare booking engine if there is none. */
export function BookingProvider({ children }) {
  const getter = useRef(null);
  const book = useCallback(() => {
    const v = getter.current?.();
    window.open(bookingUrl(v?.ci, v?.co, v?.adults), "_blank", "noopener");
  }, []);
  const register = useCallback(fn => {
    getter.current = fn;
    return () => { if (getter.current === fn) getter.current = null; };
  }, []);
  const value = useMemo(() => ({ book, register }), [book, register]);
  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>;
}

export function BookLink({ children, ...props }) {
  const { book } = useContext(BookingCtx);
  return <a href="#" {...props} onClick={e => { e.preventDefault(); book(); }}>{children}</a>;
}

/* ---------- form state shared by the booking bar and the room "Reserve" box ---------- */
export function useBookingForm() {
  const { register } = useContext(BookingCtx);
  const today = useMemo(() => new Date(), []);
  const [ci, setCi] = useState(() => iso(addDays(today, 1)));
  const [co, setCo] = useState(() => iso(addDays(today, 3)));
  const [adults, setAdults] = useState("2");
  const [customGuests, setCustomGuests] = useState(false);
  const [error, setError] = useState("");

  const parsedAdults = parseInt(adults, 10);
  const safeAdults = Number.isFinite(parsedAdults) && parsedAdults >= 1 ? String(parsedAdults) : "2";
  const latest = useRef({ ci, co, adults: safeAdults });
  latest.current = { ci, co, adults: safeAdults };
  useEffect(() => register(() => latest.current), [register]);

  const coMin = iso(addDays(new Date(ci), 1));
  const onCi = e => {
    const v = e.target.value;
    setCi(v);
    const min = addDays(new Date(v), 1);
    if (new Date(co) <= new Date(v)) setCo(iso(min));
  };
  const nights = Math.round((new Date(co) - new Date(ci)) / 864e5);

  const onSelectAdults = e => {
    const v = e.target.value;
    if (error) setError("");
    if (v === "custom") {
      setCustomGuests(true);
      setAdults(prev => (parseInt(prev, 10) >= 5 ? prev : "5"));
      return;
    }
    setCustomGuests(false);
    setAdults(v);
  };

  const onCustomAdultsChange = e => {
    const v = e.target.value;
    if (v !== "" && !/^\d+$/.test(v)) return;
    if (error) setError("");
    setAdults(v);
  };

  const resetCustomGuests = () => {
    if (error) setError("");
    setCustomGuests(false);
    setAdults(prev => {
      const n = parseInt(prev, 10);
      return Number.isFinite(n) && n >= 1 && n <= 4 ? String(n) : "4";
    });
  };

  const onSubmit = e => {
    e.preventDefault();
    if (!ci || !co || new Date(co) <= new Date(ci)) {
      setError("Please choose a check-out date after your check-in date.");
      return;
    }
    const n = parseInt(adults, 10);
    if (!Number.isFinite(n) || n < 1) {
      setError("Please enter the number of guests (at least 1).");
      return;
    }
    setError("");
    window.open(bookingUrl(ci, co, String(n)), "_blank", "noopener");
  };

  return {
    ci, co, adults, customGuests, error, nights, onSubmit,
    onCustomAdultsChange, resetCustomGuests,
    ciProps: { value: ci, min: iso(today), onChange: onCi, required: true },
    coProps: { value: co, min: coMin, onChange: e => setCo(e.target.value), required: true },
    adultsProps: { value: customGuests ? "custom" : adults, onChange: onSelectAdults },
  };
}

function GuestField({ id, f }) {
  const inputRef = useRef(null);
  useEffect(() => {
    if (f.customGuests) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [f.customGuests]);

  return (
    <div className="b-field">
      <label htmlFor={id}><Icon name="user" />Guests</label>
      {f.customGuests ? (
        <div className="guest-custom">
          <input
            ref={inputRef}
            id={id}
            type="number"
            name="adults"
            min="1"
            inputMode="numeric"
            placeholder="5"
            value={f.adults}
            onChange={f.onCustomAdultsChange}
            aria-label="Number of guests"
            required
          />
          <span className="guest-unit">{Number(f.adults) === 1 ? "Adult" : "Adults"}</span>
          <button
            type="button"
            className="guest-reset"
            onClick={f.resetCustomGuests}
            title="Choose from guest dropdown"
            aria-label="Back to preset guest list"
          >
            List ▾
          </button>
        </div>
      ) : (
        <select id={id} name="adults" {...f.adultsProps}>
          <option value="1">1 Adult</option>
          <option value="2">2 Adults</option>
          <option value="3">3 Adults</option>
          <option value="4">4 Adults</option>
          <option value="custom">5+ (Enter number)</option>
        </select>
      )}
    </div>
  );
}

/* Wide availability bar (Home + Rooms) */
export function BookingBar({ cta, children }) {
  const f = useBookingForm();
  return (
    <section className="booking" aria-label="Check availability">
      <div className="container">
        <form className="booking-card" onSubmit={f.onSubmit}>
          <div className="b-field"><label htmlFor="ci"><Icon name="cal" />Check-in</label><input id="ci" type="date" name="checkin" {...f.ciProps} /></div>
          <div className="b-field"><label htmlFor="co"><Icon name="cal" />Check-out</label><input id="co" type="date" name="checkout" {...f.coProps} /></div>
          <GuestField id="ad" f={f} />
          <button className="btn" type="submit">{cta}</button>
        </form>
        <p className="booking-error" role="alert">{f.error}</p>
        {children}
      </div>
    </section>
  );
}

/* Sticky "Reserve" box on room detail pages */
export function ReserveForm() {
  const f = useBookingForm();
  return (
    <form onSubmit={f.onSubmit}>
      <div className="b-field"><label htmlFor="rci"><Icon name="cal" />Check-in</label><input id="rci" type="date" name="checkin" {...f.ciProps} /></div>
      <div className="b-field"><label htmlFor="rco"><Icon name="cal" />Check-out</label><input id="rco" type="date" name="checkout" {...f.coProps} /></div>
      <GuestField id="rad" f={f} />
      <p className="booking-error" style={{ textAlign: "left" }}>{f.error}</p>
      <button className="btn" type="submit">Check Availability <Icon name="arrow" /></button>
      <p className="fine"><span className="nights">{f.nights > 0 ? `${f.nights} night${f.nights > 1 ? "s" : ""}` : ""}</span> · Secure booking via our reservation partner</p>
    </form>
  );
}
