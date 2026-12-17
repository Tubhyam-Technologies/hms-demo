// Tailwind class groups used in more than one place.

export const wrap = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
export const section = "py-16 md:py-24";
export const lead = "text-lg leading-relaxed md:text-xl";

// A white card with a thin border
export const card = "rounded-card border border-line bg-white";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-xl text-center font-semibold leading-tight no-underline transition duration-200 ease-out-soft active:scale-[.97]";
const sizes = { sm: "min-h-11 px-4 py-2 text-[.95rem]", md: "min-h-12 px-5 py-2.5", lg: "min-h-13 px-6 py-3 text-[1.05rem]" };
const looks = {
  primary: "bg-brand text-white shadow-[0_8px_20px_-8px_rgb(37_99_235/.6)] hover:bg-brand-deep hover:shadow-[0_12px_24px_-8px_rgb(37_99_235/.7)]",
  outline: "bg-white text-ink ring-1 ring-line ring-inset hover:text-brand hover:ring-brand/40",
  soft: "bg-brand-soft text-brand-deep hover:bg-brand hover:text-white",
  white: "bg-white text-brand-deep shadow-sm hover:bg-brand-soft",
  glass: "bg-white/10 text-white ring-1 ring-white/35 ring-inset hover:bg-white/20",
  wa: "bg-wa text-white hover:bg-[#095f34]",
};
export const btn = (look = "primary", size = "md") => `${base} ${sizes[size]} ${looks[look]}`;

// An arrow link: "See the steps →"
export const arrowLink =
  "group/btn inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand transition hover:text-brand-deep";
export const arrow = "size-5 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1";

// Two or three choices side by side; the chosen one is white.
export const seg = "inline-flex max-w-full gap-1 rounded-xl bg-slate-100 p-1";
export const segBtn =
  "min-h-11 flex-auto rounded-lg px-3 py-2 font-semibold leading-tight text-body transition duration-200 hover:text-ink aria-pressed:bg-white aria-pressed:text-brand aria-pressed:shadow-[0_1px_3px_rgb(15_23_42/.15)] sm:px-4";

export const chip =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[.95rem] font-semibold text-ink transition duration-200 hover:border-brand/40 hover:text-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white aria-selected:border-brand aria-selected:bg-brand aria-selected:text-white";

export const input =
  "min-h-13 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-ink shadow-sm transition hover:border-brand/40 focus:border-brand focus:ring-4 focus:ring-brand/15 focus:outline-none";
export const range = "m-0 block h-11 w-full cursor-pointer";

// A small icon in a soft blue square
export const iconBox = "grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand";

// Bed colours, the same as in the app.
export const BED = {
  vacant: { tile: "bg-red-50 text-red-700 ring-red-200", on: "aria-pressed:bg-red-700", dot: "bg-red-700" },
  occupied: { tile: "bg-green-50 text-green-800 ring-green-200", on: "aria-pressed:bg-green-800", dot: "bg-green-700" },
  reserved: { tile: "bg-yellow-50 text-yellow-800 ring-yellow-300", on: "aria-pressed:bg-yellow-800", dot: "bg-yellow-700" },
  leaving: { tile: "bg-orange-50 text-orange-800 ring-orange-200", on: "aria-pressed:bg-orange-800", dot: "bg-orange-700" },
  maintenance: { tile: "bg-slate-100 text-slate-700 ring-slate-300", on: "aria-pressed:bg-slate-700", dot: "bg-slate-600" },
  blocked: { tile: "bg-slate-100 text-slate-700 ring-slate-300", on: "aria-pressed:bg-slate-700", dot: "bg-slate-600" },
};
