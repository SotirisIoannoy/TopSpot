import { useId, type ReactNode } from 'react';
import type { Spot, TimeOfDay } from '../data/types';
import { PHOTOS } from '../data/photos';

// Postcard illustration for a spot, ported from docs/prototype/Scene.dc.html. The light
// comes from `time`, the landscape from `cat`, plus a ruin or still water. When the spot has
// a real photo in src/data/photos.ts, that is shown instead.

const PALETTES: Record<TimeOfDay, Record<string, string>> = {
  golden: { skyTop: '#e9875a', skyBot: '#f9d9a6', sun: '#fff1cf', sea: '#2f5d9e', foam: '#f6e7cc', sand: '#e7bf8c', sandDeep: '#c9915d', far: '#b97a5c', mid: '#7f4a3c', near: '#3f2426', stone: '#f6dfba', snow: '#fff4e2', window: '#ffd27a' },
  dusk: { skyTop: '#33295c', skyBot: '#e2876b', sun: '#ffd1a0', sea: '#2a3964', foam: '#c9a3a0', sand: '#9c6b5e', sandDeep: '#6e4a4a', far: '#6a4870', mid: '#3e305a', near: '#1d1a31', stone: '#d4ab89', snow: '#f1d9d2', window: '#ffc56a' },
  day: { skyTop: '#4f97de', skyBot: '#cfe6f6', sun: '#ffffff', sea: '#1c6fb7', foam: '#ffffff', sand: '#eedcb6', sandDeep: '#d9bd8b', far: '#8db3a4', mid: '#4f8a6b', near: '#2d5c45', stone: '#f5efe3', snow: '#ffffff', window: '#e8eef5' },
  blue: { skyTop: '#121f3a', skyBot: '#4b6a9c', sun: '#e9eef7', sea: '#1b2d50', foam: '#8ea4c8', sand: '#5b6a85', sandDeep: '#3c4862', far: '#3b4f71', mid: '#26385a', near: '#111b31', stone: '#9aa8c2', snow: '#dfe7f4', window: '#ffd98a' },
};
const SUN: Record<TimeOfDay, { x: number; y: number; r: number }> = {
  golden: { x: 252, y: 300, r: 30 },
  dusk: { x: 120, y: 318, r: 26 },
  day: { x: 270, y: 120, r: 28 },
  blue: { x: 92, y: 110, r: 12 },
};

export type SceneSpot = Pick<Spot, 'cat' | 'time' | 'ruin' | 'water'> & { id?: string; vibe?: Partial<Spot['vibe']> };

const layer = { position: 'absolute', inset: 0, width: '100%', height: '100%' } as const;

function Layer({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 360 520" preserveAspectRatio="xMidYMid slice" style={layer}>
      {children}
    </svg>
  );
}

/** Fills its parent. */
export function Scene({ spot }: { spot: SceneSpot }) {
  const gid = 'sky-' + useId().replace(/[^A-Za-z0-9_-]/g, '');
  const photo = spot.id ? PHOTOS[spot.id] : undefined;
  if (photo) {
    return <img src={photo} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" draggable={false} />;
  }

  const time: TimeOfDay = PALETTES[spot.time] ? spot.time : 'day';
  const p = PALETTES[time];
  const sun = SUN[time];
  const sea = (spot.vibe?.sea ?? 0) >= 0.5;
  const cx = sun.x;
  const refl = { x1: cx - 34, w1: 68, x2: cx - 22, w2: 44, x3: cx - 12, w3: 24 };
  const isBeach = spot.cat === 'beach';
  const isView = spot.cat === 'view';
  const isNature = spot.cat === 'nature';
  const isCity = spot.cat === 'city';
  const seaBand = !isBeach && !isNature && sea;
  const hasRuin = spot.ruin && !isCity;
  const hasWater = spot.water && isNature;
  const winOp = time === 'dusk' || time === 'blue' ? 0.9 : 0.35;

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden" style={{ background: p.skyBot }}>
      <Layer>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.skyTop} />
            <stop offset="0.7" stopColor={p.skyBot} />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="360" height="520" fill={`url(#${gid})`} />
        <circle cx={sun.x} cy={sun.y} r={sun.r * 2.4} fill={p.sun} opacity="0.18" />
        <circle cx={sun.x} cy={sun.y} r={sun.r} fill={p.sun} />
      </Layer>
      {seaBand && (
        <Layer>
          <rect x="0" y="352" width="360" height="168" fill={p.sea} />
          <rect x={refl.x1} y="362" width={refl.w1} height="3" rx="1.5" fill={p.sun} opacity="0.55" />
          <rect x={refl.x2} y="374" width={refl.w2} height="3" rx="1.5" fill={p.sun} opacity="0.4" />
        </Layer>
      )}
      {isBeach && (
        <Layer>
          <path d="M232 330 L282 296 L318 306 L360 290 L360 330 Z" fill={p.far} />
          <rect x="0" y="330" width="360" height="190" fill={p.sea} />
          <rect x={refl.x1} y="342" width={refl.w1} height="3" rx="1.5" fill={p.sun} opacity="0.6" />
          <rect x={refl.x2} y="356" width={refl.w2} height="3" rx="1.5" fill={p.sun} opacity="0.45" />
          <rect x={refl.x3} y="372" width={refl.w3} height="3" rx="1.5" fill={p.sun} opacity="0.3" />
          <path d="M0 404 C70 396 120 410 180 402 C240 394 300 404 360 396 L360 412 C300 420 240 410 180 418 C120 426 60 412 0 420 Z" fill={p.foam} opacity="0.5" />
          <path d="M0 440 C90 418 200 425 360 405 L360 520 L0 520 Z" fill={p.sand} />
          <path d="M0 470 C110 452 220 462 360 440 L360 520 L0 520 Z" fill={p.sandDeep} opacity="0.45" />
        </Layer>
      )}
      {isView && (
        <Layer>
          <path d="M0 356 L70 334 L140 348 L232 318 L300 338 L360 326 L360 380 L0 380 Z" fill={p.far} />
          <path d="M0 440 L60 410 L130 398 L230 380 L300 368 L360 352 L360 520 L0 520 Z" fill={p.mid} />
          <path d="M0 480 L90 456 L190 466 L280 444 L360 452 L360 520 L0 520 Z" fill={p.near} />
        </Layer>
      )}
      {hasRuin && (
        <Layer>
          <rect x="168" y="318" width="96" height="9" fill={p.stone} />
          <rect x="166" y="327" width="100" height="4" fill={p.stone} opacity="0.8" />
          <rect x="172" y="331" width="8" height="54" fill={p.stone} />
          <rect x="190" y="331" width="8" height="52" fill={p.stone} />
          <rect x="208" y="331" width="8" height="50" fill={p.stone} />
          <rect x="226" y="331" width="8" height="48" fill={p.stone} />
          <rect x="244" y="331" width="8" height="46" fill={p.stone} />
          <rect x="282" y="350" width="8" height="24" fill={p.stone} opacity="0.85" />
        </Layer>
      )}
      {isNature && (
        <Layer>
          <path d="M0 312 L54 256 L104 290 L178 206 L238 270 L300 228 L360 262 L360 520 L0 520 Z" fill={p.far} />
          <path d="M178 206 L162 224 L172 222 L180 230 L190 220 L196 226 Z" fill={p.snow} opacity="0.7" />
          <path d="M0 372 L78 318 L150 356 L232 304 L302 350 L360 326 L360 520 L0 520 Z" fill={p.mid} />
        </Layer>
      )}
      {hasWater && (
        <Layer>
          <path d="M0 398 C80 388 160 392 240 386 C300 382 340 388 360 386 L360 470 L0 470 Z" fill={p.sea} />
          <rect x={refl.x1} y="404" width={refl.w1} height="3" rx="1.5" fill={p.sun} opacity="0.45" />
          <rect x={refl.x2} y="418" width={refl.w2} height="3" rx="1.5" fill={p.sun} opacity="0.3" />
        </Layer>
      )}
      {isNature && (
        <Layer>
          <path d="M0 450 L100 424 L200 446 L290 418 L360 436 L360 520 L0 520 Z" fill={p.near} />
          <path d="M26 452 L40 404 L54 452 Z M58 446 L70 410 L82 446 Z M296 430 L310 384 L324 430 Z M322 436 L334 400 L346 436 Z M268 440 L278 410 L288 440 Z" fill={p.near} />
        </Layer>
      )}
      {isCity && (
        <Layer>
          <path d="M0 386 C70 352 140 356 200 322 C240 300 300 334 360 340 L360 520 L0 520 Z" fill={p.far} />
          <path d="M0 404 H34 V378 H58 V396 H84 V368 H104 V388 H140 V362 H160 V380 H196 V356 H214 V372 H252 V360 H276 V384 H312 V370 H334 V390 H360 V520 H0 Z" fill={p.mid} />
          <path d="M0 430 H44 V410 H70 V426 H98 V402 H120 V420 H150 V398 H182 V418 H206 V404 H236 V424 H262 V406 H290 V422 H318 V410 H346 V428 H360 V520 H0 Z" fill={p.near} />
          <path d="M126 400 Q138 382 150 398 Z M240 404 Q252 386 264 404 Z" fill={p.near} />
          <g fill={p.window} opacity={winOp}>
            {[[12, 438], [28, 452], [80, 434], [104, 414], [160, 426], [190, 446], [218, 430], [246, 420], [272, 444], [300, 432], [330, 446], [58, 462]].map(([x, y]) => (
              <rect key={x + '-' + y} x={x} y={y} width="6" height="8" />
            ))}
          </g>
        </Layer>
      )}
    </div>
  );
}
