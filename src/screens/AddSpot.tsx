import { useEffect, useState } from 'react';
import { ArrowLeft, Crosshair, MapPin, SealCheck, Warning } from '@phosphor-icons/react';
import { AXES } from '../data/types';
import { AXIS_LABEL, CATEGORY_LABEL, GPS_FIXES, GPS_SIMULATION, VIEWFINDER } from '../data/spots';
import { Button } from '../components/Button';
import { Chip, Chips } from '../components/Chip';
import { Page } from '../components/Page';
import { Photo } from '../components/Photo';
import { VIEWFINDER_PHOTOS } from '../data/photos';
import { SIZES_FULL } from '../lib/photo';
import { formatCoord } from '../lib/geo';
import { useApp } from '../state/AppState';
import { makeUpload, todayLabel } from '../state/store';

// Add a spot = in-app camera only. The shutter works once GPS locks; the coordinates come from
// GPS and can't be edited. Then: name, kind, up to 3 vibes, publish. Location is simulated.

function useUploadContext() {
  const { state } = useApp();
  const n = state.uploads.length;
  // The viewfinder photo goes with the GPS fix, by index.
  const i = n % GPS_FIXES.length;
  return { fix: GPS_FIXES[i], view: { ...VIEWFINDER[i % VIEWFINDER.length], photo: VIEWFINDER_PHOTOS[i % VIEWFINDER_PHOTOS.length] } };
}

export function AddSpot() {
  const { state } = useApp();
  if (state.published) return <Done />;
  return state.up.step === 'camera' ? <Camera /> : <Details />;
}

function Camera() {
  const { dispatch } = useApp();
  const { fix, view } = useUploadContext();
  const [gps, setGps] = useState<'searching' | 'locked' | 'error'>('searching');
  const [flash, setFlash] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setGps('searching');
    const t = window.setTimeout(() => setGps(GPS_SIMULATION === 'no signal' ? 'error' : 'locked'), 1400);
    return () => clearTimeout(t);
  }, [attempt]);

  useEffect(() => {
    if (!flash) return;
    const t = window.setTimeout(() => {
      const now = new Date();
      const shotAt = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      setFlash(false);
      dispatch({ type: 'draft', patch: { step: 'details', shotAt } });
    }, 380);
    return () => clearTimeout(t);
  }, [flash, dispatch]);

  const locked = gps === 'locked';
  const hint = locked ? 'point at the exact spot' : gps === 'error' ? 'no location, no photo' : 'hold on, locating you';

  return (
    <div className="ts-fade absolute inset-0 overflow-hidden bg-ink-black text-on-photo" data-theme="dark">
      <div className="ts-drift absolute inset-0">
        {/* Out of focus while GPS searches; it finds focus the moment the location locks.
            The layer reaches past the edges so the blur never shows a soft border. */}
        <div className="ts-focus absolute -inset-4" data-gps={gps}>
          <Photo spot={view} sizes={SIZES_FULL} priority="high" />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full" style={{ background: 'var(--scrim-camera-top)' }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-full" style={{ background: 'var(--scrim-camera-bottom)' }} />
      <div
        className="pointer-events-none absolute left-1/2 top-[46%] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2"
        style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.4))' }}
      >
        <div className="absolute left-0 top-0 h-7 w-7 border-l-2 border-t-2 border-white/90" />
        <div className="absolute right-0 top-0 h-7 w-7 border-r-2 border-t-2 border-white/90" />
        <div className="absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 border-white/90" />
        <div className="absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 border-white/90" />
      </div>
      <div className="absolute inset-x-5 top-5 flex flex-col gap-1.5">
        {gps === 'searching' && (
          <div role="status" className="ts-searching inline-flex items-center gap-2 self-start rounded-full bg-ink-black px-[14px] py-2.5 text-sm font-semibold">
            <Crosshair size={16} weight="bold" aria-hidden />
            <span>finding where you are…</span>
          </div>
        )}
        {locked && (
          <div role="status" className="inline-flex items-center gap-2 self-start rounded-full bg-accent px-[14px] py-2.5 text-sm font-bold text-white">
            <MapPin size={16} weight="fill" aria-hidden />
            <span>{fix.place}, {fix.unit} · ±6 m</span>
          </div>
        )}
        {gps === 'error' && (
          <div role="alert" className="flex flex-col gap-2.5 rounded-card bg-ink-black p-4">
            <div className="flex items-center gap-2 text-[15px] font-bold">
              <Warning size={18} weight="bold" color="var(--golden)" aria-hidden />
              <span>no GPS signal</span>
            </div>
            <span className="text-sm leading-5 text-on-photo-muted">
              A spot can only be added where you are standing. Step outside or away from tall walls, then try again.
            </span>
            <div>
              <Button variant="primary" size="sm" onClick={() => setAttempt((a) => a + 1)}>try again</Button>
            </div>
          </div>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-7 flex flex-col items-center gap-3">
        <span className="ts-on-photo text-sm font-semibold">{hint}</span>
        <button
          type="button"
          aria-label="Take photo"
          disabled={!locked}
          onClick={() => { if (locked) setFlash(true); }}
          className="ts-press ts-press-sm h-[76px] w-[76px] cursor-pointer disabled:cursor-not-allowed rounded-full border-4 border-solid border-white bg-transparent p-[5px]"
          style={{ opacity: locked ? 1 : 0.35 }}
        >
          <span className="block h-full w-full rounded-full bg-white" />
        </button>
      </div>
      {flash && <div className="ts-flash pointer-events-none absolute inset-0 bg-white" />}
    </div>
  );
}

function Details() {
  const { state, dispatch } = useApp();
  const { fix, view } = useUploadContext();
  const up = state.up;
  const setUp = (patch: Partial<typeof up>) => dispatch({ type: 'draft', patch });
  const named = up.name.trim().length > 2;
  const canPublish = named && up.vibes.length > 0;
  const hint = !named ? 'Name the spot to publish it.' : up.vibes.length === 0 ? 'Pick at least one vibe to publish it.' : 'Ready to publish.';

  const publish = () => {
    if (!canPublish) return;
    dispatch({ type: 'publish', spot: makeUpload(state.uploads.length, up, fix, view, view.photo), at: todayLabel() });
  };

  return (
    <Page>
      <div className="ts-enter flex flex-col">
        <div className="relative h-[320px]" data-theme="dark">
          {/* The credit goes top-right: the badge holds the bottom-left corner. */}
          <Photo spot={view} sizes={SIZES_FULL} priority="eager" credit="top" />
          <button
            type="button"
            aria-label="Retake photo"
            onClick={() => setUp({ step: 'camera' })}
            className="ts-press ts-press-sm absolute left-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0 bg-ink-black text-on-photo"
          >
            <ArrowLeft size={20} weight="bold" aria-hidden />
          </button>
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-ink-black px-3 py-2 text-[13px] font-bold text-on-photo">
            <SealCheck size={16} weight="fill" color="var(--golden)" aria-hidden />
            <span>taken on site · {up.shotAt}</span>
          </span>
        </div>
        <div className="flex flex-col gap-6 px-5 pb-8 pt-6">
          <div className="flex items-start gap-2.5">
            <MapPin size={20} weight="fill" color="var(--accent-ink)" className="mt-0.5 flex-none" aria-hidden />
            <div className="flex flex-col gap-0.5">
              <strong className="text-[15px] tabular-nums">{formatCoord(fix.lat, 'N', 'S') + ', ' + formatCoord(fix.lng, 'E', 'W')}</strong>
              <span className="text-[13px] text-muted">{fix.place}, {fix.unit} · pinned from your GPS, can't be edited</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="spot-name" className="text-[15px] font-bold">what exactly is it?</label>
            <input
              id="spot-name"
              type="text"
              value={up.name}
              onChange={(e) => setUp({ name: e.target.value })}
              placeholder="e.g. the bench under the windmill"
              aria-describedby="spot-name-help"
              className="h-12 rounded-field border border-line bg-surface px-[14px] text-base text-ink"
            />
            <span id="spot-name-help" className="text-[13px] leading-[18px] text-muted">
              One exact place someone can stand: a viewpoint, a chapel, a cove. Not a whole village or island.
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-[15px] font-bold">kind of spot</span>
            <Chips>
              {(['beach', 'view', 'nature', 'city'] as const).map((c) => (
                <Chip key={c} selected={up.cat === c} onClick={() => setUp({ cat: c })}>{CATEGORY_LABEL[c]}</Chip>
              ))}
            </Chips>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-[15px] font-bold">vibe, up to 3</span>
            <Chips>
              {AXES.map((a) => {
                const on = up.vibes.includes(a);
                return (
                  <Chip
                    key={a}
                    selected={on}
                    onClick={() => {
                      if (!on && up.vibes.length >= 3) return;
                      setUp({ vibes: on ? up.vibes.filter((x) => x !== a) : [...up.vibes, a] });
                    }}
                  >
                    {AXIS_LABEL[a]}
                  </Chip>
                );
              })}
            </Chips>
            <span className="text-[13px] leading-[18px] text-muted">People whose taste matches these vibes see your spot first.</span>
          </div>
          <Button variant="primary" block disabled={!canPublish} onClick={publish}>publish this spot</Button>
          <span className="text-center text-[13px] text-muted">{hint}</span>
        </div>
      </div>
    </Page>
  );
}

function Done() {
  const { state, dispatch } = useApp();
  const last = state.uploads[state.uploads.length - 1];
  return (
    <Page>
      <div className="ts-enter box-border flex min-h-full flex-col justify-end gap-4 px-5 pb-10 pt-6">
        <div className="relative h-[300px] overflow-hidden rounded-card" data-theme="dark">
          {last && <Photo spot={last} sizes="(min-width: 520px) 350px, calc(100vw - 40px)" priority="eager" credit="bottom" />}
        </div>
        <h1 className="mb-0 mt-2 text-[40px] font-extrabold leading-[42px] tracking-[-0.02em]">it's live.</h1>
        <p className="m-0 text-[15px] leading-[22px] text-muted">
          {last ? last.name + ' is on the map in ' + last.unit + ', and you are its first explorer. People whose taste matches its vibes see it first.' : ''}
        </p>
        <Button variant="secondary" block onClick={() => dispatch({ type: 'newUpload' })}>add another spot</Button>
      </div>
    </Page>
  );
}
