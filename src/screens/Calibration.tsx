import { useCallback } from 'react';
import { BY_ID, CALIBRATION } from '../data/spots';
import type { SwipeAction } from '../data/types';
import { SwipeDeck } from '../components/SwipeDeck';
import { calibrationDeck } from '../lib/recommender';
import { useApp } from '../state/AppState';
import { place } from '../state/derived';

/** Ten fixed cards that cover every vibe axis, with progress segments at the top. */
export function Calibration() {
  const { state, dispatch } = useApp();
  const ids = calibrationDeck(CALIBRATION, state.swiped);
  const card = (id?: string) => (id ? place(BY_ID[id], state.city) : null);
  const done = CALIBRATION.length - ids.length;
  const onSwipe = useCallback((action: SwipeAction, id: string) => dispatch({ type: 'swipe', action, id }), [dispatch]);

  return (
    <div className="ts-fade absolute inset-0 overflow-hidden bg-[#0a0a0a] text-[color:var(--on-photo)]" data-theme="dark">
      <SwipeDeck top={card(ids[0])} next={card(ids[1])} onSwipe={onSwipe} />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col gap-3 px-5 pt-5">
        <div className="grid grid-cols-10 gap-1">
          {CALIBRATION.map((c, i) => (
            <div key={c} className="h-[3px]" style={{ background: i < done ? '#ffffff' : 'rgba(255,255,255,0.3)' }} />
          ))}
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-[15px] font-bold">{done === 0 ? 'drag right, left or up' : 'keep going, it is learning'}</span>
          <span className="text-[13px] font-semibold tabular-nums">{Math.min(done + 1, 10)} / 10</span>
        </div>
      </div>
    </div>
  );
}
