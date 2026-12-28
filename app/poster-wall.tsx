"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { filters, posters } from "./content";

/** Every poster, uncropped, with filters and a full-size view. */
export function PosterWall() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = posters.filter((poster) => filter === "All" || poster.filter === filter);
  const current = open === null ? null : shown[open];

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  function step(by: number) {
    setOpen((index) => (index === null ? null : (index + by + shown.length) % shown.length));
  }

  return (
    <>
      <div className="filters" data-rise role="group" aria-label="Filter posters">
        {filters.map((name) => {
          const count = name === "All" ? posters.length : posters.filter((poster) => poster.filter === name).length;
          return <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name} <span>{count}</span></button>;
        })}
      </div>

      {/* Posters stay on the page when filtered out, so the scroll animation keeps working. */}
      <div className="wall">
        {posters.map((poster) => (
          <button className="poster" type="button" data-rise key={poster.src} style={{ "--ratio": (poster.width / poster.height).toFixed(4) } as CSSProperties} hidden={!shown.includes(poster)} onClick={() => setOpen(shown.indexOf(poster))} aria-label={`Open ${poster.alt}`}>
            <img src={poster.src} width={poster.width} height={poster.height} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>

      <dialog
        className="viewer"
        ref={dialog}
        aria-label="Poster, full size"
        onClose={() => setOpen(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => { if (event.key === "ArrowLeft") step(-1); if (event.key === "ArrowRight") step(1); }}
      >
        {current && (
          <>
            <img className="rise-now" key={current.src} src={current.src} width={current.width} height={current.height} alt={current.alt} />
            <div className="viewer-bar">
              <p>{current.title} <span>{(open ?? 0) + 1} / {shown.length}</span></p>
              <button type="button" onClick={() => step(-1)} aria-label="Previous poster"><ArrowLeft size={20} /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next poster"><ArrowRight size={20} /></button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close"><X size={20} /></button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
