import { AXES, type Vibe } from '../data/types';
import { AXIS_LABEL } from '../data/spots';

export function tasteRows(taste: Vibe) {
  return AXES.map((a) => ({ axis: a, label: AXIS_LABEL[a], pct: Math.round(taste[a] * 100) }));
}

/** Big bars on the "ready" screen: the four strongest axes. */
export function TasteTop({ taste }: { taste: Vibe }) {
  const top = [...tasteRows(taste)].sort((a, b) => b.pct - a.pct).slice(0, 4);
  return (
    <div className="flex flex-col gap-4">
      {top.map((t) => (
        <div key={t.axis} className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[17px] font-bold">{t.label}</span>
            <span className="text-[13px] tabular-nums text-muted">{t.pct}</span>
          </div>
          <div className="h-2.5 bg-sunk">
            <div className="h-full bg-accent" style={{ width: t.pct + '%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** All eight axes on the profile. */
export function TasteAll({ taste }: { taste: Vibe }) {
  return (
    <>
      {tasteRows(taste).map((t) => (
        <div key={t.axis} className="grid grid-cols-[96px_minmax(0,1fr)_30px] items-center gap-3">
          <span className="text-sm font-semibold">{t.label}</span>
          <div className="h-2 bg-sunk">
            <div className="h-full bg-accent transition-[width] duration-[400ms] ease-[ease]" style={{ width: t.pct + '%' }} />
          </div>
          <span className="text-right text-[13px] tabular-nums text-muted">{t.pct}</span>
        </div>
      ))}
    </>
  );
}
