"use client";
import { useRef } from "react";
import { Icon } from "@/lib/icons";

/**
 * App screenshot in a phone or laptop frame. Tap it to see it large.
 * Images live in /public/screenshots/<file>.
 */
export function Screenshot({ file, caption, frame = "phone", priority = false, showCaption = true, small = false }) {
  const dialog = useRef(null);
  const isPhone = frame === "phone";
  const size = isPhone ? { width: 360, height: 780 } : { width: 1280, height: 800 };
  const src = `/screenshots/${file}`;
  return (
    <figure className={`grid min-w-0 justify-items-center gap-4 ${isPhone ? "shot-phone" : "w-full"}`}>
      <button
        type="button" onClick={() => dialog.current.showModal()} aria-label={`See larger: ${caption}`}
        className={`group relative block w-full cursor-zoom-in transition-transform duration-500 ease-out-soft hover:-translate-y-1.5 ${isPhone ? (small ? "max-w-[210px]" : "max-w-[250px]") : "max-w-[820px]"}`}
      >
        <span className={`block bg-slate-900 shadow-[0_30px_60px_-28px_rgb(15_23_42/.6)] ${isPhone ? "rounded-[2.2rem] p-2" : "rounded-2xl p-2"}`}>
          <span className={`block overflow-hidden bg-brand-soft ${isPhone ? "aspect-[360/780] rounded-[1.75rem]" : "aspect-[1280/800] rounded-[.65rem]"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`App screen: ${caption}`} {...size} loading={priority ? "eager" : "lazy"} decoding="async" className="size-full object-cover object-top" />
          </span>
        </span>
        <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-9 sm:right-4 sm:bottom-4 sm:size-11 place-items-center rounded-xl bg-white text-brand shadow-lg transition duration-200 group-hover:bg-brand group-hover:text-white"><Icon name="search" className="size-5" /></span>
      </button>
      {showCaption && <figcaption className="max-w-[30em] text-center text-base">{caption}</figcaption>}
      <dialog
        ref={dialog}
        className={`lightbox m-auto max-h-[94dvh] max-w-[96vw] flex-col overflow-hidden rounded-2xl bg-white text-body open:flex ${isPhone ? "w-[420px]" : "w-[1240px]"}`}
        aria-label={caption}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <div className="flex items-center justify-between gap-3 py-2.5 pr-2.5 pl-5">
          <p className="font-semibold text-ink">{caption}</p>
          <button type="button" className="grid size-12 shrink-0 place-items-center rounded-xl border border-line text-ink hover:border-brand/40" onClick={() => dialog.current.close()}>
            <Icon name="x" /><span className="sr-only">Close</span>
          </button>
        </div>
        <div className="overflow-auto" tabIndex={0}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`App screen: ${caption}`} {...size} loading="lazy" className={`h-auto w-full max-w-none ${isPhone ? "" : "min-w-[860px]"}`} />
        </div>
      </dialog>
    </figure>
  );
}
