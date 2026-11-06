import { useMemo } from 'react';
import { Star } from '@phosphor-icons/react';
import { Photo } from '../components/Photo';
import { UnderlineTabs } from '../components/Tabs';
import { board, ratingOf, type BoardId } from '../lib/leaderboard';
import { useApp } from '../state/AppState';
import { maxKmOf, place } from '../state/derived';
import { allSpots } from '../state/store';

const HINT: Record<BoardId, string> = {
  top: 'Average stars from people who rated the spot while standing at it. A spot needs plenty of ratings to reach the top, so one 5-star review is not enough.',
  gems: 'Rated highly by the few people who have been there.',
  rising: 'Getting more on-site ratings this week than last week.',
};

/** Leaderboards from on-site star ratings, within the distance filter. */
export function Top() {
  const { state, dispatch } = useApp();
  const rows = useMemo(() => {
    const max = maxKmOf(state.dist);
    const items = allSpots(state)
      .filter((s) => !s.mine)
      .map((s) => ({ ...place(s, state.city), rt: ratingOf(s, state.ratings[s.id]) }))
      .filter((p) => p.km <= max);
    return board(items, state.board);
  }, [state]);

  return (
    <div className="ts-enter flex flex-col gap-5 px-5 pb-8 pt-6">
      <div className="flex flex-col gap-1">
        <h1 className="m-0 text-[32px] font-extrabold leading-9 tracking-[-0.02em]">top spots</h1>
        <span className="text-[13px] leading-[18px] text-muted">Ranked by star ratings given on site. Sample ratings for the prototype, plus any you add.</span>
      </div>
      <UnderlineTabs
        label="Leaderboards"
        tabs={[{ id: 'top', label: 'top rated' }, { id: 'gems', label: 'hidden gems' }, { id: 'rising', label: 'rising' }]}
        current={state.board}
        onPick={(id) => dispatch({ type: 'set', patch: { board: id } })}
      />
      <p className="m-0 text-sm leading-5 text-muted">{HINT[state.board]}</p>
      <div className="flex flex-col gap-4">
        {rows.map(({ item, rank, stat, sub }) => (
          <button
            key={item.spot.id}
            type="button"
            onClick={() => dispatch({ type: 'openDetail', id: item.spot.id })}
            className="ts-press grid cursor-pointer grid-cols-[24px_72px_minmax(0,1fr)_auto] items-center gap-3 border-0 bg-transparent p-0 text-left text-ink"
          >
            {/* Distance first and largest: the rank is a quiet muted number. */}
            <span className="text-[15px] font-extrabold leading-5 tabular-nums text-muted">{rank}</span>
            <span className="relative block h-[72px] w-[72px] overflow-hidden rounded-field"><Photo spot={item.spot} sizes="72px" /></span>
            <span className="flex min-w-0 flex-col">
              <strong className="text-xl font-extrabold leading-[22px] tabular-nums">{item.kmLabel}</strong>
              <span className="text-xs leading-4 text-muted">{item.spot.unit}</span>
              <span className="mt-1 line-clamp-2 text-sm font-semibold leading-[18px]">{item.spot.name}</span>
            </span>
            <span className="flex flex-col items-end gap-0.5 whitespace-nowrap">
              <span className="inline-flex items-center gap-1 text-[15px] font-extrabold leading-5 tabular-nums">
                <Star size={14} weight="fill" color="var(--golden)" aria-hidden />
                {stat}
              </span>
              <span className="text-xs tabular-nums text-muted">{sub}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
