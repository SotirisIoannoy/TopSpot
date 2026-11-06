import { useNavigate } from 'react-router-dom';
import { CITIES, REGIONAL_UNITS_TOTAL } from '../data/spots';
import { Bar } from '../components/Bar';
import { Button } from '../components/Button';
import { Chip, Chips } from '../components/Chip';
import { Page } from '../components/Page';
import { Photo } from '../components/Photo';
import { EmptyStamp, Stamp } from '../components/Stamp';
import { TasteAll } from '../components/TasteBars';
import { useApp } from '../state/AppState';
import { place } from '../state/derived';
import { findSpot, type City } from '../state/store';

/** Empty postmark slots after the stamps, filling the row of three ("your first stamp", "next stamp"). */
function emptySlots(n: number): string[] {
  const total = Math.max(3, Math.ceil((n + 1) / 3) * 3);
  const out: string[] = [];
  for (let i = n; i < total; i++) out.push(i === 0 ? 'your first stamp' : i === n ? 'next stamp' : '');
  return out;
}

export function Profile() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const stamps = state.been.map((id) => findSpot(state, id)).filter((s) => !!s);
  const units = [...new Set(stamps.map((s) => s.unit))];
  const unitPct = Math.round((units.length / REGIONAL_UNITS_TOTAL) * 100);

  return (
    <Page>
      <div className="ts-enter flex flex-col gap-8 px-5 pb-8 pt-6">
        <h1 className="m-0 text-[32px] font-extrabold leading-9 tracking-[-0.02em]">you</h1>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 rounded-card bg-accent p-5 text-on-accent">
            <div className="flex items-end justify-between gap-3">
              <div className="flex flex-col">
                <span className="text-[15px] font-bold text-on-accent-muted">spot passport</span>
                <span className="text-[64px] font-extrabold leading-[60px] tracking-[-0.03em] tabular-nums">{state.been.length}</span>
                <span className="text-sm font-semibold text-on-accent-muted">{state.been.length === 1 ? 'stamp' : 'stamps'}</span>
              </div>
              <div className="flex flex-col items-end text-right">
                <span className="text-2xl font-extrabold leading-[26px] tabular-nums">
                  {units.length}
                  <span className="text-[15px] font-bold text-on-accent-muted"> / {REGIONAL_UNITS_TOTAL}</span>
                </span>
                <span className="text-[13px] text-on-accent-muted">regional units</span>
              </div>
            </div>
            <Bar pct={unitPct} className="h-1.5" fill="var(--on-accent)" trackStyle={{ background: 'rgba(255,255,255,0.28)' }} />
            <span className="text-sm leading-5 text-on-accent-muted">
              A stamp for every spot you actually stood at, confirmed by your location. Stamps count more than likes when top spot picks your next card.
            </span>
          </div>
          <div className="grid grid-cols-3 gap-x-2.5 gap-y-6">
            {stamps.map((s) => (
              <Stamp key={s.id} spot={s} date={state.beenAt[s.id] || 'today'} onOpen={() => dispatch({ type: 'openDetail', id: s.id })} />
            ))}
            {emptySlots(stamps.length).map((label, i) => <EmptyStamp key={'empty-' + i} label={label} />)}
          </div>
          {stamps.length === 0 && (
            <span className="text-sm leading-5 text-muted">
              Open a spot from your must-visit list when you are standing at it and tap "i'm here". It lands here as your first stamp.
            </span>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <strong className="text-xl font-extrabold">your taste</strong>
            <span className="text-sm leading-5 text-muted">Built from {state.history.length} swipes. It moves every time you swipe.</span>
          </div>
          <TasteAll taste={state.taste} />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <strong className="text-xl font-extrabold">home city</strong>
            <span className="text-sm text-muted">Every distance is measured from here.</span>
          </div>
          <Chips>
            {(Object.keys(CITIES) as City[]).map((c) => (
              <Chip key={c} selected={state.city === c} onClick={() => dispatch({ type: 'set', patch: { city: c } })}>{c}</Chip>
            ))}
          </Chips>
        </div>

        {state.uploads.length > 0 && (
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <strong className="text-xl font-extrabold">first explorer</strong>
              <span className="text-[32px] font-extrabold leading-8 tabular-nums text-accent-ink">{state.uploads.length}</span>
            </div>
            <span className="text-sm leading-5 text-muted">You were the first person to add these spots. Your name stays on them for good.</span>
            {state.uploads.map((u) => (
              <div key={u.id} className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-3">
                <span className="relative block h-16 w-16 overflow-hidden rounded-field"><Photo spot={u} sizes="64px" /></span>
                <span className="flex min-w-0 flex-col">
                  <strong className="text-[17px] font-extrabold leading-5 tabular-nums">{place(u, state.city).kmLabel}</strong>
                  <span className="text-xs leading-4 text-muted">{u.unit} · first explorer: you</span>
                  <span className="mt-1 truncate text-sm font-semibold leading-[18px]">{u.name}</span>
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Last, away from the title: it wipes your taste, saved spots and stamps. */}
        <div>
          <Button variant="secondary" onClick={() => { dispatch({ type: 'reset' }); navigate('/'); }}>reset my taste</Button>
        </div>
      </div>
    </Page>
  );
}
