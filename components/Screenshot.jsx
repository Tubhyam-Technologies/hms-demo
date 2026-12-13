"use client";
import { useRef } from "react";
import { Icon } from "@/lib/icons";

/**
 * App screenshot in a phone or laptop frame. Tap it to see it large.
 * Images live in /public/screenshots/<file>.
 */
export function Screenshot({ file, caption, frame = "phone", priority = false, showCaption = true }) {
  const dialog = useRef(null);
  const isPhone = frame === "phone";
  const size = isPhone ? { width: 360, height: 780 } : { width: 1280, height: 800 };
  const src = `/screenshots/${file}`;
  return (
    <figure className={`shot shot-${frame}`}>
      <button type="button" className="shot-open" onClick={() => dialog.current.showModal()} aria-label={`See larger: ${caption}`}>
        <span className="shot-frame">
          <span className="shot-screen">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`App screen: ${caption}`} {...size} loading={priority ? "eager" : "lazy"} decoding="async" />
          </span>
          {!isPhone && <span className="shot-base" aria-hidden="true" />}
        </span>
        <span className="shot-zoom" aria-hidden="true"><Icon name="search" className="icon icon-sm" /></span>
      </button>
      {showCaption && <figcaption>{caption}</figcaption>}
      <dialog
        ref={dialog}
        className={`lightbox lightbox-${frame}`}
        aria-label={caption}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <div className="lightbox-head">
          <p>{caption}</p>
          <button type="button" className="menu-btn" onClick={() => dialog.current.close()}>
            <Icon name="x" /><span className="sr-only">Close</span>
          </button>
        </div>
        <div className="lightbox-body" tabIndex={0}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`App screen: ${caption}`} {...size} loading="lazy" />
        </div>
      </dialog>
    </figure>
  );
}
