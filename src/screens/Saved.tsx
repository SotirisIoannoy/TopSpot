import { Check, ListBullets, MapTrifold } from '@phosphor-icons/react';
import { CITIES } from '../data/spots';
import { GreeceMap, mapPos } from '../components/GreeceMap';
import { Page } from '../components/Page';
import { Photo } from '../components/Photo';
import { UnderlineTabs } from '../components/Tabs';
import { useApp } from '../state/AppState';
import { place } from '../state/derived';
import { findSpot, type SavedTab } from '../state/store';

const EMPTY: Record<SavedTab, [string, string]> = {
  must: ['nothing on your must-visit list', 'Swipe a spot up, or tap the yellow star, and it lands here.'],
  liked: ['nothing liked yet', 'Swipe right on a spot, or tap the blue heart, and it lands here.'],
  been: ['no stamps yet', 'Open a must-visit spot when you are standing at it and tap "i\'m here". It gets stamped into your passport.'],
};

export function Saved() {
  const { state, dispatch } = useApp();
  const isMap = state.savedView === 'map';
  const setView = (v: 'list' | 'map') => dispatch({ type: 'set', patch: { savedView: v } });
  const toggle = (v: 'list' | 'map', label: string, Icon: typeof ListBullets) => {
    const sel = state.savedView === v || (v === 'list' && !isMap);
    return (
      <button
        type="button"
        aria-label={label}
        aria-pressed={sel ? 'true' : 'false'}
        onClick={() => setView(v)}
        className="ts-press ts-press-sm grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0"
        style={{ background: sel ? 'var(--surface)' : 'rgba(0,0,0,0)', color: sel ? 'var(--ink)' : 'var(--ink-muted)' }}
      >
        <Icon size={18} weight="bold" aria-hidden />
      </button>
    );
  };

  return (
    <Page>
      <div className="ts-enter flex flex-col gap-5 px-5 pb-8 pt-6">
        <div className="flex items-center justify-between">
          <h1 className="m-0 text-[32px] font-extrabold leading-9 tracking-[-0.02em]">saved</h1>
          <div role="group" aria-label="View" data-coach-target className="flex gap-0.5 rounded-full bg-sunk p-[3px]">
            {toggle('list', 'Show as list', ListBullets)}
            {toggle('map', 'Show on map', MapTrifold)}
          </div>
        </div>
        {isMap ? <SavedMap /> : <SavedList />}
      </div>
    </Page>
  );
}

function SavedList() {
  const { state, dispatch } = useApp();
  const ids = state.savedTab === 'must' ? state.must : state.savedTab === 'liked' ? state.liked : state.been;
  const list = ids.map((id) => findSpot(state, id)).filter((s) => !!s).map((s) => place(s, state.city));
  return (
    <>
      <UnderlineTabs
        label="Saved lists"
        tabs={[
          { id: 'must', label: 'must-visit ' + state.must.length },
          { id: 'liked', label: 'liked ' + state.liked.length },
          { id: 'been', label: 'been ' + state.been.length },
        ]}
        current={state.savedTab}
        onPick={(id) => dispatch({ type: 'set', patch: { savedTab: id } })}
      />
      {list.length === 0 && (
        <div className="flex flex-col gap-2 py-10">
          <strong className="text-[22px] font-extrabold leading-[26px]">{EMPTY[state.savedTab][0]}</strong>
          <span className="max-w-[32ch] text-pretty text-[15px] leading-[22px] text-muted">{EMPTY[state.savedTab][1]}</span>
        </div>
      )}
      <div className="grid grid-cols-2 gap-2.5">
        {list.map(({ spot, kmLabel }) => (
          <button
            key={spot.id}
            type="button"
            aria-label={spot.latin}
            data-theme="dark"
            onClick={() => dispatch({ type: 'openDetail', id: spot.id })}
            className="ts-press relative h-[220px] cursor-pointer overflow-hidden rounded-card border-0 p-0 text-left"
          >
            <Photo spot={spot} sizes="(min-width: 520px) 170px, calc(50vw - 25px)" />
            <span className="ts-scrim-tile ts-on-photo absolute inset-x-0 bottom-0 flex flex-col px-3 pb-3 pt-12 text-on-photo">
              <strong className="text-2xl font-extrabold leading-[26px] tabular-nums">{kmLabel}</strong>
              <span className="text-xs leading-4 text-on-photo-muted">{spot.unit}</span>
              <span className="mt-1.5 text-[13px] font-bold leading-[17px]">{spot.name}</span>
            </span>
            {state.been.includes(spot.id) && (
              <span aria-label="Visited" className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-golden text-on-golden">
                <Check size={18} weight="bold" aria-hidden />
              </span>
            )}
          </button>
        ))}
      </div>
    </>
  );
}

function Legend({ color, ring, label }: { color?: string; ring?: boolean; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="box-border h-3 w-3 rounded-full"
        style={ring ? { border: '2px solid var(--ink)' } : { background: color, boxShadow: color === 'var(--ink-black)' ? 'inset 0 0 0 2px var(--golden)' : undefined }}
      />
      {label}
    </span>
  );
}

function SavedMap() {
  const { state, dispatch } = useApp();
  const ids: string[] = [];
  [...state.been, ...state.must, ...state.liked].forEach((id) => { if (!ids.includes(id)) ids.push(id); });
  const home = mapPos(...CITIES[state.city]);
  const sel = state.mapSel && ids.includes(state.mapSel) ? findSpot(state, state.mapSel) : undefined;
  const selPlaced = sel ? place(sel, state.city) : null;

  return (
    <div className="ts-fade flex flex-col gap-3">
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-[13px] font-semibold text-muted">
        <Legend color="var(--golden)" label="must-visit" />
        <Legend color="var(--accent)" label="liked" />
        <Legend color="var(--ink-black)" label="been" />
        <Legend ring label={state.city} />
      </div>
      <GreeceMap>
        <div
          aria-hidden
          className="absolute box-border h-[14px] w-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bg"
          style={{ ...home, border: '2px solid var(--ink)' }}
        />
        {ids.map((id) => {
          const s = findSpot(state, id);
          if (!s) return null;
          const been = state.been.includes(id);
          const must = state.must.includes(id);
          const isSel = state.mapSel === id;
          const size = isSel ? 26 : 18;
          return (
            <button
              key={id}
              type="button"
              aria-label={s.latin + (been ? ', been' : must ? ', must-visit' : ', liked')}
              onClick={() => dispatch({ type: 'set', patch: { mapSel: id } })}
              className="ts-pin absolute cursor-pointer rounded-full p-0"
              style={{
                ...mapPos(s.lat, s.lng), width: size, height: size, margin: `${-size / 2}px 0 0 ${-size / 2}px`,
                border: '2px solid ' + (been ? 'var(--golden)' : isSel ? 'var(--ink)' : 'var(--bg)'),
                background: been ? 'var(--ink-black)' : must ? 'var(--golden)' : 'var(--accent)',
                zIndex: isSel ? 3 : been ? 2 : 1,
              }}
            />
          );
        })}
        {ids.length === 0 && (
          <div className="absolute inset-x-4 bottom-4 rounded-field bg-surface p-4 text-sm leading-5">
            Pins show up here when you like, save or stamp a spot.
          </div>
        )}
      </GreeceMap>
      {selPlaced && (
        <button
          type="button"
          onClick={() => dispatch({ type: 'openDetail', id: selPlaced.spot.id })}
          className="ts-enter ts-press grid cursor-pointer grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-3 rounded-card border border-line bg-surface p-3 text-left text-ink"
        >
          <span className="relative block h-[72px] w-[72px] overflow-hidden rounded-field"><Photo spot={selPlaced.spot} sizes="72px" /></span>
          <span className="flex min-w-0 flex-col">
            <strong className="text-xl font-extrabold leading-[22px] tabular-nums">{selPlaced.kmLabel}</strong>
            <span className="text-xs leading-4 text-muted">{selPlaced.spot.unit}</span>
            <span className="mt-1 line-clamp-2 text-sm font-semibold leading-[18px]">{selPlaced.spot.name}</span>
          </span>
          <span className="pr-1.5 text-[13px] font-bold text-accent-ink">open</span>
        </button>
      )}
      {ids.length > 0 && !selPlaced && <span className="text-sm text-muted">Tap a pin to see the spot.</span>}
    </div>
  );
}
