// The hostel building: every lit window is a filled bed. Decoration only.

export const isLit = (i, percent) => ((i * 73 + (i % 7) * 31 + i * i * 5) % 100) < percent;

// Parapet with a water tank and an aerial, like most hostel roofs.
export function Roof({ className = "" }) {
  const wall = "bg-night-2";
  return (
    <div aria-hidden="true" className={`relative h-12 [--aerial:16%] [--tank:12%] max-sm:[--aerial:6%] max-sm:[--tank:0%] ${className}`}>
      <span className={`absolute bottom-0 left-[var(--tank)] h-8 w-12 rounded-t-lg ${wall}`} />
      <span className={`absolute bottom-8 left-[calc(var(--tank)+14px)] h-1.5 w-5 rounded-t ${wall}`} />
      <span className={`absolute right-[var(--aerial)] bottom-0 h-11 w-0.5 ${wall}`} />
      <span className={`absolute right-[calc(var(--aerial)-9px)] bottom-8 h-0.5 w-5 ${wall}`} />
      <span className={`absolute right-[calc(var(--aerial)-6px)] bottom-6 h-0.5 w-3.5 ${wall}`} />
    </div>
  );
}

export const windowCls = (lit) =>
  `aspect-[4/5] rounded-[3px] transition-colors duration-700 ${lit ? "bg-lamp" : "bg-white/12"}`;

export function Facade({ lit = 62, cols = 9, rows = 5, className = "" }) {
  return (
    <div aria-hidden="true" className={className}>
      <Roof />
      <div
        className="grid gap-x-[3.4%] gap-y-3 rounded-t-xl bg-night-2 p-[5%] pb-6 md:gap-y-4"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: cols * rows }, (_, i) => {
          const on = isLit(i, lit);
          return <span key={i} className={`${windowCls(on)} ${on ? "animate-lamp" : ""} ${i >= cols * 3 ? "max-md:hidden" : ""}`} style={on ? { animationDelay: `${300 + ((i * 137) % 1500)}ms` } : undefined} />;
        })}
      </div>
    </div>
  );
}
