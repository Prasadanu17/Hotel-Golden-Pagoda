/* Icon set — inner SVG markup is static and trusted (copied from the original site). */
const ICONS = {
 "logo": {
  "mode": "logo",
  "d": "<path d=\"M24 3v4\"/><path d=\"M24 7l-9 7h18z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M11 14h26\"/><path d=\"M14 14v6M34 14v6\"/><path d=\"M9 20h30l-4 5H13z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M15 25v8M33 25v8\"/><path d=\"M7 33h34l-4 5H11z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M13 38v6M35 38v6M5 44h38\"/><path d=\"M21 44v-7h6v7\"/>",
  "attrs": "viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" aria-hidden=\"true\""
 },
 "arrow": {
  "mode": "stroke",
  "d": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>"
 },
 "left": {
  "mode": "stroke",
  "d": "<path d=\"M15 18l-6-6 6-6\"/>"
 },
 "right": {
  "mode": "stroke",
  "d": "<path d=\"M9 18l6-6-6-6\"/>"
 },
 "cal": {
  "mode": "stroke",
  "d": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M16 3v4M8 3v4M3 10h18\"/>"
 },
 "user": {
  "mode": "stroke",
  "d": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4 4-6 8-6s8 2 8 6\"/>"
 },
 "phone": {
  "mode": "stroke",
  "d": "<path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z\"/>"
 },
 "mail": {
  "mode": "stroke",
  "d": "<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"M22 6l-10 7L2 6\"/>"
 },
 "pin": {
  "mode": "stroke",
  "d": "<path d=\"M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>"
 },
 "clock": {
  "mode": "stroke",
  "d": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>"
 },
 "shield": {
  "mode": "stroke",
  "d": "<path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/><path d=\"M9 12l2 2 4-4\"/>"
 },
 "tag": {
  "mode": "stroke",
  "d": "<path d=\"M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z\"/><circle cx=\"7\" cy=\"7\" r=\"1.5\"/>"
 },
 "star": {
  "mode": "fill",
  "d": "<path d=\"M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7z\"/>",
  "attrs": "viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\""
 },
 "check": {
  "mode": "stroke",
  "d": "<path d=\"M20 6L9 17l-5-5\"/>"
 },
 "search": {
  "mode": "stroke",
  "d": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M21 21l-4.3-4.3\"/>"
 },
 "size": {
  "mode": "stroke",
  "d": "<path d=\"M3 9V3h6M21 15v6h-6M3 3l7 7M21 21l-7-7\"/>"
 },
 "bed": {
  "mode": "stroke",
  "d": "<path d=\"M2 18v-7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7M2 14h20M2 18v2M22 18v2\"/><path d=\"M6 9V6h5v3\"/>"
 },
 "eye": {
  "mode": "stroke",
  "d": "<path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"
 },
 "car": {
  "mode": "stroke",
  "d": "<path d=\"M5 17h14M5 17a2 2 0 1 1-4 0v-5l2-6h18l2 6v5a2 2 0 1 1-4 0\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/>"
 },
 "plane": {
  "mode": "stroke",
  "d": "<path d=\"M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"/>"
 },
 "train": {
  "mode": "stroke",
  "d": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"14\" rx=\"3\"/><path d=\"M4 11h16M8 21l-2-4M16 21l2-4M8 14h.01M16 14h.01\"/>"
 },
 "bus": {
  "mode": "stroke",
  "d": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M3 11h18M7 21v-4M17 21v-4M7 14h.01M17 14h.01\"/>"
 },
 "doc": {
  "mode": "stroke",
  "d": "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6M8 13h8M8 17h5\"/>"
 },
 "alert": {
  "mode": "stroke",
  "d": "<path d=\"M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/>"
 },
 "info": {
  "mode": "stroke",
  "d": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 16v-4M12 8h.01\"/>"
 },
 "whatsapp": {
  "mode": "fill",
  "d": "<path d=\"M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z\"/>",
  "attrs": "viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\""
 },
 "insta": {
  "mode": "stroke",
  "d": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M17.5 6.5h.01\"/>"
 },
 "fb": {
  "mode": "stroke",
  "d": "<path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z\"/>"
 },
 "ta": {
  "mode": "stroke",
  "d": "<circle cx=\"7\" cy=\"13\" r=\"4\"/><circle cx=\"17\" cy=\"13\" r=\"4\"/><path d=\"M2 8h20M7 13h.01M17 13h.01M12 8l-1.5 3.5M12 8l1.5 3.5\"/>"
 },
 "g": {
  "mode": "stroke",
  "d": "<path d=\"M21 12.2c0-.7-.1-1.3-.2-2H12v3.8h5.1a4.4 4.4 0 0 1-1.9 2.9v2.4h3A9 9 0 0 0 21 12.2z\"/><path d=\"M12 21c2.6 0 4.7-.9 6.3-2.3l-3-2.4c-.9.6-2 .9-3.3.9-2.5 0-4.6-1.7-5.4-4H3.5v2.5A9 9 0 0 0 12 21z\"/><path d=\"M6.6 13.2a5.4 5.4 0 0 1 0-3.4V7.3H3.5a9 9 0 0 0 0 8.4z\"/><path d=\"M12 6.6c1.4 0 2.7.5 3.7 1.4l2.7-2.7A9 9 0 0 0 3.5 7.3l3.1 2.5c.8-2.4 2.9-4 5.4-3.2z\"/>"
 },
 "wifi": {
  "mode": "stroke",
  "d": "<path d=\"M5 12.6a10 10 0 0 1 14 0M8.5 16.1a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0M12 20h.01\"/>"
 },
 "dining": {
  "mode": "stroke",
  "d": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7\"/>"
 },
 "service": {
  "mode": "stroke",
  "d": "<path d=\"M2 18h20M4 18a8 8 0 0 1 16 0M12 6V4M10 4h4\"/>"
 },
 "rooftop": {
  "mode": "stroke",
  "d": "<path d=\"M8 22h8M12 15v7M5 3h14l-3 7a4 4 0 0 1-8 0z\"/><path d=\"M6.3 6h11.4\"/>"
 },
 "desk": {
  "mode": "stroke",
  "d": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z\"/>"
 },
 "power": {
  "mode": "stroke",
  "d": "<path d=\"M13 2L3 14h9l-1 8 10-12h-9z\"/>"
 },
 "laundry": {
  "mode": "stroke",
  "d": "<rect x=\"3\" y=\"2\" width=\"18\" height=\"20\" rx=\"2\"/><circle cx=\"12\" cy=\"13\" r=\"5\"/><path d=\"M7 6h.01M10 6h.01\"/>"
 },
 "heater": {
  "mode": "stroke",
  "d": "<path d=\"M12 2c1 3-2 4-2 7a2 2 0 0 0 4 0c0-1-.5-2-.5-2s3 2 3 6a4.5 4.5 0 0 1-9 0c0-3 2-5 2-5\"/><path d=\"M5 22h14\"/>"
 },
 "tv": {
  "mode": "stroke",
  "d": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"13\" rx=\"2\"/><path d=\"M8 22h8M12 18v4\"/>"
 },
 "kettle": {
  "mode": "stroke",
  "d": "<path d=\"M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z\"/><path d=\"M6 2v2M10 2v2M14 2v2\"/>"
 },
 "shower": {
  "mode": "stroke",
  "d": "<path d=\"M4 4l2.5 2.5M13.5 6.5l-7 7M17 11h.01M14 14h.01M11 17h.01M20 8h.01M20 14h.01M17 17h.01M14 20h.01M6.5 6.5a5 5 0 0 1 7 0\"/>"
 },
 "bath": {
  "mode": "stroke",
  "d": "<path d=\"M4 12h16a1 1 0 0 1 1 1v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2a1 1 0 0 1 1-1zM6 12V5a2 2 0 0 1 2-2h1M6 20l-1 2M18 20l1 2\"/>"
 },
 "safe": {
  "mode": "stroke",
  "d": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 9v1M12 14v1M9 12h1M14 12h1\"/>"
 },
 "towel": {
  "mode": "stroke",
  "d": "<path d=\"M6 3h12v18H6zM6 8h12M10 12h4\"/>"
 },
 "phoneI": {
  "mode": "stroke",
  "d": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>"
 },
 "minibar": {
  "mode": "stroke",
  "d": "<rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"2\"/><path d=\"M5 10h14M8 6v1M8 13v3\"/>"
 },
 "view": {
  "mode": "stroke",
  "d": "<path d=\"M8 3l4 8 5-5 5 15H2z\"/>"
 },
 "sofa": {
  "mode": "stroke",
  "d": "<path d=\"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3\"/><path d=\"M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0zM4 18v2M20 18v2\"/>"
 },
 "robe": {
  "mode": "stroke",
  "d": "<path d=\"M8 2l4 4 4-4 5 4-2 5-2-1v12H7V10l-2 1-2-5z\"/>"
 },
 "mountain": {
  "mode": "stroke",
  "d": "<path d=\"M8 3l4 8 5-5 5 15H2z\"/>"
 },
 "temple": {
  "mode": "stroke",
  "d": "<path d=\"M12 2l3 3H9zM5 9h14l-2-4H7zM6 9v4M18 9v4M3 13h18l-2 3H5zM7 16v6M17 16v6M2 22h20\"/>"
 },
 "paw": {
  "mode": "stroke",
  "d": "<circle cx=\"11\" cy=\"4\" r=\"2\"/><circle cx=\"18\" cy=\"8\" r=\"2\"/><circle cx=\"20\" cy=\"16\" r=\"2\"/><path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.8 1.2A6 6 0 0 0 4 17a3 3 0 0 1 5-7z\"/>"
 },
 "leaf": {
  "mode": "stroke",
  "d": "<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z\"/><path d=\"M2 21c0-3 1.9-5.4 5.1-6\"/>"
 },
 "snow": {
  "mode": "stroke",
  "d": "<path d=\"M12 2v20M17 5l-5 5-5-5M17 19l-5-5-5 5M2 12h20M5 7l5 5-5 5M19 7l-5 5 5 5\"/>"
 },
 "compass": {
  "mode": "stroke",
  "d": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z\"/>"
 },
 "home": {
  "mode": "stroke",
  "d": "<path d=\"M3 10l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"/><path d=\"M9 22V12h6v10\"/>"
 },
 "building": {
  "mode": "stroke",
  "d": "<rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"1\"/><path d=\"M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01\"/>"
 },
 "heart": {
  "mode": "stroke",
  "d": "<path d=\"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z\"/>"
 },
 "send": {
  "mode": "stroke",
  "d": "<path d=\"M22 2L11 13M22 2l-7 20-4-9-9-4z\"/>"
 },
 "up": {
  "mode": "stroke",
  "d": "<path d=\"M18 15l-6-6-6 6\"/>"
 },
 "ext": {
  "mode": "stroke",
  "d": "<path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3\"/>"
 },
 "refresh": {
  "mode": "stroke",
  "d": "<path d=\"M23 4v6h-6M1 20v-6h6\"/><path d=\"M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15\"/>"
 },
 "zoomIn": {
  "mode": "stroke",
  "d": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M21 21l-4.3-4.3M11 8v6M8 11h6\"/>"
 },
 "zoomOut": {
  "mode": "stroke",
  "d": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M21 21l-4.3-4.3M8 11h6\"/>"
 },
 "close": {
  "mode": "stroke",
  "d": "<path d=\"M18 6L6 18M6 6l12 12\"/>"
 }
};

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };

export default function Icon({ name, ...rest }) {
  const ic = ICONS[name];
  if (!ic) return null;
  if (ic.mode === "logo")
    return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ic.d }} {...rest} />;
  if (ic.mode === "fill")
    return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ic.d }} {...rest} />;
  return <svg viewBox="0 0 24 24" {...STROKE} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ic.d }} {...rest} />;
}

/* Same arrow/send glyphs the original markup drew inline (flat caps) */
export const ArrowFlat = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
