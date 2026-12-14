// Tailwind class groups used in more than one place.

export const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
export const section = "py-16 md:py-28";
export const panel = "overflow-hidden lg:mx-4 lg:rounded-panel" /* edge to edge on phones */;
export const lead = "text-lg leading-normal md:text-xl";

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-xl text-center font-semibold leading-tight no-underline transition duration-200 ease-out-soft active:scale-[.97]";
const sizes = { md: "min-h-12 px-5 py-2.5", lg: "min-h-14 px-7 py-3 text-lg", sm: "min-h-11 px-4 py-2 text-base",
  // two buttons that share a phone's width
  pair: "min-h-13 px-2 py-2.5 text-base sm:min-h-14 sm:px-7 sm:py-3 sm:text-lg" };
const looks = {
  lamp: "bg-lamp text-ink hover:bg-lamp-deep hover:shadow-[0_10px_28px_-10px_#0d1536]",
  brand: "bg-brand text-white hover:bg-brand-deep",
  soft: "bg-brand-soft text-brand-deep hover:bg-brand hover:text-white",
  night: "bg-white/15 text-white hover:bg-white/25",
  wa: "bg-wa text-white hover:bg-[#095f34]",
};
export const btn = (look = "lamp", size = "md") => `${base} ${sizes[size]} ${looks[look]}`;

// An arrow link: "See the steps →"
export const arrowLink =
  "group/btn inline-flex min-h-11 items-center gap-2 font-semibold text-brand underline decoration-brand/30 decoration-2 underline-offset-4 transition hover:decoration-brand";
export const arrow = "size-5 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1";

// Two or three choices side by side; the chosen one is filled.
export const seg = "inline-flex max-w-full gap-1 rounded-2xl bg-brand/12 p-1";
export const segBtn =
  "min-h-11 flex-auto rounded-xl px-2.5 py-2 sm:px-4 font-semibold leading-tight text-brand-deep transition duration-200 hover:bg-white/60 aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-sm";

export const chip =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-mist px-4 py-2 font-semibold text-ink transition duration-200 hover:bg-brand-soft aria-pressed:bg-brand aria-pressed:text-white aria-selected:bg-brand aria-selected:text-white";

export const input =
  "min-h-13 w-full rounded-xl border-2 border-line bg-white px-4 py-2.5 text-ink transition-colors hover:border-brand/40 focus:border-brand focus:outline-none";
export const range = "m-0 block h-11 w-full cursor-pointer";

// Bed colours, the same as in the app.
export const BED = {
  vacant: { tile: "bg-red-50 text-red-700 ring-red-200", on: "aria-pressed:bg-red-700", dot: "bg-red-700" },
  occupied: { tile: "bg-green-50 text-green-800 ring-green-200", on: "aria-pressed:bg-green-800", dot: "bg-green-700" },
  reserved: { tile: "bg-yellow-50 text-yellow-800 ring-yellow-300", on: "aria-pressed:bg-yellow-800", dot: "bg-yellow-700" },
  leaving: { tile: "bg-orange-50 text-orange-800 ring-orange-200", on: "aria-pressed:bg-orange-800", dot: "bg-orange-700" },
  maintenance: { tile: "bg-slate-100 text-slate-700 ring-slate-300", on: "aria-pressed:bg-slate-700", dot: "bg-slate-600" },
  blocked: { tile: "bg-slate-100 text-slate-700 ring-slate-300", on: "aria-pressed:bg-slate-700", dot: "bg-slate-600" },
};
