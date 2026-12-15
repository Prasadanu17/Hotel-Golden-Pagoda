import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

/* Image carousel with adaptive uncropped framing and full-screen zoom lightbox. */
export default function Carousel({ images, className = "", index, onChange }) {
  const n = images.length;
  const [inner, setInner] = useState(0);
  const [ratios, setRatios] = useState({});
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const i = index ?? inner;
  const x0 = useRef(null);
  const dragOrigin = useRef(null);
  const dragged = useRef(false);

  const go = k => {
    const v = (k + n) % n;
    setInner(v);
    onChange?.(v);
  };

  const clampZoom = z => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(z * 100) / 100));
  const changeZoom = next => {
    const z = clampZoom(next);
    setZoom(z);
    if (z <= 1) setPan({ x: 0, y: 0 });
  };

  const openViewer = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setOpen(true);
  };

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [i]);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = e => {
      if (e.key === "Escape") setOpen(false);
      else if (e.key === "ArrowLeft") go(i - 1);
      else if (e.key === "ArrowRight") go(i + 1);
      else if (e.key === "+" || e.key === "=") changeZoom(zoom + ZOOM_STEP);
      else if (e.key === "-") changeZoom(zoom - ZOOM_STEP);
      else if (e.key === "0") changeZoom(1);
    };
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      removeEventListener("keydown", onKey);
    };
  }, [open, i, zoom]); // eslint-disable-line react-hooks/exhaustive-deps

  const ratio = ratios[i];
  // Match the active photo's exact aspect ratio so portrait and landscape rooms never crop or show sidebars
  const frameStyle = ratio
    ? {
        aspectRatio: String(ratio),
        width: `min(100%, calc(74vh * ${ratio}), ${Math.round(620 * ratio)}px)`,
        marginInline: "auto",
      }
    : undefined;

  const recordRatio = (k, img) => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const r = img.naturalWidth / img.naturalHeight;
    setRatios(prev => (prev[k] === r ? prev : { ...prev, [k]: r }));
  };

  const lightbox = open
    ? createPortal(
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={images[i]?.alt || "Room photo viewer"}
          onClick={() => {
            if (!dragged.current) setOpen(false);
            dragged.current = false;
          }}
        >
          <div className="lb-bar" onClick={e => e.stopPropagation()}>
            <span className="lb-count">{i + 1} / {n}</span>
            <div className="lb-controls">
              <button
                type="button"
                className="lb-btn"
                aria-label="Zoom out"
                disabled={zoom <= MIN_ZOOM}
                onClick={() => changeZoom(zoom - ZOOM_STEP)}
              >
                <Icon name="zoomOut" />
              </button>
              <button
                type="button"
                className="lb-pct"
                aria-label="Reset zoom to 100%"
                onClick={() => changeZoom(1)}
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                className="lb-btn"
                aria-label="Zoom in"
                disabled={zoom >= MAX_ZOOM}
                onClick={() => changeZoom(zoom + ZOOM_STEP)}
              >
                <Icon name="zoomIn" />
              </button>
              <button
                type="button"
                className="lb-btn lb-close"
                aria-label="Close photo viewer"
                onClick={() => setOpen(false)}
              >
                <Icon name="close" />
              </button>
            </div>
          </div>

          <div
            className={`lb-stage${zoom > 1 ? " zoomable" : ""}${dragging ? " dragging" : ""}`}
            onClick={e => {
              e.stopPropagation();
              if (e.target === e.currentTarget && !dragged.current) setOpen(false);
              dragged.current = false;
            }}
            onWheel={e => changeZoom(zoom + (e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP))}
            onDoubleClick={() => changeZoom(zoom === 1 ? 2 : 1)}
            onPointerDown={e => {
              dragged.current = false;
              if (zoom <= 1) return;
              setDragging(true);
              dragOrigin.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={e => {
              if (!dragging || !dragOrigin.current) return;
              dragged.current = true;
              setPan({ x: e.clientX - dragOrigin.current.x, y: e.clientY - dragOrigin.current.y });
            }}
            onPointerUp={() => {
              setDragging(false);
              dragOrigin.current = null;
            }}
          >
            <img
              src={images[i]?.src}
              alt={images[i]?.alt}
              draggable={false}
              style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
            />
          </div>

          <button
            type="button"
            className="lb-nav lb-prev"
            aria-label="Previous photo"
            onClick={e => { e.stopPropagation(); go(i - 1); }}
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            className="lb-nav lb-next"
            aria-label="Next photo"
            onClick={e => { e.stopPropagation(); go(i + 1); }}
          >
            <Icon name="right" />
          </button>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <div
        className={`carousel ${className}`}
        style={frameStyle}
        onTouchStart={e => { x0.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (x0.current === null) return;
          const dx = e.changedTouches[0].clientX - x0.current;
          if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
          x0.current = null;
        }}
      >
        <div className="track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {images.map((im, k) => (
            <div className="c-slide" key={k}>
              <img className="c-ambient" loading={k ? "lazy" : undefined} src={im.src} alt="" aria-hidden="true" />
              <img
                className="c-img"
                loading={k ? "lazy" : undefined}
                src={im.src}
                alt={im.alt}
                onLoad={e => recordRatio(k, e.currentTarget)}
                onClick={openViewer}
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          className="c-zoom"
          aria-label="Open full photo and zoom"
          title="Zoom / Full view"
          onClick={openViewer}
        >
          <Icon name="size" />
        </button>
        <button type="button" className="c-btn c-prev" aria-label="Previous photo" onClick={() => go(i - 1)}><Icon name="left" /></button>
        <button type="button" className="c-btn c-next" aria-label="Next photo" onClick={() => go(i + 1)}><Icon name="right" /></button>
        <div className="c-dots">
          {images.map((_, k) => <button type="button" key={k} aria-label={`Photo ${k + 1}`} className={k === i ? "active" : ""} onClick={() => go(k)} />)}
        </div>
        <span className="c-count">{i + 1} / {n}</span>
      </div>
      {lightbox}
    </>
  );
}
