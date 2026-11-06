import { useCallback, useEffect, useMemo, useRef } from 'react';
import { CaretDown } from '@phosphor-icons/react';
import type { SwipeAction } from '../data/types';
import { CITIES } from '../data/spots';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { photoIdOf, preloadPhoto } from '../components/photoStore';
import { SIZES_FULL } from '../lib/photo';
import { SwipeDeck } from '../components/SwipeDeck';
import { buildDeck, keepShown } from '../lib/recommender';
import { seasonOf } from '../lib/season';
import { kmLabel } from '../lib/geo';
import { useApp } from '../state/AppState';
import { distLabelOf, maxKmOf } from '../state/derived';
import { allSpots, swipeCount } from '../state/store';

/** Full-screen photo card, filter at the top right, swipe buttons on the right edge. */
export function Discover() {
  const { state, dispatch } = useApp();
  const n = swipeCount(state);
  const last = state.history[state.history.length - 1];
  const lastSwipe = last && !last.calib ? { id: last.id, action: last.action } : null;
  const ranked = useMemo(
    () =>
      buildDeck(allSpots(state), {
        taste: state.taste, home: CITIES[state.city], maxKm: maxKmOf(state.dist), cats: state.cats,
        swiped: state.swiped, swipeCount: n, season: seasonOf(),
      }),
    [state, n],
  );
  // What is on screen never reshuffles: the card you are looking at stays on top, and the card
  // already drawn under it is the one that comes up next. The new taste re-ranks the rest.
  const shown = useRef<{ top?: string; next?: string }>({});
  const deck = useMemo(() => keepShown(ranked, shown.current), [ranked]);
  useEffect(() => {
    shown.current = { top: deck[0]?.spot.id, next: deck[1]?.spot.id };
  }, [deck]);
  const card = (i: number) => (deck[i] ? { spot: deck[i].spot, kmLabel: kmLabel(deck[i].km) } : null);
  const onSwipe = useCallback((action: SwipeAction, id: string) => dispatch({ type: 'swipe', action, id }), [dispatch]);
  const openFilters = () => dispatch({ type: 'filters', open: true });
  const kinds = state.cats.length;
  const summary = distLabelOf(state.dist) + (kinds < 4 ? ' · ' + kinds + (kinds === 1 ? ' kind' : ' kinds') : '');

  // deck[1] is already drawn as the next card; fetch the ones after it so no card ever waits.
  // Five ahead, because the order past the next card can still change with each swipe.
  const ahead = deck.slice(2, 7).map((r) => r.spot);
  const aheadKey = ahead.map((s) => s?.id).join();
  useEffect(() => {
    ahead.forEach((s) => s && preloadPhoto(photoIdOf(s), SIZES_FULL));
    // Re-run only when the upcoming cards change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aheadKey]);

  return (
    <div className="ts-fade absolute inset-0 overflow-hidden bg-ink-black text-on-photo" data-theme="dark">
      <SwipeDeck
        top={card(0)}
        next={card(1)}
        onSwipe={onSwipe}
        onTap={(id) => dispatch({ type: 'openDetail', id })}
        onUndo={() => { shown.current = {}; dispatch({ type: 'undo' }); }}
        undoDisabled={n === 0}
        lastSwipe={lastSwipe}
      />
      {!deck.length && (
        <div className="ts-fade absolute inset-0 flex flex-col justify-end gap-3 bg-bg px-6 pb-10 pt-6 text-ink" data-theme="dark">
          <h2 className="m-0 text-balance text-[32px] font-extrabold leading-9 tracking-[-0.02em]">you've seen every spot that fits your filters.</h2>
          <p className="m-0 text-pretty text-[15px] leading-[22px] text-muted">Widen the distance or switch on more kinds of spots, and the deck refills.</p>
          <div>
            <Button variant="primary" onClick={openFilters}>change filters</Button>
          </div>
        </div>
      )}
      <div className="ts-on-photo absolute inset-x-0 top-0 flex h-16 items-center justify-between pl-5 pr-3">
        <Logo size={22} />
        <button
          type="button"
          onClick={openFilters}
          aria-label={'Filters: ' + summary}
          className="ts-press inline-flex h-11 cursor-pointer items-center gap-1.5 border-0 bg-transparent pl-[14px] pr-2 text-sm font-bold text-on-photo"
        >
          <span>{summary}</span>
          <CaretDown size={14} weight="bold" aria-hidden />
        </button>
      </div>
    </div>
  );
}
