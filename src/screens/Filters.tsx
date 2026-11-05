import { useMemo, useState } from 'react';
import type { Category } from '../data/types';
import { CATEGORY_LABEL, DISTANCES, type DistanceId } from '../data/spots';
import { Button } from '../components/Button';
import { Chip, Chips } from '../components/Chip';
import { Sheet } from '../components/Sheet';
import { useApp } from '../state/AppState';
import { maxKmOf, place } from '../state/derived';
import { ALL_CATS, allSpots } from '../state/store';

/** All filters in one sheet: distance and kinds of spot. Nothing changes until "apply filters". */
export function Filters() {
  const { state, dispatch } = useApp();
  const [dist, setDist] = useState<DistanceId>(state.dist);
  const [cats, setCats] = useState<Category[]>(state.cats);
  const close = () => dispatch({ type: 'filters', open: false });

  const left = useMemo(() => {
    const max = maxKmOf(dist);
    return allSpots(state)
      .filter((s) => !s.mine && !state.swiped[s.id] && cats.includes(s.cat))
      .filter((s) => place(s, state.city).km <= max).length;
  }, [state, dist, cats]);

  const toggle = (c: Category) => {
    const on = cats.includes(c);
    if (on && cats.length === 1) return;
    setCats(on ? cats.filter((x) => x !== c) : [...cats, c]);
  };

  return (
    <Sheet title="filters" onClose={close}>
      <div className="flex flex-col gap-2.5">
        <span className="text-[15px] font-bold">how far from {state.city}</span>
        <Chips>
          {DISTANCES.map((d) => (
            <Chip key={d.id} selected={dist === d.id} onClick={() => setDist(d.id)}>{d.label}</Chip>
          ))}
        </Chips>
      </div>
      <div className="flex flex-col gap-2.5">
        <span className="text-[15px] font-bold">show me</span>
        <Chips>
          {ALL_CATS.map((c) => (
            <Chip key={c} selected={cats.includes(c)} onClick={() => toggle(c)}>{CATEGORY_LABEL[c]}</Chip>
          ))}
        </Chips>
      </div>
      <p className="m-0 text-sm tabular-nums text-muted">
        {left === 0
          ? 'No spots left with these filters. Widen the distance.'
          : left + (left === 1 ? ' spot' : ' spots') + ' left to swipe with these filters.'}
      </p>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2.5">
        <Button variant="secondary" block onClick={() => { setDist('all'); setCats([...ALL_CATS]); }}>reset</Button>
        <Button variant="primary" block onClick={() => dispatch({ type: 'applyFilters', dist, cats })}>apply filters</Button>
      </div>
    </Sheet>
  );
}
